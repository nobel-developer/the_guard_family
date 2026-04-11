-- ============================================================
-- Supabase Storage bucket setup
-- Run in Supabase SQL Editor:
-- https://hgedzzqwrccajwzezbob.supabase.co
-- ============================================================

-- Create buckets (skip if they already exist)
INSERT INTO storage.buckets (id, name, public)
VALUES
  ('profile-pictures', 'profile-pictures', true),
  ('admin-avatars',    'admin-avatars',    true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- ── profile-pictures bucket policies ────────────────────────
-- Allow public read
CREATE POLICY "Public read profile-pictures"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'profile-pictures');

-- Allow anon upload
CREATE POLICY "Anon upload profile-pictures"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'profile-pictures');

-- ── admin-avatars bucket policies ───────────────────────────
-- Allow public read
CREATE POLICY "Public read admin-avatars"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'admin-avatars');

-- Allow anon upload
CREATE POLICY "Anon upload admin-avatars"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'admin-avatars');
