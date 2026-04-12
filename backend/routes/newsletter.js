const express = require('express')
const router = express.Router()
const supabase = require('../config/supabase')
const resend = require('../config/resend')
const { newsletterLimiter } = require('../middleware/rateLimiter')
const { requireFields, validateEmail, sanitise } = require('../middleware/validate')

const FROM = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev'
const FOUNDATION_EMAIL = process.env.FOUNDATION_EMAIL || 'theguardfamilyf@gmail.com'
const FRONTEND_URL = process.env.FRONTEND_URL || 'https://the-guard-family.vercel.app'

async function sendConfirmationEmail(email, name) {
  const displayName = name ? `, ${name}` : ''
  const unsubscribeUrl = `${FRONTEND_URL}/unsubscribe?email=${encodeURIComponent(email)}`
  try {
    await resend.emails.send({
      from: FROM,
      to: email,
      subject: 'Welcome to The Guard Family Foundation Newsletter',
      html: `
        <div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;padding:32px;background:#F7F4EF;border-radius:8px;">
          <h2 style="color:#1C3D2E;margin-bottom:8px;">You're subscribed${displayName}!</h2>
          <p style="color:#333;line-height:1.7;">
            Thank you for joining The Guard Family Foundation newsletter. We'll keep you updated on our work empowering refugee and displaced youth in Rwanda and beyond.
          </p>
          <p style="color:#333;line-height:1.7;">
            You'll receive updates on our programs, impact stories, and opportunities to get involved.
          </p>
          <hr style="border:none;border-top:1px solid #D9CEBC;margin:24px 0;" />
          <p style="font-size:12px;color:#888;text-align:center;">
            The Guard Family Foundation · Kigali, Rwanda<br/>
            <a href="mailto:${FOUNDATION_EMAIL}" style="color:#1C3D2E;">${FOUNDATION_EMAIL}</a>
          </p>
          <p style="font-size:11px;color:#aaa;text-align:center;margin-top:8px;">
            Don't want these emails? <a href="${unsubscribeUrl}" style="color:#888;">Unsubscribe</a>
          </p>
        </div>
      `,
    })
  } catch (err) {
    console.error('[newsletter] Confirmation email failed:', err.message)
  }
}

router.post('/', newsletterLimiter, async (req, res, next) => {
  try {
    const { email, name } = req.body

    // ── Validation ────────────────────────────────────────────────────────
    const missing = requireFields(req.body, ['email'])
    if (missing) return res.status(400).json({ error: missing })

    const emailErr = validateEmail(email)
    if (emailErr) return res.status(400).json({ error: emailErr })

    const cleanEmail = String(email).trim().toLowerCase()
    const cleanName = name ? sanitise(name, 150) : null

    // ── Check for existing subscriber ─────────────────────────────────────
    const { data: existing } = await supabase
      .from('newsletter_subscribers')
      .select('id, active')
      .eq('email', cleanEmail)
      .maybeSingle()

    if (existing) {
      if (existing.active) {
        // Already subscribed and active — treat as success (don't leak info)
        return res.status(200).json({ success: true, alreadySubscribed: true })
      }
      // Previously unsubscribed — reactivate
      const { error: updateErr } = await supabase
        .from('newsletter_subscribers')
        .update({ active: true, name: cleanName ?? undefined })
        .eq('id', existing.id)

      if (updateErr) {
        console.error('[newsletter] Supabase update error:', updateErr)
        return next(updateErr)
      }
      sendConfirmationEmail(cleanEmail, cleanName)
      return res.status(200).json({ success: true, alreadySubscribed: false })
    }

    // ── Insert new subscriber ─────────────────────────────────────────────
    const { error: insertErr } = await supabase
      .from('newsletter_subscribers')
      .insert({ email: cleanEmail, name: cleanName })

    if (insertErr) {
      // Race condition: another request inserted the same email just now
      if (insertErr.code === '23505') {
        return res.status(200).json({ success: true, alreadySubscribed: true })
      }
      console.error('[newsletter] Supabase insert error:', insertErr)
      return next(insertErr)
    }

    sendConfirmationEmail(cleanEmail, cleanName)
    return res.status(200).json({ success: true, alreadySubscribed: false })
  } catch (err) {
    next(err)
  }
})

// ── POST /api/newsletter/unsubscribe ─────────────────────────────────────────

router.post('/unsubscribe', async (req, res, next) => {
  try {
    const { email } = req.body
    if (!email) return res.status(400).json({ error: 'Email is required' })

    const emailErr = validateEmail(email)
    if (emailErr) return res.status(400).json({ error: emailErr })

    const cleanEmail = String(email).trim().toLowerCase()

    const { error } = await supabase
      .from('newsletter_subscribers')
      .update({ active: false })
      .eq('email', cleanEmail)

    if (error) {
      console.error('[newsletter/unsubscribe] Supabase error:', error)
      return next(error)
    }

    return res.json({ success: true, message: `${cleanEmail} has been unsubscribed from our newsletter.` })
  } catch (err) {
    next(err)
  }
})

module.exports = router
