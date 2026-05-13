-- 007_tickets.sql
CREATE TABLE IF NOT EXISTS tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  server_id uuid REFERENCES servers(id),
  reseller_id uuid REFERENCES resellers(id) ON DELETE CASCADE,
  cliente_nombre text,
  cliente_contacto text,
  motivo text,
  estado text DEFAULT 'abierto',
  prioridad text DEFAULT 'normal',
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now()
);

ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reseller_own" ON tickets FOR ALL USING (reseller_id = auth.uid());
CREATE POLICY "sa_all" ON tickets FOR ALL USING (EXISTS (SELECT 1 FROM resellers WHERE id = auth.uid() AND estado = 'super_admin'));
