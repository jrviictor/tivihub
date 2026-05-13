-- 002_plans.sql
CREATE TABLE IF NOT EXISTS plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reseller_id uuid REFERENCES resellers(id) ON DELETE CASCADE,
  nombre text NOT NULL,
  duracion_dias integer NOT NULL,
  conexiones integer DEFAULT 1,
  moneda text DEFAULT 'USD',
  precio decimal(10,2) NOT NULL,
  activo boolean DEFAULT true,
  created_at timestamp DEFAULT now()
);

ALTER TABLE plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reseller_own" ON plans FOR ALL USING (reseller_id = auth.uid());
CREATE POLICY "sa_all" ON plans FOR ALL USING (EXISTS (SELECT 1 FROM resellers WHERE id = auth.uid() AND estado = 'super_admin'));
