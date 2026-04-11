/**
 * Auth routes — 2FA with personal-email registration
 *
 * POST /api/auth/send-otp       — verify credentials → send OTP (or request registration)
 * POST /api/auth/register-contact — first-time: save personal email/phone → send OTP
 * POST /api/auth/verify-otp     — verify 6-digit code
 *
 * OTPs live in-memory (Map) with 10-min expiry, 3-attempt lockout.
 */

const express  = require('express')
const router   = express.Router()
const resend   = require('../config/resend')
const supabase = require('../config/supabase')
const { sendSMS } = require('../utils/sms')

// ── Hardcoded admin credentials (never change these) ─────────────────────────

const ADMIN_CREDENTIALS = {
  'theguardadmin@gmail.com': { password: 'Theguardadmin2023@', role: 'admin' },
  'iguynobel@gmail.com':     { password: 'Superadmin2003%',    role: 'superadmin' },
}

// ── In-memory OTP store ───────────────────────────────────────────────────────
// key: login email  →  { code, expiresAt, attempts, lockedUntil }

const otpStore = new Map()

// Purge expired entries every 30 minutes
setInterval(() => {
  const now = Date.now()
  for (const [email, rec] of otpStore.entries()) {
    if (rec.expiresAt < now && (!rec.lockedUntil || rec.lockedUntil < now)) {
      otpStore.delete(email)
    }
  }
}, 30 * 60 * 1000)

// ── Helpers ────────────────────────────────────────────────────────────────────

function generateOTP() {
  return String(Math.floor(100000 + Math.random() * 900000))
}

function minsLeft(ms) {
  return Math.ceil((ms - Date.now()) / 60000)
}

function maskEmail(email) {
  const [local, domain] = email.split('@')
  if (!local || !domain) return '***'
  const masked =
    local.length > 2
      ? local[0] + '***' + local[local.length - 1]
      : '***'
  return `${masked}@${domain}`
}

// ── Send OTP email (+ optional SMS) via Resend + Twilio ───────────────────────

