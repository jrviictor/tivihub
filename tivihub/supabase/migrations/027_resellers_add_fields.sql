-- 027_resellers_add_fields.sql
ALTER TABLE resellers ADD COLUMN IF NOT EXISTS nombre_marca text;
ALTER TABLE resellers ADD COLUMN IF NOT EXISTS telefono text;
ALTER TABLE resellers ADD COLUMN IF NOT EXISTS avatar_url text;
