-- 022_installation_categories.sql
CREATE TABLE IF NOT EXISTS installation_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre text NOT NULL,
  slug text UNIQUE NOT NULL,
  color text NOT NULL,
  icono text,
  tiene_subcategorias boolean DEFAULT true,
  activo boolean DEFAULT true,
  orden integer DEFAULT 0,
  created_at timestamp DEFAULT now()
);

ALTER TABLE installation_categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sa_all" ON installation_categories FOR ALL USING (EXISTS (SELECT 1 FROM resellers WHERE id = auth.uid() AND estado = 'super_admin'));
CREATE POLICY "read_all" ON installation_categories FOR SELECT USING (true);