async function sendOtpEmail(loginEmail, targetEmail, phone, res) {
  const code      = generateOTP()
  const expiresAt = Date.now() + 10 * 60 * 1000   // 10 minutes

  otpStore.set(loginEmail, { code, expiresAt, attempts: 0, lockedUntil: null })

  if (process.env.NODE_ENV !== 'production') {
    console.log(`[DEV] OTP for ${loginEmail}: ${code}`)
  }

  const from = process.env.RESEND_FROM_EMAIL

  console.log('[OTP] ─────────────────────────────────────────')
  console.log('[OTP] Login email :', loginEmail)
  console.log('[OTP] Sending to  :', targetEmail)
  console.log('[OTP] From address:', from)
  console.log('[OTP] RESEND_API_KEY present:', !!process.env.RESEND_API_KEY)

  if (!from) {
    console.error('[OTP] ERROR: RESEND_FROM_EMAIL is not set in .env')
    return res.status(500).json({ error: 'Email sender not configured. Set RESEND_FROM_EMAIL in backend/.env' })
  }

  // Derive last-4 digits of phone for the frontend message (never expose full number)
  const phoneLast4 = phone ? String(phone).replace(/\D/g, '').slice(-4) : null

  try {
    const result = await resend.emails.send({
      from,
      to: targetEmail,
      subject: 'Guard Family Foundation \u2014 Your Login Code',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 32px;">
          <p style="color: #1A3C2E; font-weight: bold; font-size: 18px; margin-bottom: 8px;">
            Guard Family Foundation
          </p>
          <p style="color: #555; margin-bottom: 24px;">
            Use the verification code below to complete your login.
          </p>
          <div style="background: #F0EBE1; border-radius: 12px; padding: 24px; text-align: center; margin-bottom: 24px;">
            <span style="font-size: 40px; font-weight: bold; letter-spacing: 12px; color: #1A3C2E;">
              ${code}
            </span>
          </div>
          <p style="color: #555; font-size: 14px;">
            This code expires in <strong>10 minutes</strong>.
          </p>
          <p style="color: #999; font-size: 12px; margin-top: 16px;">
            If you did not request this, please ignore this email.
          </p>
        </div>
      `,
    })

    console.log('[OTP] Resend result:', JSON.stringify(result))

    // Also send via SMS if phone number is available
    if (phone) {
      await sendSMS(
        phone,
        `Your Guard Family Foundation login code is: ${code}. Valid for 10 minutes. Do not share this code.`
      )
    }

    // Resend SDK v2 returns { data: { id }, error: null } on success
    if (result.error) {
      console.error('[OTP] Resend returned error:', JSON.stringify(result.error))
      return res.status(500).json({
        error: `Email sending failed: ${result.error.message || JSON.stringify(result.error)}`,
      })
    }

    console.log('[OTP] Email sent successfully. Resend ID:', result.data?.id)
    const payload = { success: true, sentTo: maskEmail(targetEmail) }
    if (phoneLast4) payload.phoneLast4 = phoneLast4
    return res.json(payload)
  } catch (err) {
    console.error('[OTP] Exception while sending email:', err?.message || err)
    return res.status(500).json({ error: 'Failed to send verification email. Please try again.' })
  }
}

// ── POST /api/auth/send-otp ────────────────────────────────────────────────────
// Accepts: { email, password }
// 1. Validates hardcoded credentials
// 2. Checks admins table for personal_email
// 3a. If found  → sends OTP to personal_email
// 3b. If not    → returns { needsRegistration: true }

router.post('/send-otp', async (req, res) => {
  const { email, password } = req.body || {}

  // Validate credentials
  const cred = ADMIN_CREDENTIALS[email]
  if (!cred || cred.password !== password) {
    console.log('[OTP] Invalid credentials for:', email)
    return res.status(403).json({ error: 'Invalid email or password.' })
  }

  // Check lockout
  const existing = otpStore.get(email)
  if (existing?.lockedUntil && Date.now() < existing.lockedUntil) {
    return res.status(429).json({
      error: `Account locked. Try again in ${minsLeft(existing.lockedUntil)} minute(s).`,
    })
  }

  // Look up personal email in admins table
  console.log('[OTP] Looking up personal email for:', email)
  const { data: adminRecord, error: dbErr } = await supabase
    .from('admins')
    .select('personal_email, phone_number')
    .eq('login_email', email)
    .maybeSingle()

  if (dbErr) {
    console.error('[OTP] Supabase lookup error:', dbErr.message)
    // Treat as not registered — let them register
  }

  if (!adminRecord?.personal_email) {
    console.log('[OTP] No personal email found — requesting registration')
    return res.json({ success: true, needsRegistration: true })
  }

  // Send OTP to their registered personal email (+ SMS if phone_number saved)
  return sendOtpEmail(email, adminRecord.personal_email, adminRecord.phone_number || null, res)
})

// ── POST /api/auth/register-contact ───────────────────────────────────────────
// First-time only: save personal_email + phone_number, then send OTP
// Accepts: { email, password, personalEmail, phoneNumber }

router.post('/register-contact', async (req, res) => {
  const { email, password, personalEmail, phoneNumber } = req.body || {}

  // Validate credentials again (security: must prove who they are)
  const cred = ADMIN_CREDENTIALS[email]
  if (!cred || cred.password !== password) {
    return res.status(403).json({ error: 'Unauthorized.' })
  }

  if (!personalEmail || !personalEmail.trim()) {
    return res.status(400).json({ error: 'Personal email is required.' })
  }

  const cleanEmail = personalEmail.trim().toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ error: 'Invalid email address.' })
  }

  // Upsert into admins table
  const { error: dbErr } = await supabase
    .from('admins')
    .upsert(
      {
        login_email:    email,
        role:           cred.role,
        personal_email: cleanEmail,
        phone_number:   phoneNumber?.trim() || null,
        updated_at:     new Date().toISOString(),
      },
      { onConflict: 'login_email' }
    )

  if (dbErr) {
    console.error('[OTP] Failed to save admin contact:', dbErr.message)
    return res.status(500).json({ error: 'Failed to save contact details. Please try again.' })
  }

  console.log('[OTP] Registered personal email for:', email, '→', cleanEmail)
  return sendOtpEmail(email, cleanEmail, phoneNumber?.trim() || null, res)
})

// ── POST /api/auth/verify-otp ─────────────────────────────────────────────────
// Accepts: { email, code }

router.post('/verify-otp', (req, res) => {
  const { email, code } = req.body || {}

  if (!email || !code) {
    return res.status(400).json({ success: false, message: 'Email and code are required.' })
  }

  const record = otpStore.get(email)

  if (!record) {
    return res.status(400).json({
      success: false,
      message: 'No verification code found. Please request a new one.',
    })
  }

  if (record.lockedUntil && Date.now() < record.lockedUntil) {
    return res.status(429).json({
      success: false,
      message: `Too many incorrect attempts. Try again in ${minsLeft(record.lockedUntil)} minute(s).`,
    })
  }

  if (Date.now() > record.expiresAt) {
    otpStore.delete(email)
    return res.status(400).json({
      success: false,
      message: 'Code has expired. Please request a new one.',
    })
  }

  if (String(code).trim() !== record.code) {
    record.attempts += 1
    const remaining = 3 - record.attempts

    if (record.attempts >= 3) {
      record.lockedUntil = Date.now() + 15 * 60 * 1000
      otpStore.set(email, record)
      return res.status(429).json({
        success: false,
        message: 'Too many incorrect attempts. Account locked for 15 minutes.',
      })
    }

    otpStore.set(email, record)
    return res.status(400).json({
      success: false,
      message: `Invalid code. ${remaining} attempt${remaining !== 1 ? 's' : ''} remaining.`,
    })
  }

  // ✓ Correct code — clear record
  otpStore.delete(email)
  console.log('[OTP] Verified successfully for:', email)
  return res.json({ success: true })
})

module.exports = router
