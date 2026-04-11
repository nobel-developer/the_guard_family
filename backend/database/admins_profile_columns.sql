-- Add profile columns to admins table
-- Run once in Supabase SQL Editor

ALTER TABLE admins ADD COLUMN IF NOT EXISTS photo_url text;
ALTER TABLE admins ADD COLUMN IF NOT EXISTS phone text;
