-- library_items table setup
-- Run once in Supabase SQL Editor

CREATE TABLE IF NOT EXISTS library_items (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  author text,
  category text,
  visibility text DEFAULT 'public',
  url text,
  description text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE library_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public_read_library" ON library_items
  FOR SELECT TO anon USING (visibility = 'public');

CREATE POLICY "anon_all_library" ON library_items
  FOR ALL TO anon USING (true) WITH CHECK (true);
