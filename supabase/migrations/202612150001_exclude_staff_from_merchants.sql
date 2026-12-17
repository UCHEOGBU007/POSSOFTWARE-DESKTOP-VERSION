BEGIN;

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

CREATE OR REPLACE FUNCTION public.is_staff_account(p_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT public.is_platform_admin() AND (
    EXISTS (SELECT 1 FROM public.staff WHERE id = p_user_id)
    OR EXISTS (
      SELECT 1 FROM auth.users
      WHERE id = p_user_id
        AND raw_app_meta_data->>'account_type' = 'staff'
    )
  );
$$;

REVOKE ALL ON FUNCTION public.is_staff_account(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_staff_account(uuid) TO authenticated;

DROP POLICY IF EXISTS "merchants_platform_admin" ON public.merchants;
CREATE POLICY "merchants_platform_admin" ON public.merchants
  FOR SELECT TO authenticated
  USING (public.is_platform_admin() AND NOT public.is_staff_account(id));

COMMIT;
