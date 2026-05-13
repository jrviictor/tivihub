-- 024_installation_tutorials.sql
CREATE TABLE IF NOT EXISTS installation_tutorials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reseller_id uuid REFERENCES resellers(id) ON DELETE CASCADE,
  server_id uuid REFERENCES servers(id) ON DELETE CASCADE,
  category_id uuid REFERENCES installation_categories(id),
  subcategory_id uuid REFERENCES installation_subcategories(id),
  titulo text NOT NULL,
  app_metodo text,
  contenido_html text NOT NULL,
  es_predeterminado boolean DEFAULT false,
  es_generico boolean DEFAULT false,
  orden integer DEFAULT 0,
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now()
);

ALTER TABLE installation_tutorials ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reseller_own" ON installation_tutorials FOR ALL USING (reseller_id = auth.uid());
CREATE POLICY "sa_all" ON installation_tutorials FOR ALL USING (EXISTS (SELECT 1 FROM resellers WHERE id = auth.uid() AND estado = 'super_admin'));
