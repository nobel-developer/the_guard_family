# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Frontend
```bash
npm install        # Install frontend dependencies (run from repo root)
npm run dev        # Dev server → http://localhost:3000
npm run build      # Production build → dist/
npm run preview    # Preview the production build
```

### Backend
```bash
cd backend
npm install        # Install backend dependencies
npm run dev        # Nodemon dev server → http://localhost:3001
npm start          # Production server
```

Both servers must run simultaneously for forms, CMS saves, and 2FA to work. No test runner is configured.

## Architecture

### Router — `src/App.jsx`

`AppLayout` checks `location.pathname` first. **Admin routes are fully isolated** — they render zero public components:

```js
const isAdminRoute = location.pathname.startsWith('/admin')
                  || location.pathname.startsWith('/superadmin')
                  || location.pathname.startsWith('/adminpanel')
```

If `isAdminRoute` is true, a standalone `<Routes>` block renders only `AdminLayout` or `SuperAdminLayout` (no `<Navigation>`, `<Footer>`, `<AIAssistant>`, `<CookieBanner>`, `<AccessibilityWidget>`). The public site renders all of those for every other route.

**Admin route tree:**
- `/admin` → `AdminLayout` (outlet) → `Admin.jsx` — regular admin panel
- `/admin/cms` → `AdminLayout` (outlet) → `CMSPanel.jsx`
- `/superadmin` → `SuperAdminLayout` (outlet) → `SuperAdmin.jsx` — full super admin panel
- `/adminpanel` → `AdminPanel.jsx`

`Admin.jsx` and `SuperAdmin.jsx` each own their complete login + dashboard UI. The layout files (`AdminLayout.jsx`, `SuperAdminLayout.jsx`) are transparent shells that only provide an outer `<div>` wrapper — they never redirect or return null.

**Public routes** (16 total) are listed in the `else` branch of `AppLayout`. The home page renders only `<Hero>` — it does not stack all sections. Sections (`About`, `Programs`, etc.) are composed inside individual page components, not in `App.jsx`.

### Admin Panel — `src/pages/Admin.jsx`

Credentials: `theguardadmin@gmail.com` / `Theguardadmin2023@`. Session key: `gff_admin_session`.

Two-step login: credentials → OTP email via `POST /api/auth/send-otp` → `POST /api/auth/verify-otp`. On success calls `AdminContext.login()` which writes `{ role, email }` to `localStorage['gff_admin_session']`.

After login renders a tabbed dashboard (navy/gold colour scheme):
- **Dashboard tab** — live Supabase row counts + feature flag toggles + panel section visibility toggles
- **Data tabs** (Contacts, Volunteers, Newsletter, Donations, Join Requests) — fetch from Supabase, render tables, CSV export
- **Library tab** — full CRUD on `library_items` table via direct Supabase REST calls (uses `VITE_SUPABASE_ANON_KEY`)
- **Feature toggles** — upsert rows into `feature_flags` table; changes reflect on public site within 30 s

### Super Admin Panel — `src/pages/SuperAdmin.jsx`

Credentials: `iguynobel@gmail.com` / `Superadmin2003%`. Session key: `gff_superadmin_session`.

Same 2FA flow. After login renders a sidebar + main-area dashboard:

| Section | Component | Notes |
|---|---|---|
| Overview | inline | Live counts from 6 tables |
| CMS Editor | `CMSContent.jsx` | Reads/writes `site_content` via Supabase client |
| Content Editor | inline | Saves to localStorage (`gff_content`) |
| Library Manager | inline | CRUD on `library_items` |
| Opportunities Manager | inline | CRUD on `opportunities` |
| Data Manager | inline | Read-only view of all submission tables |
| Settings | inline | Saves to localStorage (`gff_settings`) |

### CMS System

`SiteContentContext` (`src/contexts/SiteContentContext.jsx`) is the live CMS layer used by public pages. On mount it fetches all rows from `site_content` (via `src/lib/supabase.js` — the anon-key Supabase client) and builds a `{ [section]: { [key]: value } }` map. Components call `getVal(section, key, fallback)`. It also applies CSS variables from the `global` section on load.

