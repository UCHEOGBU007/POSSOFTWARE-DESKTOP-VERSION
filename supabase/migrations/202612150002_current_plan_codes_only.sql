BEGIN;

ALTER TABLE public.merchants
  DROP CONSTRAINT IF EXISTS merchants_tier_check;
ALTER TABLE public.merchants
  DROP CONSTRAINT IF EXISTS merchants_requested_tier_check;

UPDATE public.merchants
SET tier = CASE tier
  WHEN 'basic' THEN 'starter'
  WHEN 'standard' THEN 'business'
  WHEN 'premium' THEN 'enterprise'
  ELSE tier
END
WHERE tier IN ('basic', 'standard', 'premium');

UPDATE public.merchants
SET requested_tier = CASE requested_tier
  WHEN 'basic' THEN 'starter'
  WHEN 'standard' THEN 'business'
  WHEN 'premium' THEN 'enterprise'
  ELSE requested_tier
END
WHERE requested_tier IN ('basic', 'standard', 'premium');

UPDATE public.subscriptions
SET plan_code = CASE plan_code
  WHEN 'legacy_basic' THEN 'starter'
  WHEN 'legacy_standard' THEN 'business'
  WHEN 'legacy_premium' THEN 'enterprise'
  ELSE plan_code
END
WHERE plan_code IN ('legacy_basic', 'legacy_standard', 'legacy_premium');

UPDATE public.invoices
SET plan_code = CASE plan_code
  WHEN 'legacy_basic' THEN 'starter'
  WHEN 'legacy_standard' THEN 'business'
  WHEN 'legacy_premium' THEN 'enterprise'
  ELSE plan_code
END
WHERE plan_code IN ('legacy_basic', 'legacy_standard', 'legacy_premium');

ALTER TABLE public.merchants
  ADD CONSTRAINT merchants_tier_check
  CHECK (tier IN ('starter', 'business', 'growth', 'enterprise'));
ALTER TABLE public.merchants
  ADD CONSTRAINT merchants_requested_tier_check
  CHECK (requested_tier IS NULL OR requested_tier IN ('starter', 'business', 'growth', 'enterprise'));

DELETE FROM public.subscription_plans
WHERE plan_code IN ('legacy_basic', 'legacy_standard', 'legacy_premium');

CREATE OR REPLACE FUNCTION public.create_merchant_profile()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_plan text;
  v_cycle text;
  v_expiry timestamptz;
BEGIN
  IF new.raw_app_meta_data->>'account_type' = 'staff' THEN
    RETURN new;
  END IF;

  v_plan := CASE
    WHEN new.raw_user_meta_data->>'tier' IN ('starter', 'business', 'growth', 'enterprise')
      THEN new.raw_user_meta_data->>'tier'
    ELSE 'starter'
  END;
  v_cycle := CASE
    WHEN new.raw_user_meta_data->>'billing_cycle' IN ('monthly', 'yearly')
      THEN new.raw_user_meta_data->>'billing_cycle'
    ELSE 'monthly'
  END;
  v_expiry := now() + CASE WHEN v_cycle = 'yearly'
    THEN interval '1 year' ELSE interval '1 month' END;

  INSERT INTO public.merchants (
    id, business_name, owner_name, email, phone, tier, subscription_status,
    subscription_expiry, approval_status, requested_tier, billing_cycle, currency, tax_rate
  ) VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'business_name', 'New business'),
    COALESCE(new.raw_user_meta_data->>'owner_name', 'Merchant'),
    lower(new.email),
    COALESCE(new.raw_user_meta_data->>'phone', ''),
    v_plan, 'trial', v_expiry, 'pending', v_plan, v_cycle, 'IDR', 7.5
  ) ON CONFLICT (id) DO NOTHING;

  INSERT INTO public.subscriptions (
    tenant_id, plan_code, amount, currency, billing_cycle, starts_at, expires_at, status
  ) VALUES (
    new.id, v_plan, 0, 'IDR', v_cycle, now(), v_expiry, 'trial'
  ) ON CONFLICT DO NOTHING;
  RETURN new;
END;
$$;

