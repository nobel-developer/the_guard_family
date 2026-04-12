const express = require('express')
const router = express.Router()
const supabase = require('../config/supabase')
const resend = require('../config/resend')
const { contactLimiter } = require('../middleware/rateLimiter')
const { requireFields, validateEmail, sanitise } = require('../middleware/validate')

const FROM = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev'
const FOUNDATION_EMAIL = process.env.FOUNDATION_EMAIL || 'theguardfamilyf@gmail.com'

const REASON_LABELS = {
  mentor: 'Become a Mentor',
  donate: 'Donation / Partnership',
  support: 'Youth Seeking Support',
  nobel: 'Nobel Tech Cafe',
  speaker: 'Book a Speaker',
  media: 'Media / Press',
  other: 'General Question',
}

router.post('/', contactLimiter, async (req, res, next) => {
  try {
    const { firstName, lastName, email, reason, message } = req.body

    // ── Validation ────────────────────────────────────────────────────────
    const missing = requireFields(req.body, ['firstName', 'lastName', 'email', 'message'])
    if (missing) return res.status(400).json({ error: missing })

    const emailErr = validateEmail(email)
    if (emailErr) return res.status(400).json({ error: emailErr })

    const cleanMessage = sanitise(message, 2000)
    if (cleanMessage.length < 5) {
      return res.status(400).json({ error: 'Message is too short' })
    }

    // ── Save to Supabase ──────────────────────────────────────────────────
    const { error: dbError } = await supabase
      .from('contact_submissions')
      .insert({
        first_name: sanitise(firstName, 100),
        last_name: sanitise(lastName, 100),
        email: String(email).trim().toLowerCase(),
        reason: sanitise(reason, 50) || null,
        message: cleanMessage,
      })

    if (dbError) {
      console.error('[contact] Supabase insert error:', dbError)
      return next(dbError)
    }

    const reasonLabel = REASON_LABELS[reason] || reason || 'General'
    const submitterName = `${sanitise(firstName, 100)} ${sanitise(lastName, 100)}`

    // ── Email: notify foundation ──────────────────────────────────────────
    await resend.emails.send({
      from: FROM,
      to: FOUNDATION_EMAIL,
      subject: `New Contact Form — ${reasonLabel}`,
      html: `
        <h2>New contact form submission</h2>
        <p><strong>From:</strong> ${submitterName} &lt;${email}&gt;</p>
        <p><strong>Reason:</strong> ${reasonLabel}</p>
        <hr />
        <p>${cleanMessage.replace(/\n/g, '<br>')}</p>
      `,
    }).catch((err) => console.error('[contact] Resend notify error:', err))

    // ── Email: confirm to submitter ───────────────────────────────────────
    await resend.emails.send({
      from: FROM,
      to: String(email).trim(),
      subject: 'We received your message — The Guard Family Foundation',
      html: `
        <p>Dear ${sanitise(firstName, 100)},</p>
        <p>Thank you for reaching out to The Guard Family Foundation. We have received your message and will respond within 48 hours.</p>
        <p>If your matter is urgent, you can also reach us directly:</p>
        <ul>
          <li>WhatsApp: <a href="https://wa.me/250792048080">+250 792 048 080</a></li>
          <li>Email: <a href="mailto:theguardfamilyf@gmail.com">theguardfamilyf@gmail.com</a></li>
        </ul>
        <p>— The Guard Family Foundation<br><em>Protecting Futures · Building Generations</em></p>
      `,
    }).catch((err) => console.error('[contact] Resend confirm error:', err))

    return res.status(201).json({
      success: true,
      message: 'Message received. We will respond within 48 hours.',
    })
  } catch (err) {
    next(err)
  }
})

module.exports = router