The backend route `GET /api/cms/content` is an alternative read path. `POST /api/cms/content` requires the `x-cms-token` header (`gff-cms-secure-2024`, stored in `localStorage['gff_cms_token']` after super-admin login).

`CMSContent.jsx` (`src/components/admin/CMSContent.jsx`) is the actual CMS editor UI — embedded in SuperAdmin's "CMS Editor" tab and available standalone at `/admin/cms`.

### Feature Flags

`useFeatureFlags()` hook (`src/hooks/useFeatureFlags.js`) polls `feature_flags` table every 30 s via the anon key. Returns `isEnabled(key)` — defaults to `true` while loading or for unknown keys (fail-open). Used in `Navigation.jsx` to conditionally include menu items, and should be used in page components to gate forms/sections.

`AdminContext` (`src/contexts/AdminContext.jsx`) exposes `isAdmin`, `isSuperAdmin`, `adminEmail`, `login()`, `logout()`. Reads from `localStorage['gff_admin_session']` on mount.

### 2FA — `backend/routes/auth.js`

OTPs stored in an in-memory `Map` (not persisted across restarts). 10-minute expiry, 3-attempt lockout (15 min). Allowed emails are hardcoded: `iguynobel@gmail.com` and `theguardadmin@gmail.com`. Uses Resend via `backend/config/resend.js`.

### Backend — Express on port 3001

CommonJS (`require`/`module.exports`). The frontend is ES modules — never mix the two.

| Route | File | What it does |
|---|---|---|
| `POST /api/contact` | `routes/contact.js` | Saves to Supabase, sends emails via Resend |
| `POST /api/volunteer` | `routes/volunteer.js` | Saves application, sends confirmation email |
| `POST /api/newsletter` | `routes/newsletter.js` | Upserts subscriber, handles deduplication |
| `POST /api/donate` | `routes/donate.js` | Initiates MTN MoMo payment (returns **202**) |
| `GET /api/donate/status/:id` | `routes/donate.js` | Polls MoMo, syncs status to Supabase |
| `POST /api/join` | `routes/joinUs.js` | Saves join request |
| `GET/POST /api/cms/content` | `routes/cms.js` | CMS read (public) / write (token-gated) |
| `POST /api/auth/send-otp` | `routes/auth.js` | Generates & emails OTP |
| `POST /api/auth/verify-otp` | `routes/auth.js` | Verifies OTP |
| `GET /api/health` | `server.js` | `{ status: 'ok', timestamp }` |

**MoMo payment flow:** `POST /api/donate` → MTN MoMo returns 202 → frontend polls `GET /api/donate/status/:referenceId` every 4 s until `successful` / `failed`, or 2-minute timeout.

CORS is locked to `process.env.FRONTEND_URL` (defaults to `http://localhost:3000`).

**Shared utilities:**
- `backend/config/supabase.js` — service-role key client (bypasses RLS)
- `backend/config/resend.js` — Resend email client
- `backend/middleware/validate.js` — `requireFields`, `validateEmail`, `validateRwandanPhone`, `normalisePhone`, `sanitise`
- `backend/middleware/rateLimiter.js` — per-route rate limiters via `express-rate-limit`

## Database

Supabase (Postgres). Project URL: `https://hgedzzqwrccajwzezbob.supabase.co`.

| Table | Purpose |
|---|---|
| `contact_submissions` | `first_name`, `last_name`, `email`, `reason`, `message` |
| `volunteer_applications` | `name`, `email`, `role`, `availability`, `motivation`, `profile_picture_url` |
| `newsletter_subscribers` | `email` (UNIQUE), `active` boolean |
| `donations` | `reference_id`, `amount`, `currency`, `phone`, `donor_name`, `donor_email`, `status`, `momo_status` |
| `join_requests` | `name`, `email`, `phone`, `role`, `message`, `profile_picture_url` |
| `library_items` | `title`, `author`, `category`, `description`, `url`, `visibility` |
| `opportunities` | `title`, `type`, `organization`, `deadline`, `description`, `apply_link`, `expired` |
| `site_content` | CMS: `section`, `key`, `value`, `type`, `language` — UNIQUE on `(section, key)` |
| `feature_flags` | `feature_key` (UNIQUE), `enabled` boolean, `updated_at` |

