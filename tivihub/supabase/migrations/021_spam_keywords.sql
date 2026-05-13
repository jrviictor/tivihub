-- 021_spam_keywords.sql
CREATE TABLE IF NOT EXISTS spam_keywords (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  categoria text NOT NULL,
  keyword text NOT NULL,
  activo boolean DEFAULT true,
  created_at timestamp DEFAULT now()
);

ALTER TABLE spam_keywords ENABLE ROW LEVEL SECURITY;
CREATE POLICY "sa_all" ON spam_keywords FOR ALL USING (EXISTS (SELECT 1 FROM resellers WHERE id = auth.uid() AND estado = 'super_admin'));
CREATE POLICY "read_all" ON spam_keywords FOR SELECT USING (true);

-- Seed data: insultos ES/EN/PT
INSERT INTO spam_keywords (categoria, keyword) VALUES
('insultos_es', 'idiota'), ('insultos_es', 'imbécil'), ('insultos_es', 'estúpido'),
('insultos_es', 'pendejo'), ('insultos_es', 'cabrón'), ('insultos_es', 'mentiroso'),
('insultos_es', 'fraude'), ('insultos_es', 'estafa'), ('insultos_es', 'ladrón'),
('insultos_es', 'inútil'), ('insultos_es', 'basura'), ('insultos_es', 'mierda'),
('insultos_en', 'idiot'), ('insultos_en', 'stupid'), ('insultos_en', 'scam'),
('insultos_en', 'fraud'), ('insultos_en', 'liar'), ('insultos_en', 'useless'),
('insultos_pt', 'idiota'), ('insultos_pt', 'estúpido'), ('insultos_pt', 'mentiroso'),
('insultos_pt', 'golpe'), ('insultos_pt', 'ladrão'), ('insultos_pt', 'inútil');
