-- 003_plan_periods.sql
CREATE TABLE IF NOT EXISTS plan_periods (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_id uuid REFERENCES plans(id) ON DELETE CASCADE,
  meses integer NOT NULL,
  precio decimal(10,2) NOT NULL,
  moneda text DEFAULT 'USD',
  activo boolean DEFAULT true,
  created_at timestamp DEFAULT now()
);

ALTER TABLE plan_periods ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reseller_own" ON plan_periods FOR ALL USING (
  EXISTS (SELECT 1 FROM plans WHERE plans.id = plan_periods.plan_id AND plans.reseller_id = auth.uid())
);
CREATE POLICY "sa_all" ON plan_periods FOR ALL USING (EXISTS (SELECT 1 FROM resellers WHERE id = auth.uid() AND estado = 'super_admin'));
