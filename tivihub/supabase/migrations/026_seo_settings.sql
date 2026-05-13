-- 026_seo_settings.sql
CREATE TABLE IF NOT EXISTS seo_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clave text UNIQUE NOT NULL,
  valor text,
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now()
);

ALTER TABLE seo_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sa_all" ON seo_settings FOR ALL USING (true);
CREATE POLICY "public_read" ON seo_settings FOR SELECT USING (true);
