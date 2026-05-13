-- 018_referrals.sql
CREATE TABLE IF NOT EXISTS referrals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reseller_id uuid REFERENCES resellers(id),
  referido_email text,
  referido_id uuid REFERENCES resellers(id),
  bonificacion_aplicada boolean DEFAULT false,
  created_at timestamp DEFAULT now()
);

ALTER TABLE referrals ENABLE ROW LEVEL SECURITY;
CREATE POLICY "reseller_own" ON referrals FOR ALL USING (reseller_id = auth.uid());
CREATE POLICY "sa_all" ON referrals FOR ALL USING (EXISTS (SELECT 1 FROM resellers WHERE id = auth.uid() AND estado = 'super_admin'));
