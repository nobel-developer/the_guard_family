const express = require('express')
const router = express.Router()
const supabase = require('../config/supabase')
const resend = require('../config/resend')
const { contactLimiter } = require('../middleware/rateLimiter')
const { requireFields, validateEmail, sanitise } = require('../middleware/validate')

const FROM = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev'
const FOUNDATION_EMAIL = process.env.FOUNDATION_EMAIL || 'theguardfamilyf@gmail.com'

router.post('/', contactLimiter, async (req, res, next) => {
  try {
    const { name, email, role, availability, motivation } = req.body

    // ── Validation ────────────────────────────────────────────────────────
    const missing = requireFields(req.body, ['name', 'email', 'role', 'availability'])
    if (missing) return res.status(400).json({ error: missing })

    const emailErr = validateEmail(email)
    if (emailErr) return res.status(400).json({ error: emailErr })

    // ── Save to Supabase ──────────────────────────────────────────────────
    const { error: dbError } = await supabase
      .from('volunteer_applications')
      .insert({
        name: sanitise(name, 150),
        email: String(email).trim().toLowerCase(),
        role: sanitise(role, 150),
        availability: sanitise(availability, 200),
        motivation: motivation ? sanitise(motivation, 1000) : null,
      })

    if (dbError) {
      console.error('[volunteer] Supabase insert error:', dbError)
      return next(dbError)
    }

    const cleanName = sanitise(name, 150)

    // ── Email: confirm to applicant ───────────────────────────────────────
    await resend.emails.send({
      from: FROM,
      to: String(email).trim(),
      subject: 'Volunteer Application Received — The Guard Family Foundation',
      html: `
        <p>Dear ${cleanName},</p>
        <p>Thank you for applying to volunteer with The Guard Family Foundation! We have received your application for the <strong>${sanitise(role, 150)}</strong> role.</p>
        <p>Our team will review your application and be in touch within 5–7 business days to discuss next steps.</p>
        <p>In the meantime, feel free to explore our programmes and projects at our website.</p>
        <p>Thank you for wanting to be part of the family.</p>
        <p>— The Guard Family Foundation<br><em>Protecting Futures · Building Generations</em></p>
      `,
    }).catch((err) => console.error('[volunteer] Resend confirm error:', err))

    // ── Email: notify foundation ──────────────────────────────────────────
    await resend.emails.send({
      from: FROM,
      to: FOUNDATION_EMAIL,
      subject: `New Volunteer Application — ${sanitise(role, 150)}`,
      html: `
        <h2>New volunteer application</h2>
        <p><strong>Name:</strong> ${cleanName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Role applied for:</strong> ${sanitise(role, 150)}</p>
        <p><strong>Availability:</strong> ${sanitise(availability, 200)}</p>
        ${motivation ? `<p><strong>Motivation:</strong><br>${sanitise(motivation, 1000).replace(/\n/g, '<br>')}</p>` : ''}
      `,
    }).catch((err) => console.error('[volunteer] Resend notify error:', err))

    return res.status(201).json({
      success: true,
      message: 'Application received. We will be in touch within 5–7 business days.',
    })
  } catch (err) {
    next(err)
  }
})

module.exports = router
