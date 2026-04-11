-- The Guard Family Foundation — Supabase Database Migration
-- Run this in the Supabase SQL Editor (Dashboard → SQL Editor → New query)

-- ─────────────────────────────────────────────
-- 1. contacts
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS contacts (
id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
name             text        NOT NULL,
email            text        NOT NULL,
subject          text        NOT NULL,
message          text        NOT NULL,
created_at       timestamptz NOT NULL DEFAULT now()
);

-- ─────────────────────────────────────────────
-- 2. volunteers
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS volunteers (
id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
name             text        NOT NULL,
email            text        NOT NULL,
phone            text,
motivation       text,
skills           text,
created_at       timestamptz NOT NULL DEFAULT now()
);

-- ─────────────────────────────────────────────
-- 3. newsletter_subscribers
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
name             text,
email            text        NOT NULL UNIQUE,
created_at       timestamptz NOT NULL DEFAULT now()
);

-- ─────────────────────────────────────────────
-- 4. donations
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS donations (
id                   uuid PRIMARY KEY DEFAULT gen_random_uuid(),
name                 text        NOT NULL,
email                text        NOT NULL,
phone                text,
amount               numeric(12, 2) NOT NULL CHECK (amount > 0),
currency             text        NOT NULL DEFAULT 'RWF',
momo_transaction_id  text,
status               text        NOT NULL DEFAULT 'pending'
                        CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
created_at           timestamptz NOT NULL DEFAULT now()
);

-- ─────────────────────────────────────────────
-- Row Level Security (enable but keep open for
-- service-role inserts from your backend)
-- ─────────────────────────────────────────────
ALTER TABLE contacts               ENABLE ROW LEVEL SECURITY;
ALTER TABLE volunteers             ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE donations              ENABLE ROW LEVEL SECURITY;

-- Allow anonymous INSERT (public form submissions)
CREATE POLICY "allow_insert_contacts"
ON contacts FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "allow_insert_volunteers"
ON volunteers FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "allow_insert_newsletter"
ON newsletter_subscribers FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "allow_insert_donations"
ON donations FOR INSERT TO anon WITH CHECK (true);

-- Only service_role (your backend) can SELECT all rows
CREATE POLICY "service_select_contacts"
ON contacts FOR SELECT TO service_role USING (true);

CREATE POLICY "service_select_volunteers"
ON volunteers FOR SELECT TO service_role USING (true);

CREATE POLICY "service_select_newsletter"
ON newsletter_subscribers FOR SELECT TO service_role USING (true);

CREATE POLICY "service_select_donations"
ON donations FOR SELECT TO service_role USING (true);

-- ─────────────────────────────────────────────
-- Indexes for common queries
-- ─────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_contacts_created_at
ON contacts (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_volunteers_created_at
ON volunteers (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_newsletter_email
ON newsletter_subscribers (email);

CREATE INDEX IF NOT EXISTS idx_donations_status
ON donations (status);

CREATE INDEX IF NOT EXISTS idx_donations_created_at
ON donations (created_at DESC);