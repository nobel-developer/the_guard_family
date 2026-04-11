-- storage_policies_fix.sql
-- Run this in Supabase SQL Editor: https://hgedzzqwrccajwzezbob.supabase.co
--
-- Fixes the "new row violates row-level security policy" error for the
-- cms-images storage bucket. Ensures the bucket exists and is public,
-- then adds permissive policies for all operations (INSERT, SELECT, UPDATE, DELETE).
--
-- Safe to re-run — uses IF NOT EXISTS / ON CONFLICT to avoid errors.

-- ── Ensure bucket exists and is public ───────────────────────────────────────

INSERT INTO storage.buckets (id, name, public)
VALUES ('cms-images', 'cms-images', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- ── Drop any conflicting old policies before recreating ──────────────────────

DROP POLICY IF EXISTS "Allow public uploads cms-images"  ON storage.objects;
DROP POLICY IF EXISTS "Allow public read cms-images"     ON storage.objects;
DROP POLICY IF EXISTS "Allow public update cms-images"   ON storage.objects;
DROP POLICY IF EXISTS "Allow public delete cms-images"   ON storage.objects;

-- ── cms-images: full anon access (required for CMS image uploads) ─────────────

CREATE POLICY "Allow public uploads cms-images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'cms-images');

CREATE POLICY "Allow public read cms-images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'cms-images');

CREATE POLICY "Allow public update cms-images"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'cms-images');

CREATE POLICY "Allow public delete cms-images"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'cms-images');

-- ── Alternate policy names (as requested — safe to run, no-ops if above exist) ─

DROP POLICY IF EXISTS "Allow public uploads to cms-images"   ON storage.objects;
DROP POLICY IF EXISTS "Allow public updates to cms-images"   ON storage.objects;
DROP POLICY IF EXISTS "Allow public deletes from cms-images" ON storage.objects;

CREATE POLICY "Allow public uploads to cms-images"
  ON storage.objects FOR INSERT
  TO public
  WITH CHECK (bucket_id = 'cms-images');

CREATE POLICY "Allow public updates to cms-images"
  ON storage.objects FOR UPDATE
  TO public
  USING (bucket_id = 'cms-images');

CREATE POLICY "Allow public deletes from cms-images"
  ON storage.objects FOR DELETE
  TO public
  USING (bucket_id = 'cms-images');

-- ── Also ensure admin-avatars and profile-pictures have UPDATE/DELETE ─────────
-- (storage_setup.sql only added INSERT + SELECT; this adds the missing ones)

DROP POLICY IF EXISTS "Allow update admin-avatars" ON storage.objects;
DROP POLICY IF EXISTS "Allow delete admin-avatars" ON storage.objects;
DROP POLICY IF EXISTS "Allow update profile-pictures" ON storage.objects;
DROP POLICY IF EXISTS "Allow delete profile-pictures" ON storage.objects;

CREATE POLICY "Allow update admin-avatars"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'admin-avatars');

CREATE POLICY "Allow delete admin-avatars"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'admin-avatars');

CREATE POLICY "Allow update profile-pictures"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'profile-pictures');

CREATE POLICY "Allow delete profile-pictures"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'profile-pictures');
