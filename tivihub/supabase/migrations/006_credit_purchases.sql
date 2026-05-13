-- 006_credit_purchases.sql
CREATE TABLE IF NOT EXISTS credit_purchases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  server_id uuid REFERENCES servers(id) ON DELETE CASCADE,
  reseller_id uuid REFERENCES resellers(id) ON DELETE CASCADE,
  cantidad integer NOT NULL,
  moneda_compra text NOT NULL,
  total decimal(10,2) NOT NULL,
  costo_unitario decimal(10,4) NOT NULL,
  estado text DEFAULT 'completado',
  source text DEFAULT 'hitl',
  created_at timestamp DEFAULT now()
);

ALTER TABLE credit_purchases ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reseller_own" ON credit_purchases FOR ALL USING (reseller_id = auth.uid());
CREATE POLICY "sa_all" ON credit_purchases FOR ALL USING (EXISTS (SELECT 1 FROM resellers WHERE id = auth.uid() AND estado = 'super_admin'));
