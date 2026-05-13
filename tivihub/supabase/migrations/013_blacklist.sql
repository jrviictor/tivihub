-- 013_blacklist.sql
CREATE TABLE IF NOT EXISTS blacklist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reseller_id uuid REFERENCES resellers(id) ON DELETE CASCADE,
  tipo text NOT NULL,
  valor text NOT NULL,
  motivo_tipo text,
  bloqueado boolean DEFAULT true,
  created_at timestamp DEFAULT now()
);

ALTER TABLE blacklist ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reseller_own" ON blacklist FOR ALL USING (reseller_id = auth.uid());
CREATE POLICY "sa_all" ON blacklist FOR ALL USING (EXISTS (SELECT 1 FROM resellers WHERE id = auth.uid() AND estado = 'super_admin'));
