BEGIN;

ALTER TABLE public.merchants
  ADD COLUMN IF NOT EXISTS suspended_at timestamptz,
  ADD COLUMN IF NOT EXISTS suspension_reason text;

CREATE INDEX IF NOT EXISTS merchants_suspended_idx
  ON public.merchants (suspended_at)
  WHERE suspended_at IS NOT NULL;

CREATE OR REPLACE FUNCTION public.subscription_access_is_active(p_tenant_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.merchants m
    JOIN public.subscriptions s ON s.tenant_id = m.id
    WHERE m.id = p_tenant_id
      AND m.approval_status = 'approved'
      AND m.suspended_at IS NULL
      AND s.status IN ('active', 'trial')
      AND s.starts_at <= now()
      AND s.expires_at > now()
  )
$$;

CREATE OR REPLACE FUNCTION public.is_merchant_of_outlet(outlet_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.outlets o
    JOIN public.merchants m ON m.id = o.merchant_id
    WHERE o.id = $1
      AND o.merchant_id = auth.uid()
      AND m.approval_status = 'approved'
      AND m.suspended_at IS NULL
  )
$$;

DROP POLICY IF EXISTS "outlets_select" ON public.outlets;
CREATE POLICY "outlets_select" ON public.outlets
  FOR SELECT
  USING (
    (
      merchant_id = auth.uid()
      AND NOT EXISTS (
        SELECT 1 FROM public.merchants m
        WHERE m.id = auth.uid() AND m.suspended_at IS NOT NULL
      )
    )
    OR public.is_staff_of_outlet(id)
  );

CREATE OR REPLACE FUNCTION public.require_active_subscription_for_sale()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_merchant_id uuid;
BEGIN
  SELECT merchant_id INTO v_merchant_id
  FROM public.outlets
  WHERE id = NEW.outlet_id AND is_active;

  IF NOT FOUND OR NOT public.subscription_access_is_active(v_merchant_id) THEN
    RAISE EXCEPTION 'Merchant subscription is inactive, expired, or suspended'
      USING ERRCODE = '42501';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS sales_require_active_subscription ON public.sales;
CREATE TRIGGER sales_require_active_subscription
  BEFORE INSERT ON public.sales
  FOR EACH ROW EXECUTE FUNCTION public.require_active_subscription_for_sale();
REVOKE ALL ON FUNCTION public.require_active_subscription_for_sale()
  FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.admin_billing_tenants()
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_tenants jsonb;
BEGIN
  IF NOT public.is_platform_admin() THEN
    RAISE EXCEPTION 'Platform administrator access required' USING errcode = '42501';
  END IF;

  SELECT COALESCE(jsonb_agg(
    jsonb_build_object(
      'id', m.id,
      'business_name', m.business_name,
      'email', m.email,
      'active_outlets', (
        SELECT count(*)::integer
        FROM public.outlets o
        WHERE o.merchant_id = m.id AND o.is_active
      ),
      'suspended_at', m.suspended_at,
      'suspension_reason', m.suspension_reason,
      'current_subscription', CASE WHEN current_sub.id IS NULL THEN NULL
        ELSE jsonb_build_object(
          'id', current_sub.id,
          'plan_code', current_sub.plan_code,
          'billing_cycle', current_sub.billing_cycle,
          'starts_at', current_sub.starts_at,
          'expires_at', current_sub.expires_at,
          'amount', current_sub.amount,
          'currency', current_sub.currency,
          'admin_override', current_sub.admin_override,
          'cancel_at_period_end', current_sub.cancel_at_period_end,
          'cancellation_requested_at', current_sub.cancellation_requested_at
        )
      END,
      'scheduled_subscription', CASE WHEN scheduled_sub.id IS NULL THEN NULL
        ELSE jsonb_build_object(
          'id', scheduled_sub.id,
          'plan_code', scheduled_sub.plan_code,
          'billing_cycle', scheduled_sub.billing_cycle,
          'starts_at', scheduled_sub.starts_at,
          'expires_at', scheduled_sub.expires_at,
          'amount', scheduled_sub.amount,
          'currency', scheduled_sub.currency,
          'admin_override', scheduled_sub.admin_override,
          'cancel_at_period_end', scheduled_sub.cancel_at_period_end,
          'cancellation_requested_at', scheduled_sub.cancellation_requested_at
        )
      END
    ) ORDER BY m.business_name
  ), '[]'::jsonb)
  INTO v_tenants
  FROM public.merchants m
  LEFT JOIN LATERAL (
    SELECT s.*
    FROM public.subscriptions s
    WHERE s.tenant_id = m.id
      AND s.status IN ('active', 'trial')
      AND s.starts_at <= now()
      AND s.expires_at > now()
    ORDER BY s.starts_at DESC, s.created_at DESC
    LIMIT 1
  ) current_sub ON true
  LEFT JOIN LATERAL (
    SELECT s.*
    FROM public.subscriptions s
    WHERE s.tenant_id = m.id
      AND s.status IN ('active', 'trial')
      AND s.starts_at > now()
      AND s.expires_at > now()
    ORDER BY s.starts_at, s.created_at DESC
    LIMIT 1
  ) scheduled_sub ON true
  WHERE m.approval_status = 'approved';

  RETURN v_tenants;