CREATE OR REPLACE FUNCTION public.admin_update_merchant(
  p_merchant_id uuid,
  p_approval_status text DEFAULT NULL,
  p_tier text DEFAULT NULL,
  p_subscription_expiry timestamptz DEFAULT NULL
) RETURNS public.merchants
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_merchant public.merchants;
  v_plan_code text;
BEGIN
  IF NOT public.is_platform_admin() THEN
    RAISE EXCEPTION 'Platform administrator access required' USING errcode = '42501';
  END IF;
  IF p_approval_status IS NOT NULL AND p_approval_status NOT IN ('approved', 'rejected') THEN
    RAISE EXCEPTION 'Invalid approval status' USING errcode = '22023';
  END IF;
  IF p_tier IS NOT NULL AND NOT EXISTS (
    SELECT 1 FROM public.subscription_plans
    WHERE plan_code = p_tier AND is_public
  ) THEN
    RAISE EXCEPTION 'Invalid plan code' USING errcode = '22023';
  END IF;
  IF p_approval_status = 'approved' AND p_subscription_expiry IS NULL THEN
    RAISE EXCEPTION 'A trial expiry is required when approving a merchant' USING errcode = '22023';
  END IF;
  IF p_approval_status = 'approved' AND p_subscription_expiry <= now() THEN
    RAISE EXCEPTION 'Trial expiry must be in the future' USING errcode = '22023';
  END IF;
  IF p_approval_status = 'approved' AND EXISTS (
    SELECT 1 FROM public.merchants
    WHERE id = p_merchant_id AND approval_status = 'approved'
  ) THEN
    RAISE EXCEPTION 'An approved merchant cannot be re-approved to extend a trial'
      USING errcode = '22023';
  END IF;
  IF p_tier IS NOT NULL AND EXISTS (
    SELECT 1 FROM public.merchants
    WHERE id = p_merchant_id AND approval_status = 'approved'
      AND tier IS DISTINCT FROM p_tier
  ) THEN
    RAISE EXCEPTION 'Plan changes require a paid invoice'
      USING errcode = '42501';
  END IF;

  UPDATE public.merchants
  SET approval_status = COALESCE(p_approval_status, approval_status),
      tier = COALESCE(p_tier, requested_tier, tier),
      subscription_status = CASE
        WHEN p_approval_status = 'approved' THEN 'trial'
        WHEN p_approval_status = 'rejected' THEN 'expired'
        ELSE subscription_status
      END,
      subscription_expiry = COALESCE(p_subscription_expiry, subscription_expiry),
      billing_cycle = COALESCE(billing_cycle, 'monthly'),
      approved_at = CASE WHEN p_approval_status = 'approved' THEN now() ELSE approved_at END,
      approved_by = CASE WHEN p_approval_status = 'approved' THEN auth.uid() ELSE approved_by END,
      updated_at = now()
  WHERE id = p_merchant_id
  RETURNING * INTO v_merchant;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Merchant not found' USING ERRCODE = 'P0002';
  END IF;

  IF p_approval_status = 'approved' THEN
    v_plan_code := COALESCE(p_tier, v_merchant.tier);
    UPDATE public.merchants
    SET tier = v_plan_code, requested_tier = v_plan_code
    WHERE id = p_merchant_id
    RETURNING * INTO v_merchant;

    UPDATE public.subscriptions
    SET plan_code = v_plan_code,
        amount = 0,
        billing_cycle = COALESCE(v_merchant.billing_cycle, 'monthly'),
        starts_at = now(),
        expires_at = p_subscription_expiry,
        status = 'trial'
    WHERE tenant_id = p_merchant_id
      AND status = 'trial';
    IF NOT FOUND THEN
      INSERT INTO public.subscriptions (
        tenant_id, plan_code, amount, currency, billing_cycle, starts_at, expires_at, status
      ) VALUES (
        p_merchant_id, v_plan_code, 0, 'IDR',
        COALESCE(v_merchant.billing_cycle, 'monthly'), now(), p_subscription_expiry, 'trial'
      );
    END IF;
  END IF;

  INSERT INTO public.billing_audit_logs (tenant_id, actor_id, action, details)
  VALUES (p_merchant_id, auth.uid(), 'merchant_approval_updated',
    jsonb_build_object('approval_status', p_approval_status, 'plan_code', p_tier));
  RETURN v_merchant;
END;
$$;

COMMIT;
