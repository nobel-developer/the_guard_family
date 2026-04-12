-- gallery_storage_setup.sql
-- Creates the "gallery" Supabase Storage bucket and its RLS policies.
-- Run once in the Supabase SQL Editor.

-- ── 1. Create the gallery bucket (public, 50 MB per-file limit) ───────────────
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'gallery',
  'gallery',
  true,
  52428800,   -- 50 MB in bytes
  ARRAY[
    'image/jpeg','image/jpg','image/png','image/webp',
    'image/gif','image/heic','image/heif',
    'video/mp4','video/quicktime','video/avi',
    'video/webm','video/x-msvideo'
  ]
)
ON CONFLICT (id) DO UPDATE SET
  public            = true,
  file_size_limit   = 52428800,
  allowed_mime_types = ARRAY[
    'image/jpeg','image/jpg','image/png','image/webp',
    'image/gif','image/heic','image/heif',
    'video/mp4','video/quicktime','video/avi',
    'video/webm','video/x-msvideo'
  ];

-- ── 2. RLS policies ───────────────────────────────────────────────────────────
-- The admin panel uses the Supabase anon key (no Supabase Auth session),
-- so we allow anon INSERT/DELETE for the gallery bucket.
-- If you later add Supabase Auth, switch TO authenticated and tighten the CHECK.

-- Drop old conflicting policies if any
DROP POLICY IF EXISTS "Allow public uploads gallery"    ON storage.objects;
DROP POLICY IF EXISTS "Allow public read gallery"       ON storage.objects;
DROP POLICY IF EXISTS "Allow public delete gallery"     ON storage.objects;
DROP POLICY IF EXISTS "Authenticated can upload"        ON storage.objects;
DROP POLICY IF EXISTS "Public can view gallery"         ON storage.objects;
DROP POLICY IF EXISTS "Authenticated can delete"        ON storage.objects;

-- Public read (anyone can view gallery images)
CREATE POLICY "Public can view gallery"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'gallery');

-- Anon upload (admin panel uses anon key)
CREATE POLICY "Allow public uploads gallery"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'gallery');

-- Anon delete (admin can remove gallery files)
CREATE POLICY "Allow public delete gallery"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'gallery');
