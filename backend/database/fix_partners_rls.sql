-- fix_partners_rls.sql
-- Rewrites all RLS policies on the partners table so that:
--   - Anyone (public site) can SELECT all rows
--   - The anon role (admin panel uses the Supabase anon key, NOT a Supabase Auth
--     session, so auth.role() = 'authenticated' would BREAK admin writes)
--     can INSERT / UPDATE / DELETE
-- Run once in the Supabase SQL Editor.

-- Drop every existing policy to start clean
DROP POLICY IF EXISTS "Public can view partners"             ON partners;
DROP POLICY IF EXISTS "Public can read all partners"         ON partners;
DROP POLICY IF EXISTS "Public can read active partners"      ON partners;
DROP POLICY IF EXISTS "Anon can insert partners"             ON partners;
DROP POLICY IF EXISTS "Anon can update partners"             ON partners;
DROP POLICY IF EXISTS "Anon can delete partners"             ON partners;
DROP POLICY IF EXISTS "Anon can manage partners"             ON partners;
DROP POLICY IF EXISTS "Authenticated can manage partners"    ON partners;

-- Public read — all roles, all rows (public page filters by is_active in JS)
CREATE POLICY "Public can read all partners"
  ON partners FOR SELECT
  USING (true);

-- Anon write — admin panel authenticates with the anon key (no Supabase Auth),
-- so the executing role is 'anon', not 'authenticated'
CREATE POLICY "Anon can insert partners"
  ON partners FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anon can update partners"
  ON partners FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anon can delete partners"
  ON partners FOR DELETE
  TO anon
  USING (true);
