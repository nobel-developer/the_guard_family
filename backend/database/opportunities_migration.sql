-- opportunities_migration.sql
-- Adds eligibility and support_url columns to the existing opportunities table.
-- Run once in the Supabase SQL Editor.

ALTER TABLE opportunities ADD COLUMN IF NOT EXISTS eligibility  text;
ALTER TABLE opportunities ADD COLUMN IF NOT EXISTS support_url  text;
