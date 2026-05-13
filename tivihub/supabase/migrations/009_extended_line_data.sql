-- 009_extended_line_data.sql
CREATE TABLE IF NOT EXISTS extended_line_data (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  server_id uuid REFERENCES servers(id) ON DELETE CASCADE,
  reseller_id uuid REFERENCES resellers(id) ON DELETE CASCADE,
  username text NOT NULL,
  password_encriptado text,
  package_id integer,
  exp_date timestamp,
  conexiones_max integer DEFAULT 1,
  conexiones_activas integer DEFAULT 0,
  estado text DEFAULT 'activo',
  source text DEFAULT 'api',
  external_id text,
  hitl_chat_message_id uuid,
  synced_at timestamp,
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now()
);

ALTER TABLE extended_line_data ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reseller_own" ON extended_line_data FOR ALL USING (reseller_id = auth.uid());
CREATE POLICY "sa_all" ON extended_line_data FOR ALL USING (EXISTS (SELECT 1 FROM resellers WHERE id = auth.uid() AND estado = 'super_admin'));
