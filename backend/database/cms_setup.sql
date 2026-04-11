-- ============================================================
-- site_content table — CMS content store
-- Run this ONCE in the Supabase SQL Editor:
-- https://hgedzzqwrccajwzezbob.supabase.co
-- ============================================================

CREATE TABLE IF NOT EXISTS site_content (
  id         UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  section    TEXT        NOT NULL,
  key        TEXT        NOT NULL,
  value      TEXT,
  type       TEXT        NOT NULL DEFAULT 'text',
  language   TEXT        NOT NULL DEFAULT 'en',
  updated_at     timestamptz NOT NULL DEFAULT now(),
  updated_by     uuid        REFERENCES public.admins(id) ON DELETE SET NULL,
  updated_by_email text,
  UNIQUE (section, key)
);

-- Enable Row Level Security
ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if re-running
DROP POLICY IF EXISTS "Public read site_content"  ON site_content;
DROP POLICY IF EXISTS "Allow public read"          ON site_content;
DROP POLICY IF EXISTS "Allow all insert"           ON site_content;
DROP POLICY IF EXISTS "Allow all update"           ON site_content;
DROP POLICY IF EXISTS "Allow all delete"           ON site_content;

-- Public read (needed by all public pages)
CREATE POLICY "Allow public read"
  ON site_content FOR SELECT
  USING (true);

-- Allow anon insert (CMS seed + first-time writes)
CREATE POLICY "Allow all insert"
  ON site_content FOR INSERT
  WITH CHECK (true);

-- Allow anon update (CMS saves)
CREATE POLICY "Allow all update"
  ON site_content FOR UPDATE
  USING (true);

-- Allow anon delete (CMS delete)
CREATE POLICY "Allow all delete"
  ON site_content FOR DELETE
  USING (true);

-- Index for fast section lookups
CREATE INDEX IF NOT EXISTS idx_site_content_section ON site_content (section);
