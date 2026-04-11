-- admins_extended.sql
-- Supabase SQL Editor: https://hgedzzqwrccajwzezbob.supabase.co
-- Run ONCE to extend admins table + create activity_log (SuperAdmin tab)

BEGIN;

-- Extend admins table
ALTER TABLE public.admins 
  ADD COLUMN IF NOT EXISTS status text DEFAULT 'active' CHECK (status IN ('active', 'suspended')),
  ADD COLUMN IF NOT EXISTS last_login timestamptz,
  ADD COLUMN IF NOT EXISTS sessions jsonb DEFAULT '[]'::jsonb;

-- Activity log table (shared across admins)
CREATE TABLE IF NOT EXISTS public.activity_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  timestamp timestamptz DEFAULT now(),
  admin_email text REFERENCES public.admins(login_email),
  action text NOT NULL,
  section_page text,
  details text,
  ip inet,
  user_agent text,
  status text DEFAULT 'success' CHECK (status IN ('success', 'error'))
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_activity_log_timestamp ON public.activity_log(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_activity_log_admin ON public.activity_log(admin_email);
CREATE INDEX IF NOT EXISTS idx_activity_log_action ON public.activity_log(action);

-- RLS: service_role only (backend)
ALTER TABLE public.activity_log ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service role only" ON public.activity_log 
  FOR ALL USING (true) WITH CHECK (true);

-- Trigger: Update last_login on successful admin action
CREATE OR REPLACE FUNCTION update_admin_last_login()
RETURNS trigger AS $$
BEGIN
  UPDATE public.admins 
  SET last_login = now()
  WHERE login_email = NEW.admin_email;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_activity_log_last_login
  AFTER INSERT ON public.activity_log
  FOR EACH ROW 
  WHEN (NEW.status = 'success' AND NEW.action IN ('login', 'cms_save', 'list_create_*', 'list_update_*'))
  EXECUTE FUNCTION update_admin_last_login();

COMMIT;

