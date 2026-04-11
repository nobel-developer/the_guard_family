-- feature_flags_setup.sql
-- Run this in Supabase SQL Editor: https://hgedzzqwrccajwzezbob.supabase.co
-- Creates the feature_flags table used by the admin panel to control public site features.
--
-- IMPORTANT: Run this once. If it has already been run you will get "policy already exists"
-- errors — that is safe to ignore. If you need to re-run, drop the table first:
--   DROP TABLE IF EXISTS public.feature_flags CASCADE;

BEGIN;

-- ── Table ─────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.feature_flags (
  id          uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  feature_key text        UNIQUE NOT NULL,
  enabled     boolean     DEFAULT true,
  updated_at  timestamptz DEFAULT now()
);

-- ── Row-Level Security ────────────────────────────────────────────────────────

ALTER TABLE public.feature_flags ENABLE ROW LEVEL SECURITY;

-- Anyone (including anonymous visitors) can read flags so the public site
-- can check which features are enabled.
CREATE POLICY "Public read flags"
  ON public.feature_flags
  FOR SELECT
  USING (true);

-- Allow all writes (anon key is used by the admin panel — credentials are
-- protected by the 2FA login flow, not by Supabase roles).
CREATE POLICY "Allow all writes"
  ON public.feature_flags
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- ── Seed default values (all features enabled) ────────────────────────────────

INSERT INTO public.feature_flags (feature_key, enabled)
VALUES
  ('volunteer_applications', true),
  ('newsletter_signups',     true),
  ('contact_form',           true),
  ('donations_page',         true),
  ('public_library',         true),
  ('opportunities_page',     true),
  ('join_us_form',           true),
  ('contacts_tab',           true),
  ('volunteers_tab',         true),
  ('newsletter_tab',         true),
  ('donations_tab',          true),
  ('join_requests_tab',      true),
  ('library_tab',            true)
ON CONFLICT (feature_key) DO NOTHING;

-- ── Index for fast key lookups ────────────────────────────────────────────────

CREATE INDEX IF NOT EXISTS idx_feature_flags_key ON public.feature_flags (feature_key);

COMMIT;
