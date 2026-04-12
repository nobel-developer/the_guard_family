-- partners_migration.sql
-- Creates the partners table, enables RLS, and seeds Nobel Tech Cafe.
-- Run once in the Supabase SQL Editor.

-- ── 1. Create the partners table ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS partners (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text NOT NULL,
  type        text NOT NULL DEFAULT 'Technology' CHECK (type IN ('Technology','NGO','Government','Education','Health','Finance','Media','Other')),
  description text,
  website_url text,
  logo_url    text,
  is_active   boolean NOT NULL DEFAULT true,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- ── 2. Enable RLS ─────────────────────────────────────────────────────────────
ALTER TABLE partners ENABLE ROW LEVEL SECURITY;

-- ── 3. RLS policies ───────────────────────────────────────────────────────────
-- Drop any old policies first
DROP POLICY IF EXISTS "Public can view partners"     ON partners;
DROP POLICY IF EXISTS "Anon can insert partners"     ON partners;
DROP POLICY IF EXISTS "Anon can update partners"     ON partners;
DROP POLICY IF EXISTS "Anon can delete partners"     ON partners;

-- Anyone can read active partners (public site)
CREATE POLICY "Public can view partners"
  ON partners FOR SELECT
  USING (true);

-- Admin panel uses anon key — allow anon writes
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

-- ── 4. Seed Nobel Tech Cafe ───────────────────────────────────────────────────
INSERT INTO partners (name, type, description, website_url, logo_url, is_active)
SELECT
  'Nobel Tech Cafe',
  'Technology',
  'A technology hub and innovation centre supporting digital skills, entrepreneurship, and youth empowerment in Rwanda.',
  'https://nobeltechcafe.com',
  NULL,
  true
WHERE NOT EXISTS (
  SELECT 1 FROM partners WHERE name = 'Nobel Tech Cafe'
);
