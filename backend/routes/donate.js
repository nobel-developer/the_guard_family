const express = require('express')
const router = express.Router()
const { v4: uuidv4 } = require('uuid')
const supabase = require('../config/supabase')
const { donateLimiter } = require('../middleware/rateLimiter')
const {
  requireFields,
  validateEmail,
  validateRwandanPhone,
  normalisePhone,
  sanitise,
} = require('../middleware/validate')

const {
  MTN_MOMO_BASE_URL,
  MTN_MOMO_SUBSCRIPTION_KEY,
  MTN_MOMO_API_USER,
  MTN_MOMO_API_KEY,
  MTN_MOMO_TARGET_ENV,
  MTN_MOMO_CURRENCY,
} = process.env

// Warn on startup if critical MoMo env vars are missing
;['MTN_MOMO_BASE_URL', 'MTN_MOMO_SUBSCRIPTION_KEY', 'MTN_MOMO_API_USER', 'MTN_MOMO_API_KEY'].forEach((key) => {
  if (!process.env[key]) console.warn(`[donate] WARNING: env var ${key} is not set`)
})

// ── MoMo helper: get Collections Bearer token ────────────────────────────────

async function getMoMoToken() {
  const credentials = Buffer.from(`${MTN_MOMO_API_USER}:${MTN_MOMO_API_KEY}`).toString('base64')

  const res = await fetch(`${MTN_MOMO_BASE_URL}/collection/token/`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${credentials}`,
      'Ocp-Apim-Subscription-Key': MTN_MOMO_SUBSCRIPTION_KEY,
    },
  })

  if (!res.ok) {
    const body = await res.text()
    throw new Error(`MoMo token request failed (${res.status}): ${body}`)
  }

  const data = await res.json()
  return data.access_token
}

// ── POST /api/donate ─────────────────────────────────────────────────────────

router.post('/', donateLimiter, async (req, res, next) => {
  try {
    const { amount, phone, donorName, donorEmail } = req.body

    // ── Validation ──────────────────────────────────────────────────────
    const missing = requireFields(req.body, ['amount', 'phone'])
    if (missing) return res.status(400).json({ error: missing })

    const parsedAmount = Number(amount)
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      return res.status(400).json({ error: 'Amount must be a positive number' })
    }

    const phoneErr = validateRwandanPhone(phone)
    if (phoneErr) return res.status(400).json({ error: phoneErr })

    if (donorEmail) {
      const emailErr = validateEmail(donorEmail)
      if (emailErr) return res.status(400).json({ error: emailErr })
    }

    const internationalPhone = normalisePhone(phone)
    const referenceId = uuidv4()
    const externalId = uuidv4()
    const currency = MTN_MOMO_CURRENCY || 'RWF'

    // ── Get MoMo token ──────────────────────────────────────────────────
    let token
    try {
      token = await getMoMoToken()
    } catch (err) {
      console.error('[donate] MoMo token error:', err.message)
      return res.status(502).json({ error: 'Payment service unavailable. Please try again or contact us directly.' })
    }

    // ── Initiate payment request ────────────────────────────────────────
    const momoRes = await fetch(`${MTN_MOMO_BASE_URL}/collection/v1_0/requesttopay`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'X-Reference-Id': referenceId,
        'X-Target-Environment': MTN_MOMO_TARGET_ENV || 'sandbox',
        'Ocp-Apim-Subscription-Key': MTN_MOMO_SUBSCRIPTION_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: String(Math.round(parsedAmount)),
        currency,
        externalId,
        payer: {
          partyIdType: 'MSISDN',
          partyId: internationalPhone,
        },
        payerMessage: 'Donation to The Guard Family Foundation',
        payeeNote: 'Guard Foundation Donation',
      }),
    })

    // MoMo returns 202 Accepted on success (async — payment prompt is sent to phone)
    if (momoRes.status !== 202) {
      const body = await momoRes.text()
      console.error(`[donate] MoMo requesttopay failed (${momoRes.status}):`, body)
      return res.status(502).json({
        error: 'Payment request failed. Please check the phone number and try again.',
      })
    }

    // ── Save pending transaction to Supabase ────────────────────────────
    const { error: dbError } = await supabase.from('donations').insert({
      reference_id: referenceId,
      amount: parsedAmount,
      currency,
      phone: internationalPhone,
      donor_name: donorName ? sanitise(donorName, 150) : null,
      donor_email: donorEmail ? String(donorEmail).trim().toLowerCase() : null,
      status: 'pending',
    })

    if (dbError) {
      // Log but don't fail the response — payment was already initiated
      console.error('[donate] Supabase insert error:', dbError)
    }

    return res.status(202).json({
      success: true,
      referenceId,
      message: `A payment prompt has been sent to ${phone}. Please approve it on your phone.`,
    })
  } catch (err) {
    next(err)
  }
})

// ── GET /api/donate/status/:referenceId ──────────────────────────────────────

router.get('/status/:referenceId', async (req, res, next) => {
  try {
    const { referenceId } = req.params

    // Basic UUID format check
    if (!/^[0-9a-f-]{36}$/i.test(referenceId)) {
      return res.status(400).json({ error: 'Invalid reference ID' })
    }

    // ── Get MoMo token ──────────────────────────────────────────────────
    let token
    try {
      token = await getMoMoToken()
    } catch (err) {
      console.error('[donate/status] MoMo token error:', err.message)
      return res.status(502).json({ error: 'Payment service unavailable' })
    }

    // ── Query MoMo for transaction status ───────────────────────────────
    const momoRes = await fetch(
      `${MTN_MOMO_BASE_URL}/collection/v1_0/requesttopay/${referenceId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'X-Target-Environment': MTN_MOMO_TARGET_ENV || 'sandbox',
          'Ocp-Apim-Subscription-Key': MTN_MOMO_SUBSCRIPTION_KEY,
        },
      }
    )

    if (!momoRes.ok) {
      const body = await momoRes.text()
      console.error(`[donate/status] MoMo status check failed (${momoRes.status}):`, body)
      return res.status(502).json({ error: 'Could not retrieve payment status' })
    }

    const momoData = await momoRes.json()

    // MTN statuses: PENDING | SUCCESSFUL | FAILED
    const momoStatus = momoData.status
    const appStatus =
      momoStatus === 'SUCCESSFUL' ? 'successful'
      : momoStatus === 'FAILED' ? 'failed'
      : 'pending'

    // ── Update donation record in Supabase ───────────────────────────────
    await supabase
      .from('donations')
      .update({ status: appStatus, momo_status: momoStatus, updated_at: new Date().toISOString() })
      .eq('reference_id', referenceId)

    return res.json({
      referenceId,
      status: appStatus,
      momoStatus,
      amount: momoData.amount,
      currency: momoData.currency,
    })
  } catch (err) {
    next(err)
  }
})

module.exports = router
