-- 023_installation_subcategories.sql
CREATE TABLE IF NOT EXISTS installation_subcategories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES installation_categories(id) ON DELETE CASCADE,
  nombre text NOT NULL,
  slug text NOT NULL,
  color text,
  activo boolean DEFAULT true,
  orden integer DEFAULT 0,
  created_at timestamp DEFAULT now()
);

ALTER TABLE installation_subcategories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sa_all" ON installation_subcategories FOR ALL USING (EXISTS (SELECT 1 FROM resellers WHERE id = auth.uid() AND estado = 'super_admin'));
CREATE POLICY "read_all" ON installation_subcategories FOR SELECT USING (true);
