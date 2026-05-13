-- 017_audit_log_deletions.sql -- INMUTABLE: solo INSERT permitido
CREATE TABLE IF NOT EXISTS audit_log_deletions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  audit_log_id uuid REFERENCES audit_logs(id),
  deleted_by uuid REFERENCES resellers(id),
  motivo text,
  created_at timestamp DEFAULT now()
);

ALTER TABLE audit_log_deletions ENABLE ROW LEVEL SECURITY;
-- Solo INSERT permitido - ni DELETE ni UPDATE
CREATE POLICY "append_only" ON audit_log_deletions FOR INSERT WITH CHECK (true);
