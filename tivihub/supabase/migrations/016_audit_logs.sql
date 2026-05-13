-- 016_audit_logs.sql
CREATE TABLE IF NOT EXISTS audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reseller_id uuid REFERENCES resellers(id),
  accion text NOT NULL,
  detalle jsonb DEFAULT '{}'::jsonb,
  ip text,
  created_at timestamp DEFAULT now()
);

ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reseller_own" ON audit_logs FOR SELECT USING (reseller_id = auth.uid());
CREATE POLICY "sa_all" ON audit_logs FOR ALL USING (EXISTS (SELECT 1 FROM resellers WHERE id = auth.uid() AND estado = 'super_admin'));
