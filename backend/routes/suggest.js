const express = require('express')
const router = express.Router()
const supabase = require('../config/supabase')
const resend = require('../config/resend')
const { contactLimiter } = require('../middleware/rateLimiter')
const { requireFields, validateEmail, sanitise } = require('../middleware/validate')

const FROM = process.env.RESEND_FROM_EMAIL
const FOUNDATION_EMAIL = process.env.FOUNDATION_EMAIL || 'theguardfamilyf@gmail.com'

router.post('/', contactLimiter, async (req, res, next) => {
  try {
    const { name, email, subject, message, category } = req.body

    // ── Validation ──────────────────────────────────────────────────────────
    const missing = requireFields(req.body, ['name', 'email', 'message'])
    if (missing) return res.status(400).json({ error: missing })

    const emailErr = validateEmail(email)
    if (emailErr) return res.status(400).json({ error: emailErr })

    const cleanName     = sanitise(name, 150)
    const cleanSubject  = sanitise(subject || '', 300)
    const cleanMessage  = sanitise(message, 2000)
    const cleanCategory = sanitise(category || 'Suggestion', 100)
    const cleanEmail    = String(email).trim().toLowerCase()

    if (cleanMessage.length < 5) {
      return res.status(400).json({ error: 'Message is too short' })
    }

    // ── Save to Supabase ────────────────────────────────────────────────────
    const { error: dbError } = await supabase
      .from('suggestions')
      .insert({
        name:     cleanName,
        email:    cleanEmail,
        subject:  cleanSubject || null,
        message:  cleanMessage,
        category: cleanCategory,
      })

    if (dbError) {
      // Table may not exist yet — log but don't block the email notification
      console.error('[suggest] Supabase insert error:', dbError.message, dbError.code)
    }

    // ── Email: notify foundation ────────────────────────────────────────────
    if (FROM) {
      await resend.emails.send({
        from: FROM,
        to: FOUNDATION_EMAIL,
        subject: `New Suggestion — ${cleanCategory}${cleanSubject ? ': ' + cleanSubject : ''}`,
        html: `
          <h2 style="color:#1A3C2E;">New suggestion submitted</h2>
          <p><strong>From:</strong> ${cleanName} &lt;${cleanEmail}&gt;</p>
          <p><strong>Category:</strong> ${cleanCategory}</p>
          ${cleanSubject ? `<p><strong>Subject:</strong> ${cleanSubject}</p>` : ''}
          <hr/>
          <p style="white-space:pre-wrap;">${cleanMessage.replace(/\n/g, '<br>')}</p>
        `,
      }).catch((err) => console.error('[suggest] Resend notify error:', err.message))

      // Confirmation to submitter
      await resend.emails.send({
        from: FROM,
        to: cleanEmail,
        subject: 'We received your suggestion — The Guard Family Foundation',
        html: `
          <p>Dear ${cleanName},</p>
          <p>Thank you for sharing your feedback with The Guard Family Foundation. We have received your suggestion and our team will review it shortly.</p>
          <p>We appreciate every voice that helps us serve our community better.</p>
          <p>— The Guard Family Foundation<br><em>Protecting Futures · Building Generations</em></p>
        `,
      }).catch((err) => console.error('[suggest] Resend confirm error:', err.message))
    } else {
      console.warn('[suggest] RESEND_FROM_EMAIL not set — email notifications skipped')
    }

    return res.status(201).json({
      success: true,
      message: 'Suggestion received. Thank you for your feedback!',
    })
  } catch (err) {
    next(err)
  }
})

module.exports = router