RLS is enabled on all tables. The backend uses the service-role key. The frontend admin panels use the **anon key** for direct Supabase REST calls — RLS policies for admin-facing tables use `USING (true)` to allow anon writes.

**SQL setup files** (run once in Supabase SQL Editor):
- `backend/database/cms_setup.sql` — `site_content` table + RLS
- `backend/database/feature_flags_setup.sql` — `feature_flags` table + RLS
- `backend/database/storage_setup.sql` — Storage bucket policies

## Environment Variables

`backend/.env` (required, not committed):

```
SUPABASE_URL=
SUPABASE_SERVICE_KEY=

RESEND_API_KEY=
RESEND_FROM_EMAIL=        # e.g. noreply@yourdomain.com
FOUNDATION_EMAIL=         # theguardfamilyf@gmail.com

MTN_MOMO_BASE_URL=        # https://sandbox.momodeveloper.mtn.com
MTN_MOMO_SUBSCRIPTION_KEY=
MTN_MOMO_API_USER=
MTN_MOMO_API_KEY=
MTN_MOMO_TARGET_ENV=      # sandbox | production
MTN_MOMO_CURRENCY=        # RWF

CMS_ADMIN_TOKEN=gff-cms-secure-2024
PORT=3001
FRONTEND_URL=http://localhost:3000
```

Frontend reads `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from `.env` at the repo root (Vite injects these at build time).

## Styling

CSS custom properties in `src/index.css` are the source of truth. Use Tailwind classes in JSX — never raw hex values.

| CSS variable | Tailwind class | Value | Use |
|---|---|---|---|
| `--orchid` | `text-orchid-500` / `bg-orchid` | `#cc60c8` | Accents, italic emphasis |
| `--orchid-dk` | `text-orchid-700` | `#a040a0` | Darker orchid text |
| `--orchid-lt` | `text-orchid-300` | `#e8a0e4` | Light orchid, hover borders |
| `--sea-green` | `text-sea-green` / `bg-sea-green` | `#1C3D2E` | CTAs, buttons, section labels |
| `--sea-green-lt` | `bg-sea-green-600` | `#2A5A43` | Button hover state |
| `--thistle-lt` | `bg-thistle-100` | `#F0EBE1` | Section backgrounds |
| `--thistle` | `bg-thistle-300` | `#D9CEBC` | Borders, dividers |

**Critical CSS quirk:** `src/index.css` globally overrides `bg-white` on `section` and `div` to `#F7F4EF` (cream) via `!important`. Admin panels avoid this by using explicit background colors (`bg-gray-50`, inline styles).

**Shared utility classes** (defined in `src/index.css`):
- `.btn-primary` — sea-green solid pill button
- `.btn-secondary` — orchid outlined pill button
- `.section-eye` — monospace eyebrow label with leading line
- `.section-title` — fluid-size decorative heading
- `.reveal` / `.reveal.visible` — intersection-observer fade-in

**Fonts** (loaded via Google Fonts in `src/index.css`):
- `Cinzel Decorative` — all `h1`–`h6` globally
- `EB Garamond` — body default
- `Libre Baskerville` — `.header` class
- `Cormorant Upright` (italic) — `.display` class
- `DM Mono` — `.mono` / `.section-eye`
- `Noto Sans Arabic` — `font-arabic` Tailwind class

## Content

- Email: theguardfamilyf@gmail.com
- WhatsApp: +250 792 048 080
- Founded 2022, launched January 2023, Rwanda
- Phone validation accepts Rwandan numbers only: `07XXXXXXXX` or `+250 7XXXXXXXX`
