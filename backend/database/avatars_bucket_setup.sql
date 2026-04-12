-- avatars_bucket_setup.sql
-- Creates the "avatars" Supabase Storage bucket used for admin profile photos.
-- Run once in the Supabase SQL Editor.

-- ── 1. Create the bucket ──────────────────────────────────────────────────────
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'avatars',
  'avatars',
  true,
  2097152,   -- 2 MB
  ARRAY['image/jpeg','image/jpg','image/png','image/webp']
)
ON CONFLICT (id) DO UPDATE SET
  public             = true,
  file_size_limit    = 2097152,
  allowed_mime_types = ARRAY['image/jpeg','image/jpg','image/png','image/webp'];

-- ── 2. RLS policies ───────────────────────────────────────────────────────────
DROP POLICY IF EXISTS "Public can view avatars"  ON storage.objects;
DROP POLICY IF EXISTS "Anon can upload avatars"  ON storage.objects;
DROP POLICY IF EXISTS "Anon can delete avatars"  ON storage.objects;

CREATE POLICY "Public can view avatars"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'avatars');

CREATE POLICY "Anon can upload avatars"
  ON storage.objects FOR INSERT
  TO anon
  WITH CHECK (bucket_id = 'avatars');

CREATE POLICY "Anon can delete avatars"
  ON storage.objects FOR DELETE
  TO anon
  USING (bucket_id = 'avatars');