END;
$$;

REVOKE ALL ON FUNCTION public.admin_billing_tenants() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_billing_tenants() TO authenticated;

CREATE OR REPLACE FUNCTION public.admin_manage_subscription(
  p_tenant_id uuid,
  p_action text,
  p_reason text
) RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_tenant public.merchants;
  v_subscription public.subscriptions;
  v_now timestamptz := now();
BEGIN
  IF NOT public.is_platform_admin() THEN
    RAISE EXCEPTION 'Platform administrator access required' USING ERRCODE = '42501';
  END IF;
  IF p_tenant_id IS NULL
    OR p_action IS NULL
    OR p_action NOT IN ('suspend', 'restore', 'cancel_at_period_end', 'reinstate')
    OR p_reason IS NULL
    OR length(trim(p_reason)) NOT BETWEEN 5 AND 500 THEN
    RAISE EXCEPTION 'Tenant, supported action, and a 5-500 character reason are required'
      USING ERRCODE = '22023';
  END IF;

  PERFORM public.consume_api_rate_limit('admin_mutation');

  SELECT * INTO v_tenant
  FROM public.merchants
  WHERE id = p_tenant_id AND approval_status = 'approved'
  FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Approved tenant not found' USING ERRCODE = 'P0002';
  END IF;

  IF p_action IN ('cancel_at_period_end', 'reinstate') THEN
    PERFORM public.consume_api_rate_limit('admin_mutation');

    SELECT * INTO v_subscription
    FROM public.subscriptions
    WHERE tenant_id = p_tenant_id
      AND status IN ('active', 'trial')
      AND starts_at <= v_now
      AND expires_at > v_now
      AND (
        (p_action = 'cancel_at_period_end' AND NOT cancel_at_period_end)
        OR
        (p_action = 'reinstate' AND cancel_at_period_end)
      )
    ORDER BY starts_at DESC, created_at DESC
    LIMIT 1
    FOR UPDATE;
    IF NOT FOUND THEN
      RAISE EXCEPTION 'No eligible current subscription was found for this action'
        USING ERRCODE = '22023';
    END IF;

    IF p_action = 'cancel_at_period_end' THEN
      UPDATE public.subscriptions
      SET cancel_at_period_end = true,
          cancellation_requested_at = v_now,
          auto_renew = false
      WHERE id = v_subscription.id;
    ELSE
      UPDATE public.subscriptions
      SET cancel_at_period_end = false,
          cancellation_requested_at = NULL,
          auto_renew = false
      WHERE id = v_subscription.id;
    END IF;

    INSERT INTO public.billing_audit_logs (tenant_id, actor_id, action, details)
    VALUES (
      p_tenant_id,
      auth.uid(),
      CASE p_action
        WHEN 'cancel_at_period_end' THEN 'admin_subscription_cancellation_scheduled'
        ELSE 'admin_subscription_cancellation_reversed'
      END,
      jsonb_build_object(
        'subscription_id', v_subscription.id,
        'plan_code', v_subscription.plan_code,
        'reason', trim(p_reason)
      )
    );
  ELSE
    IF p_action = 'suspend' THEN
      IF v_tenant.suspended_at IS NOT NULL THEN
        RAISE EXCEPTION 'Tenant is already suspended' USING ERRCODE = '22023';
      END IF;
      UPDATE public.merchants
      SET suspended_at = v_now,
          suspension_reason = trim(p_reason),
          updated_at = v_now
      WHERE id = p_tenant_id;
    ELSE
      IF v_tenant.suspended_at IS NULL THEN
        RAISE EXCEPTION 'Tenant is not suspended' USING ERRCODE = '22023';
      END IF;
      UPDATE public.merchants
      SET suspended_at = NULL,
          suspension_reason = NULL,
          updated_at = v_now
      WHERE id = p_tenant_id;
    END IF;

    INSERT INTO public.billing_audit_logs (tenant_id, actor_id, action, details)
    VALUES (
      p_tenant_id,
      auth.uid(),
      CASE p_action
        WHEN 'suspend' THEN 'admin_tenant_suspended'
        ELSE 'admin_tenant_restored'
      END,
      jsonb_build_object('reason', trim(p_reason))
    );
  END IF;

  RETURN jsonb_build_object(
    'tenant_id', p_tenant_id,
    'action', p_action,
    'completed_at', v_now
  );
END;
$$;

REVOKE ALL ON FUNCTION public.admin_manage_subscription(uuid, text, text)
  FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_manage_subscription(uuid, text, text)
  TO authenticated;

COMMIT;
