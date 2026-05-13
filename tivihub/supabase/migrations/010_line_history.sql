-- 010_line_history.sql
CREATE TABLE IF NOT EXISTS line_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  line_id uuid REFERENCES extended_line_data(id) ON DELETE CASCADE,
  reseller_id uuid REFERENCES resellers(id) ON DELETE CASCADE,
  campo text NOT NULL,
  valor_anterior text,
  valor_nuevo text,
  source text DEFAULT 'hitl',
  created_at timestamp DEFAULT now()
);

ALTER TABLE line_history ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reseller_own" ON line_history FOR ALL USING (reseller_id = auth.uid());
CREATE POLICY "sa_all" ON line_history FOR ALL USING (EXISTS (SELECT 1 FROM resellers WHERE id = auth.uid() AND estado = 'super_admin'));
