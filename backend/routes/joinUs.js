/**
 * POST /api/join
 *
 * Accepts Join Us form submissions. Saves to the `join_requests` Supabase
 * table and sends a confirmation email to the submitter plus a notification
 * email to the Foundation.
 *
 * Required Supabase table — run once in your Supabase SQL Editor:
 *
 *   CREATE TABLE IF NOT EXISTS join_requests (
 *     id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 *     name       text        NOT NULL,
 *     email      text        NOT NULL,
 *     phone      text        NOT NULL,
 *     role       text        NOT NULL,
 *     message    text,
 *     created_at timestamptz NOT NULL DEFAULT now()
 *   );
 *   ALTER TABLE join_requests ENABLE ROW LEVEL SECURITY;
 *   CREATE POLICY "allow_insert_join" ON join_requests FOR INSERT TO anon WITH CHECK (true);
 *   CREATE POLICY "service_select_join" ON join_requests FOR SELECT TO service_role USING (true);
 */

const express = require('express')
const router = express.Router()
const supabase = require('../config/supabase')
const resend = require('../config/resend')
const { joinLimiter } = require('../middleware/rateLimiter')
const {
  requireFields,
  validateEmail,
  validateRwandanPhone,
  normalisePhone,
  sanitise,
} = require('../middleware/validate')

const FROM = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev'
const FOUNDATION_EMAIL = process.env.FOUNDATION_EMAIL || 'theguardfamilyf@gmail.com'

const VALID_ROLES = ['Volunteer', 'Donor', 'Partner', 'Board Member']

router.post('/', joinLimiter, async (req, res, next) => {
  try {
    const { name, email, phone, role, message } = req.body

    // ── Validation ────────────────────────────────────────────────────────
    const missing = requireFields(req.body, ['name', 'email', 'phone', 'role'])
    if (missing) return res.status(400).json({ error: missing })

    const emailErr = validateEmail(email)
    if (emailErr) return res.status(400).json({ error: emailErr })

    const phoneErr = validateRwandanPhone(phone)
    if (phoneErr) return res.status(400).json({ error: phoneErr })

    if (!VALID_ROLES.includes(role)) {
      return res.status(400).json({ error: 'Invalid role selection' })
    }

    const cleanName    = sanitise(name, 150)
    const cleanPhone   = normalisePhone(phone)
    const cleanRole    = sanitise(role, 100)
    const cleanMessage = message ? sanitise(message, 2000) : null

    // ── Save to Supabase ──────────────────────────────────────────────────
    const { error: dbError } = await supabase
      .from('join_requests')
      .insert({
        name:    cleanName,
        email:   String(email).trim().toLowerCase(),
        phone:   cleanPhone,
        role:    cleanRole,
        message: cleanMessage,
      })

    if (dbError) {
      console.error('[join] Supabase insert error:', dbError)
      return next(dbError)
    }

    // ── Email: confirmation to submitter ──────────────────────────────────
    await resend.emails.send({
      from: FROM,
      to: String(email).trim(),
      subject: 'You\'re joining the family — The Guard Family Foundation',
      html: `
        <p>Dear ${cleanName},</p>
        <p>Thank you for reaching out to The Guard Family Foundation. We have received your interest as a <strong>${cleanRole}</strong> and are excited to connect with you.</p>
        <p>Our team will review your submission and get back to you within 5–7 business days.</p>
        <p>In the meantime, you can learn more about our work at our website or reach us directly:</p>
        <ul>
          <li>WhatsApp: <a href="https://wa.me/250792048080">+250 792 048 080</a></li>
          <li>Email: <a href="mailto:theguardfamilyf@gmail.com">theguardfamilyf@gmail.com</a></li>
        </ul>
        <p>— The Guard Family Foundation<br><em>Protecting Futures · Building Generations</em></p>
      `,
    }).catch((err) => console.error('[join] Resend confirm error:', err))

    // ── Email: notification to Foundation ─────────────────────────────────
    await resend.emails.send({
      from: FROM,
      to: FOUNDATION_EMAIL,
      subject: `New Join Us submission — ${cleanRole}`,
      html: `
        <h2>New Join Us submission</h2>
        <p><strong>Name:</strong> ${cleanName}</p>
        <p><strong>Email:</strong> ${String(email).trim()}</p>
        <p><strong>Phone:</strong> ${cleanPhone}</p>
        <p><strong>Role interest:</strong> ${cleanRole}</p>
        ${cleanMessage ? `<hr /><p><strong>Message:</strong><br>${cleanMessage.replace(/\n/g, '<br>')}</p>` : ''}
      `,
    }).catch((err) => console.error('[join] Resend notify error:', err))

    return res.status(201).json({
      success: true,
      message: 'Thank you for joining the family. We will be in touch within 5–7 business days.',
    })
  } catch (err) {
    next(err)
  }
})

module.exports = router
