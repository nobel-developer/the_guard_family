-- activity_log.sql
-- Centralized admin activity logging table for both general admin and superadmin
-- Run this in Supabase SQL Editor

BEGIN;

CREATE TABLE IF NOT EXISTS public.activity_log (
  id          uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  admin_email text        REFERENCES public.admins(login_email) ON DELETE SET NULL,
  action      text        NOT NULL,  -- 'cms_save', 'item_create', 'item_delete', 'login', etc.
  section     text,                  -- 'home', 'about', 'team_members', etc.
  details     jsonb,                 -- { field: 'old→new', item_id: 123 }
  status      text        NOT NULL CHECK (status IN ('success', 'error')),
  ip_address  inet,
  user_agent  text,
  created_at  timestamptz DEFAULT now()
);

-- Index for fast queries
CREATE INDEX IF NOT EXISTS idx_activity_log_admin ON activity_log (admin_email);
CREATE INDEX IF NOT EXISTS idx_activity_log_section ON activity_log (section);
CREATE INDEX IF NOT EXISTS idx_activity_log_created ON activity_log (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_activity_log_action ON activity_log (action);

-- Enable RLS
ALTER TABLE public.activity_log ENABLE ROW LEVEL SECURITY;

-- Superadmin sees all logs
CREATE POLICY "Superadmins see all logs" ON activity_log
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.admins 
      WHERE login_email = auth.jwt() ->> 'email' 
      AND role = 'superadmin'
    )
  );

-- General admins see only their own logs
CREATE POLICY "Admins see own logs" ON activity_log
  FOR SELECT USING (
    login_email = auth.jwt() ->> 'email'
  );

-- Service role can insert (backend logging)
CREATE POLICY "Service role insert" ON activity_log
  FOR INSERT WITH CHECK (true);

COMMIT;

