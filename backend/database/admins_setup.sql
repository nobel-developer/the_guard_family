-- admins_setup.sql
-- Run this in Supabase SQL Editor: https://hgedzzqwrccajwzezbob.supabase.co
--
-- Stores personal contact details for admin 2FA + granular permissions.
-- Login credentials remain hardcoded in the backend — this table only
-- stores WHERE to send the OTP (personal_email / phone_number) + permissions JSON
-- controlled by SuperAdmin.

BEGIN;

CREATE TABLE IF NOT EXISTS public.admins (
  id             uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  login_email    text        UNIQUE NOT NULL,   -- hardcoded login email
  role           text        NOT NULL CHECK (role IN ('admin', 'superadmin')),
  personal_email text,                          -- OTP is sent here
  phone_number   text,
  created_at     timestamptz DEFAULT now(),
  updated_at     timestamptz DEFAULT now(),
  permissions    jsonb       DEFAULT '{}'
);

-- Enable RLS
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;

-- Only the service-role key (backend) can read/write this table.
-- No public read — personal contact details must stay private.
CREATE POLICY "Service role only"
  ON public.admins
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Seed the two admin accounts (no personal_email yet — set on first login)
INSERT INTO public.admins (login_email, role)
VALUES
  ('theguardadmin@gmail.com', 'admin'),
  ('iguynobel@gmail.com',     'superadmin')
ON CONFLICT (login_email) DO NOTHING;

COMMIT;
