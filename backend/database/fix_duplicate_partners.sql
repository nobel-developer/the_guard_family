-- fix_duplicate_partners.sql
-- 1. Remove duplicate Nobel Tech Cafe rows, keeping the oldest (MIN id).
-- 2. Create the partner-logos storage bucket used for logo uploads in SuperAdmin.
-- Run once in the Supabase SQL Editor.

-- ── 1. Deduplicate Nobel Tech Cafe ────────────────────────────────────────────
DELETE FROM partners
WHERE name = 'Nobel Tech Cafe'
AND id NOT IN (
  SELECT MIN(id) FROM partners WHERE name = 'Nobel Tech Cafe'
);

-- ── 2. partner-logos storage bucket (2 MB limit, images only) ─────────────────
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'partner-logos',
  'partner-logos',
  true,
  2097152,
  ARRAY['image/jpeg','image/jpg','image/png','image/webp']
)
ON CONFLICT (id) DO UPDATE SET
  public             = true,
  file_size_limit    = 2097152,
  allowed_mime_types = ARRAY['image/jpeg','image/jpg','image/png','image/webp'];

-- ── 3. RLS policies for partner-logos ────────────────────────────────────────
DROP POLICY IF EXISTS "Public can view partner logos" ON storage.objects;
DROP POLICY IF EXISTS "Anon can upload partner logos" ON storage.objects;
DROP POLICY IF EXISTS "Anon can delete partner logos" ON storage.objects;

CREATE POLICY "Public can view partner logos"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'partner-logos');

CREATE POLICY "Anon can upload partner logos"
  ON storage.objects FOR INSERT
  TO anon
  WITH CHECK (bucket_id = 'partner-logos');

CREATE POLICY "Anon can delete partner logos"
  ON storage.objects FOR DELETE
  TO anon
  USING (bucket_id = 'partner-logos');
