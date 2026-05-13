-- 004_servers.sql
CREATE TABLE IF NOT EXISTS servers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reseller_id uuid REFERENCES resellers(id) ON DELETE CASCADE,
  nombre text NOT NULL,
  tipo text NOT NULL,
  url_host text,
  puerto integer,
  usuario_api text,
  password_encriptado text,
  logo_url text,
  descripcion text,
  color text DEFAULT '#a855f7',
  adapter_type text DEFAULT 'mock',
  adapter_config jsonb DEFAULT '{}'::jsonb,
  costo_unitario_creditos decimal(10,4) DEFAULT 0,
  agente_activo boolean DEFAULT false,
  estado text DEFAULT 'conectado',
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now()
);

ALTER TABLE servers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reseller_own" ON servers FOR ALL USING (reseller_id = auth.uid());
CREATE POLICY "sa_all" ON servers FOR ALL USING (EXISTS (SELECT 1 FROM resellers WHERE id = auth.uid() AND estado = 'super_admin'));
