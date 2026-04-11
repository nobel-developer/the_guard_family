# The Guard Family Foundation — Backend API

Node.js + Express API server. Handles contact forms, volunteer applications, newsletter signups, and MTN Mobile Money donations.

## Stack

| Service | Purpose |
|---|---|
| **Express** | HTTP server & routing |
| **Supabase** | PostgreSQL database |
| **Resend** | Transactional email |
| **MTN MoMo API** | Mobile Money payments (Rwanda) |

---

## Quick Start

```bash
cd backend
npm install
cp .env.example .env   # then fill in your credentials
npm run dev            # starts on http://localhost:3001
```

---

## Environment Variables

Copy `.env.example` to `.env` and fill in each value. See comments in that file for where to find each key.

---

## Supabase Setup

Create these four tables in your Supabase project (**SQL Editor → New query**):

```sql
-- Contact form submissions
create table contact_submissions (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text not null,
  email text not null,
  reason text,
  message text not null,
  created_at timestamptz default now()
);

-- Volunteer applications
create table volunteer_applications (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  role text not null,
  availability text not null,
  motivation text,
  created_at timestamptz default now()
);

-- Newsletter subscribers
create table newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  name text,
  email text not null unique,
  subscribed_at timestamptz default now(),
  active boolean default true
);

-- Donation transactions
create table donations (
  id uuid primary key default gen_random_uuid(),
  reference_id uuid not null unique,
  amount numeric not null,
  currency text default 'RWF',
  phone text not null,
  donor_name text,
  donor_email text,
  status text default 'pending',
  momo_status text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
```

> Use the **service role key** (not the anon key) in `SUPABASE_SERVICE_KEY`. The service role key bypasses Row Level Security so the server can write to all tables.

---

## Resend Setup

1. Sign up at [resend.com](https://resend.com)
2. Add and verify your sending domain (or use `onboarding@resend.dev` for testing — this only delivers to your own verified email)
3. Create an API key and add it to `.env`

---

## MTN MoMo Setup

### Sandbox (for development)

1. Register at [momodeveloper.mtn.com](https://momodeveloper.mtn.com)
2. Subscribe to the **Collections** product — copy the **Subscription Key** to `.env`
3. Provision an API User and API Key using the Sandbox provisioning endpoint:

```bash
# Step 1 — Create an API User (pick any UUID for X-Reference-Id)
API_USER_UUID=$(node -e "console.log(require('crypto').randomUUID())")

curl -X POST https://sandbox.momodeveloper.mtn.com/v1_0/apiuser \
  -H "X-Reference-Id: $API_USER_UUID" \
  -H "Ocp-Apim-Subscription-Key: YOUR_SUBSCRIPTION_KEY" \
  -H "Content-Type: application/json" \
  -d '{"providerCallbackHost": "localhost"}'
# → 201 Created

# Step 2 — Get the API Key for that user
curl -X POST https://sandbox.momodeveloper.mtn.com/v1_0/apiuser/$API_USER_UUID/apikey \
  -H "Ocp-Apim-Subscription-Key: YOUR_SUBSCRIPTION_KEY"
# → {"apiKey": "YOUR_API_KEY"}
```

4. Set `MTN_MOMO_API_USER=$API_USER_UUID`, `MTN_MOMO_API_KEY=YOUR_API_KEY` in `.env`
5. Use sandbox test phone numbers from the MTN developer portal (e.g. `0780000000` for a successful payment)

### Production

- Change `MTN_MOMO_BASE_URL` to the MTN production endpoint for Rwanda
- Change `MTN_MOMO_TARGET_ENV` to `mtnrwanda` (or as specified by MTN)
- Your production API User and Key are issued by MTN directly

---

## API Reference

### `GET /api/health`
Returns server status.

```json
{ "status": "ok", "timestamp": "2026-03-29T..." }
```

---

### `POST /api/contact`
Saves a contact form submission and sends email notifications.

**Request body:**
```json
{
  "firstName": "Jane",
  "lastName": "Doe",
  "email": "jane@example.com",
  "reason": "mentor",
  "message": "I would like to volunteer as a mentor."
}
```

`reason` values: `mentor` | `donate` | `support` | `nobel` | `speaker` | `media` | `other`

**Response `201`:**
```json
{ "success": true, "message": "Message received. We will respond within 48 hours." }
```

---

### `POST /api/volunteer`
Saves a volunteer application and sends email notifications.

**Request body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "role": "Youth Mentor",
  "availability": "2–3 hrs/week",
  "motivation": "I want to give back to the community."
}
```

`name`, `email`, `role`, `availability` are required. `motivation` is optional.

**Response `201`:**
```json
{ "success": true, "message": "Application received. We will be in touch within 5–7 business days." }
```

---

### `POST /api/newsletter`
Subscribes an email to the newsletter.

**Request body:**
```json
{ "email": "jane@example.com", "name": "Jane" }
```

`email` is required. `name` is optional.

**Response `200`:**
```json
{ "success": true, "alreadySubscribed": false }
```

---

### `POST /api/donate`
Initiates an MTN Mobile Money payment request.

**Request body:**
```json
{
  "amount": 5000,
  "phone": "0780000000",
  "donorName": "Jane Doe",
  "donorEmail": "jane@example.com"
}
```

`amount` (RWF) and `phone` are required. `donorName` and `donorEmail` are optional.

**Response `202`:**
```json
{
  "success": true,
  "referenceId": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
  "message": "A payment prompt has been sent to 0780000000. Please approve it on your phone."
}
```

---

### `GET /api/donate/status/:referenceId`
Checks the status of a payment request.

**Response `200`:**
```json
{
  "referenceId": "xxxxxxxx-...",
  "status": "successful",
  "momoStatus": "SUCCESSFUL",
  "amount": "5000",
  "currency": "RWF"
}
```

`status` values: `pending` | `successful` | `failed`

---

## Rate Limits

| Endpoint | Limit |
|---|---|
| `/api/contact`, `/api/volunteer` | 10 requests / 15 min per IP |
| `/api/newsletter` | 5 requests / hour per IP |
| `/api/donate` | 5 requests / 15 min per IP |

---

## Connecting the Frontend

Update the frontend forms to POST to `http://localhost:3001/api/...` (development) or your deployed backend URL (production). The Contact form in `src/components/Contact.jsx` currently submits to Formspree — replace the `fetch` URL and body mapping to match the API above.
