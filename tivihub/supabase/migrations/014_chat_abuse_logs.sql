-- 014_chat_abuse_logs.sql
CREATE TABLE IF NOT EXISTS chat_abuse_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reseller_id uuid REFERENCES resellers(id) ON DELETE CASCADE,
  session_id uuid REFERENCES chat_sessions(id),
  tipo text NOT NULL,
  cliente_ip text,
  cliente_fingerprint text,
  contador integer DEFAULT 1,
  bloqueado boolean DEFAULT false,
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now()
);

ALTER TABLE chat_abuse_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reseller_own" ON chat_abuse_logs FOR ALL USING (reseller_id = auth.uid());
CREATE POLICY "sa_all" ON chat_abuse_logs FOR ALL USING (EXISTS (SELECT 1 FROM resellers WHERE id = auth.uid() AND estado = 'super_admin'));
