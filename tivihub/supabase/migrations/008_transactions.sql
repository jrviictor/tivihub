-- 008_transactions.sql
CREATE TABLE IF NOT EXISTS transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reseller_id uuid REFERENCES resellers(id) ON DELETE CASCADE,
  server_id uuid REFERENCES servers(id),
  ticket_id uuid REFERENCES tickets(id),
  tipo text NOT NULL,
  monto decimal(10,2) NOT NULL,
  moneda_package text,
  moneda_cobrada text,
  costo_creditos decimal(10,4),
  source text DEFAULT 'hitl',
  external_id text,
  created_at timestamp DEFAULT now()
);

ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reseller_own" ON transactions FOR ALL USING (reseller_id = auth.uid());
CREATE POLICY "sa_all" ON transactions FOR ALL USING (EXISTS (SELECT 1 FROM resellers WHERE id = auth.uid() AND estado = 'super_admin'));
