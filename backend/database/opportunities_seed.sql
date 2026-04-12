-- opportunities_seed.sql
-- Run once in the Supabase SQL Editor.
-- Safe to re-run: all INSERTs are guarded with WHERE NOT EXISTS.

-- ── 1. Ensure new columns exist ──────────────────────────────────────────────
ALTER TABLE opportunities ADD COLUMN IF NOT EXISTS eligibility      text;
ALTER TABLE opportunities ADD COLUMN IF NOT EXISTS support_url      text;
-- deadline_display stores human-readable text like 'Rolling', 'Varies',
-- 'Annual — check website' for opportunities that have no fixed closing date.
-- The deadline (date) column is kept for sorting; deadline_display is used for rendering.
ALTER TABLE opportunities ADD COLUMN IF NOT EXISTS deadline_display text;

-- ── 2. Fix type CHECK constraint to allow 'Program' ───────────────────────────
ALTER TABLE opportunities DROP CONSTRAINT IF EXISTS opportunities_type_check;
ALTER TABLE opportunities ADD CONSTRAINT opportunities_type_check
  CHECK (type IN ('Scholarship','Job','Internship','Fellowship','Program'));

-- ── 3. Seed hardcoded opportunities ──────────────────────────────────────────
-- Each INSERT is wrapped in WHERE NOT EXISTS to prevent duplicates on re-run.

INSERT INTO opportunities
  (title, type, organization, deadline, deadline_display,
   description, eligibility, apply_link, support_url, is_active)
SELECT
  'Mastercard Foundation Scholars Program',
  'Scholarship',
  'Mastercard Foundation',
  NULL,
  'Varies',
  'Full scholarships for academically talented yet economically disadvantaged young Africans to study at leading African and international universities.',
  'African youth, strong academic record, demonstrated leadership',
  'https://mastercardfdn.org/all-programs/scholars-program/',
  '/contact',
  true
WHERE NOT EXISTS (
  SELECT 1 FROM opportunities WHERE title = 'Mastercard Foundation Scholars Program'
);

INSERT INTO opportunities
  (title, type, organization, deadline, deadline_display,
   description, eligibility, apply_link, support_url, is_active)
SELECT
  'UNHCR Rwanda Youth Internship',
  'Internship',
  'UNHCR Rwanda',
  NULL,
  'Rolling',
  'Internship opportunities within UNHCR operations in Rwanda, covering protection, legal, communications, and field operations.',
  'University students or recent graduates, residing in Rwanda',
  'https://www.unhcr.org/careers',
  '/contact',
  true
WHERE NOT EXISTS (
  SELECT 1 FROM opportunities WHERE title = 'UNHCR Rwanda Youth Internship'
);

INSERT INTO opportunities
  (title, type, organization, deadline, deadline_display,
   description, eligibility, apply_link, support_url, is_active)
SELECT
  'DAFI Tertiary Education Scholarship',
  'Scholarship',
  'UNHCR / German Government',
  NULL,
  'Annual — check website',
  'Scholarships enabling refugees to access tertiary education in their country of asylum. Covers tuition, living allowance, and study materials.',
  'Registered refugees in Rwanda with strong secondary grades',
  'https://www.unhcr.org/dafi-scholarships',
  '/contact',
  true
WHERE NOT EXISTS (
  SELECT 1 FROM opportunities WHERE title = 'DAFI Tertiary Education Scholarship'
);

INSERT INTO opportunities
  (title, type, organization, deadline, deadline_display,
   description, eligibility, apply_link, support_url, is_active)
SELECT
  'NGO Sector Youth Jobs — Kigali',
  'Job',
  'Various NGOs',
  '2026-05-15',
  NULL,
  'A curated list of entry-level roles at NGOs operating in Rwanda, refreshed monthly. Focus on youth empowerment, health, and education sectors.',
  'Open to Rwandan nationals and registered refugees where permitted',
  NULL,
  '/contact',
  true
WHERE NOT EXISTS (
  SELECT 1 FROM opportunities WHERE title = 'NGO Sector Youth Jobs — Kigali'
);

INSERT INTO opportunities
  (title, type, organization, deadline, deadline_display,
   description, eligibility, apply_link, support_url, is_active)
SELECT
  'ALX Africa — Digital Skills Program',
  'Program',
  'ALX Africa',
  NULL,
  'Rolling',
  'Intensive training programs in software engineering, data science, and business leadership — fully funded for qualifying African youth.',
  'African youth 18–35, internet access, commitment to full program',
  'https://www.alxafrica.com/',
  '/contact',
  true
WHERE NOT EXISTS (
  SELECT 1 FROM opportunities WHERE title = 'ALX Africa — Digital Skills Program'
);
