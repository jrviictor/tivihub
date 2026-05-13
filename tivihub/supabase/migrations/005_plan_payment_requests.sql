-- 005_plan_payment_requests.sql
CREATE TABLE IF NOT EXISTS plan_payment_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  server_id uuid REFERENCES servers(id) ON DELETE CASCADE,
  reseller_id uuid REFERENCES resellers(id) ON DELETE CASCADE,
  plan_id uuid REFERENCES plans(id),
  cliente_nombre text,
  cliente_contacto text,
  moneda text NOT NULL,
  monto decimal(10,2) NOT NULL,
  estado text DEFAULT 'pendiente',
  comprobante_url text,
  hitl_chat_message_id uuid,
  source text DEFAULT 'hitl',
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now()
);

ALTER TABLE plan_payment_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reseller_own" ON plan_payment_requests FOR ALL USING (reseller_id = auth.uid());
CREATE POLICY "sa_all" ON plan_payment_requests FOR ALL USING (EXISTS (SELECT 1 FROM resellers WHERE id = auth.uid() AND estado = 'super_admin'));
