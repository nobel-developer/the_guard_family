const express = require('express')
const router = express.Router()
const supabase = require('../config/supabase')
const { newsletterLimiter } = require('../middleware/rateLimiter')
const { requireFields, validateEmail, sanitise } = require('../middleware/validate')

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

    return res.status(200).json({ success: true, alreadySubscribed: false })
  } catch (err) {
    next(err)
  }
})

module.exports = router
