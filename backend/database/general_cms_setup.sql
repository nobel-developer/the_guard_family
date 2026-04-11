-- general_cms_setup.sql
-- Tables for general admin-editable list content
-- These extend site_content for structured data with images
-- Run this in Supabase SQL Editor AFTER admins_setup.sql

BEGIN;

-- Team Members (bios + photos)
CREATE TABLE IF NOT EXISTS public.team_members (
  id          uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  name        text        NOT NULL,
  role        text        NOT NULL,
  bio         text,
  photo_url   text,
  sort_order  int         DEFAULT 0,
  is_active   boolean     DEFAULT true,
  created_by  uuid        REFERENCES public.admins(id),
  updated_by  uuid        REFERENCES public.admins(id),
  created_at  timestamptz DEFAULT now(),
  updated_at  timestamptz DEFAULT now()
);

-- Programs/Projects cards
CREATE TABLE IF NOT EXISTS public.programs (
  id          uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  title       text        NOT NULL,
  description text        NOT NULL,
  icon        text,       -- emoji like '📚'
  image_url   text,
  sort_order  int         DEFAULT 0,
  is_active   boolean     DEFAULT true,
  created_by  uuid        REFERENCES public.admins(id),
  updated_by  uuid        REFERENCES public.admins(id),
  created_at  timestamptz DEFAULT now(),
  updated_at  timestamptz DEFAULT now()
);

-- Gallery media (photos/videos)
CREATE TABLE IF NOT EXISTS public.gallery_media (
  id          uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  caption     text,
  image_url   text        NOT NULL,
  video_url   text,
  alt_text    text,
  sort_order  int         DEFAULT 0,
  is_active   boolean     DEFAULT true,
  created_by  uuid        REFERENCES public.admins(id),
  updated_by  uuid        REFERENCES public.admins(id),
  created_at  timestamptz DEFAULT now(),
  updated_at  timestamptz DEFAULT now()
);

-- Newsletter issues
CREATE TABLE IF NOT EXISTS public.newsletter_issues (
  id          uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  title       text        NOT NULL,
  issue_date  date        NOT NULL,
  content     text        NOT NULL,
  image_url   text,
  is_published boolean    DEFAULT false,
  created_by  uuid        REFERENCES public.admins(id),
  updated_by  uuid        REFERENCES public.admins(id),
  created_at  timestamptz DEFAULT now(),
  updated_at  timestamptz DEFAULT now()
);

-- Opportunities (scholarships/jobs)
CREATE TABLE IF NOT EXISTS public.opportunities (
  id             uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  title          text        NOT NULL,
  type           text        NOT NULL CHECK (type IN ('Scholarship','Job','Internship','Fellowship')),
  organization   text,
  deadline       date,
  description    text        NOT NULL,
  apply_link     text,
  image_url      text,
  expired        boolean     GENERATED ALWAYS AS (deadline IS NULL OR deadline < CURRENT_DATE) STORED,
  sort_order     int         DEFAULT 0,
  is_active      boolean     DEFAULT true,
  created_by     uuid        REFERENCES public.admins(id),
  updated_by     uuid        REFERENCES public.admins(id),
  created_at     timestamptz DEFAULT now(),
  updated_at     timestamptz DEFAULT now()
);

-- Impact Stories/Testimonials
CREATE TABLE IF NOT EXISTS public.impact_stories (
  id          uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  title       text        NOT NULL,
  story_type  text        CHECK (story_type IN ('success','testimonial','project')),
  content     text        NOT NULL,
  image_url   text,
  author      text,
  icon        text,       -- emoji
  sort_order  int         DEFAULT 0,
  is_active   boolean     DEFAULT true,
  created_by  uuid        REFERENCES public.admins(id),
  updated_by  uuid        REFERENCES public.admins(id),
  created_at  timestamptz DEFAULT now(),
  updated_at  timestamptz DEFAULT now()
);

-- Volunteer Roles (Get Involved)
CREATE TABLE IF NOT EXISTS public.volunteer_roles (
  id          uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  title       text        NOT NULL,
  commitment  text        NOT NULL,
  skills      text[],
  description text        NOT NULL,
  sort_order  int         DEFAULT 0,
  is_active   boolean     DEFAULT true,
  created_by  uuid        REFERENCES public.admins(id),
  updated_by  uuid        REFERENCES public.admins(id),
  created_at  timestamptz DEFAULT now(),
  updated_at  timestamptz DEFAULT now()
);

-- Indexes
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_team_members_sort ON team_members (sort_order);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_programs_sort ON programs (sort_order);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_gallery_sort ON gallery_media (sort_order);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_newsletter_date ON newsletter_issues (issue_date DESC);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_opportunities_deadline ON opportunities (deadline);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_stories_sort ON impact_stories (sort_order);
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_volunteer_sort ON volunteer_roles (sort_order);

-- RLS: Service role full access (backend), authenticated admins insert/update own
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_issues ENABLE ROW LEVEL SECURITY;
ALTER TABLE opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE impact_stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE volunteer_roles ENABLE ROW LEVEL SECURITY;

-- Service role policies (backend CMS)
CREATE POLICY "Service role full access" ON team_members FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Service role full access" ON programs FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Service role full access" ON gallery_media FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Service role full access" ON newsletter_issues FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Service role full access" ON opportunities FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Service role full access" ON impact_stories FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Service role full access" ON volunteer_roles FOR ALL USING (true) WITH CHECK (true);

COMMIT;

