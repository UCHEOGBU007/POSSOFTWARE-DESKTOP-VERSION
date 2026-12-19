UPDATE public.subscription_plans
SET monthly_price = CASE plan_code
      WHEN 'starter' THEN 550000
      WHEN 'business' THEN 2700000
      WHEN 'growth' THEN 10500000
      WHEN 'enterprise' THEN 26500000
    END,
    annual_price = CASE plan_code
      WHEN 'starter' THEN 5500000
      WHEN 'business' THEN 27000000
      WHEN 'growth' THEN 105000000
      WHEN 'enterprise' THEN 265000000
    END
WHERE plan_code IN ('starter', 'business', 'growth', 'enterprise');
