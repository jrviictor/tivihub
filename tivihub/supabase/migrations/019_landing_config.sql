-- 019_landing_config.sql
CREATE TABLE IF NOT EXISTS landing_config (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clave text UNIQUE NOT NULL,
  valor text NOT NULL,
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now()
);

ALTER TABLE landing_config ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sa_all" ON landing_config FOR ALL USING (EXISTS (SELECT 1 FROM resellers WHERE id = auth.uid() AND estado = 'super_admin'));
CREATE POLICY "public_read" ON landing_config FOR SELECT USING (true);
