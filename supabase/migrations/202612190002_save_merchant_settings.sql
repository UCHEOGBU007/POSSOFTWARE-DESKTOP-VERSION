BEGIN;

CREATE OR REPLACE FUNCTION public.save_merchant_settings(
  p_business_name text,
  p_owner_name text,
  p_email text,
  p_phone text,
  p_address text,
  p_currency text,
  p_tax_rate numeric
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_merchant_id uuid := auth.uid();
BEGIN
  IF v_merchant_id IS NULL OR NOT EXISTS (
    SELECT 1
    FROM public.merchants
    WHERE id = v_merchant_id
  ) OR public.is_staff_account(v_merchant_id) THEN
    RAISE EXCEPTION 'Only the authenticated merchant can update these settings'
      USING ERRCODE = '42501';
  END IF;

  IF p_business_name IS NULL OR btrim(p_business_name) = ''
    OR p_owner_name IS NULL OR btrim(p_owner_name) = ''
    OR p_email IS NULL OR btrim(p_email) = ''
    OR p_currency IS NULL
    OR p_currency NOT IN ('NGN', 'USD', 'GBP', 'GHS', 'IDR')
    OR p_tax_rate IS NULL OR p_tax_rate < 0 OR p_tax_rate > 100 THEN
    RAISE EXCEPTION 'Merchant settings contain invalid values'
      USING ERRCODE = '22023';
  END IF;

  UPDATE public.merchants
  SET business_name = btrim(p_business_name),
      owner_name = btrim(p_owner_name),
      email = lower(btrim(p_email)),
      phone = COALESCE(p_phone, ''),
      address = p_address,
      currency = p_currency,
      tax_rate = p_tax_rate,
      updated_at = now()
  WHERE id = v_merchant_id;

  UPDATE public.outlets
  SET currency = p_currency,
      tax_rate = p_tax_rate,
      updated_at = now()
  WHERE merchant_id = v_merchant_id;
END;
$$;

REVOKE ALL ON FUNCTION public.save_merchant_settings(
  text, text, text, text, text, text, numeric
) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.save_merchant_settings(
  text, text, text, text, text, text, numeric
) TO authenticated;

COMMIT;
