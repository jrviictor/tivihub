-- 020_payment_methods.sql
CREATE TABLE IF NOT EXISTS payment_methods (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  server_id uuid REFERENCES servers(id) ON DELETE CASCADE,
  reseller_id uuid REFERENCES resellers(id) ON DELETE CASCADE,
  tipo text NOT NULL,
  nombre text NOT NULL,
  detalle text,
  activo boolean DEFAULT true,
  pais text,
  created_at timestamp DEFAULT now()
);

ALTER TABLE payment_methods ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reseller_own" ON payment_methods FOR ALL USING (reseller_id = auth.uid());
CREATE POLICY "sa_all" ON payment_methods FOR ALL USING (EXISTS (SELECT 1 FROM resellers WHERE id = auth.uid() AND estado = 'super_admin'));
