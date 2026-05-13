-- 001_resellers.sql
CREATE TABLE IF NOT EXISTS resellers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  telefono text,
  nombre_marca text,
  password_hash text NOT NULL,
  moneda_creditos text DEFAULT 'MXN',
  tema text DEFAULT 'camino_b',
  estado text DEFAULT 'activo',
  agente_activo boolean DEFAULT false,
  agente_config jsonb DEFAULT '{}'::jsonb,
  agente_config_backups jsonb DEFAULT '[]'::jsonb,
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now()
);

ALTER TABLE resellers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "reseller_own" ON resellers
  FOR ALL USING (id = auth.uid());

CREATE POLICY "sa_all" ON resellers
  FOR ALL USING (
    EXISTS (SELECT 1 FROM resellers WHERE id = auth.uid() AND estado = 'super_admin')
  );
