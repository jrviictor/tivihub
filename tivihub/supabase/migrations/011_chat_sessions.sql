-- 011_chat_sessions.sql
CREATE TABLE IF NOT EXISTS chat_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  server_id uuid REFERENCES servers(id) ON DELETE CASCADE,
  reseller_id uuid REFERENCES resellers(id) ON DELETE CASCADE,
  ticket_id uuid REFERENCES tickets(id),
  session_token text UNIQUE NOT NULL,
  cliente_ip text,
  cliente_fingerprint text,
  cliente_user_agent text,
  cliente_nombre text,
  pais text,
  estado text DEFAULT 'activa',
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now()
);

ALTER TABLE chat_sessions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reseller_own" ON chat_sessions FOR ALL USING (reseller_id = auth.uid());
CREATE POLICY "public_create_session" ON chat_sessions FOR INSERT WITH CHECK (true);
CREATE POLICY "public_read_own_session" ON chat_sessions FOR SELECT USING (session_token = current_setting('app.session_token', true));
