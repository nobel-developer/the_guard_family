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

// ── Railway env var names ────────────────────────────────────────────────────
// These must match exactly what is set in the Railway dashboard.
const MOMO_SUBSCRIPTION_KEY = process.env.MOMO_SUBSCRIPTION_KEY
const MOMO_API_USER         = process.env.MOMO_API_USER
const MOMO_API_KEY          = process.env.MOMO_API_KEY
const MOMO_ENVIRONMENT      = process.env.MOMO_ENVIRONMENT || 'sandbox'

// Base URL is derived from MOMO_ENVIRONMENT unless overridden by MOMO_BASE_URL
const MOMO_BASE_URL =
  process.env.MOMO_BASE_URL ||
  (MOMO_ENVIRONMENT === 'production'
    ? 'https://proxy.momoapi.mtn.com'
    : 'https://sandbox.momodeveloper.mtn.com')

// Sandbox requires EUR; production uses RWF. MOMO_CURRENCY env var overrides both.
const MOMO_CURRENCY = process.env.MOMO_CURRENCY || (MOMO_ENVIRONMENT === 'production' ? 'RWF' : 'EUR')

// ── Startup diagnostics ──────────────────────────────────────────────────────
function maskSecret(val) {
  if (!val) return 'NOT SET'
  if (val.length <= 8) return '****'
  return `${val.slice(0, 4)}****${val.slice(-4)}`
}

console.log('[donate] MoMo env vars on startup:')
console.log(`  MOMO_API_USER        = ${maskSecret(MOMO_API_USER)}`)
console.log(`  MOMO_API_KEY         = ${maskSecret(MOMO_API_KEY)}`)
console.log(`  MOMO_SUBSCRIPTION_KEY= ${maskSecret(MOMO_SUBSCRIPTION_KEY)}`)
console.log(`  MOMO_ENVIRONMENT     = ${MOMO_ENVIRONMENT}`)
console.log(`  MOMO_BASE_URL        = ${MOMO_BASE_URL}`)
console.log(`  MOMO_CURRENCY        = ${MOMO_CURRENCY}`)

;['MOMO_SUBSCRIPTION_KEY', 'MOMO_API_USER', 'MOMO_API_KEY'].forEach((key) => {
  if (!process.env[key]) console.warn(`[donate] WARNING: env var ${key} is not set`)
})

// ── MoMo helper: get Collections Bearer token ────────────────────────────────

async function getMoMoToken() {
  const tokenUrl = `${MOMO_BASE_URL}/collection/token/`
  const credentials = Buffer.from(`${MOMO_API_USER}:${MOMO_API_KEY}`).toString('base64')

  console.log('[MoMo] Requesting token from:', tokenUrl)
  console.log('[MoMo] Env vars at call time:')
  console.log(`  MOMO_API_USER        = ${maskSecret(MOMO_API_USER)}`)
  console.log(`  MOMO_API_KEY         = ${maskSecret(MOMO_API_KEY)}`)
  console.log(`  MOMO_SUBSCRIPTION_KEY= ${maskSecret(MOMO_SUBSCRIPTION_KEY)}`)
  console.log(`  MOMO_ENVIRONMENT     = ${MOMO_ENVIRONMENT}`)

  const res = await fetch(tokenUrl, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${credentials}`,
      'Ocp-Apim-Subscription-Key': MOMO_SUBSCRIPTION_KEY,
    },
  })

  console.log('[MoMo] Token response status:', res.status, res.statusText)

  if (!res.ok) {
    const body = await res.text()
    console.error('[MoMo] Token request FAILED')
    console.error('[MoMo] Status:', res.status, res.statusText)
    console.error('[MoMo] Response headers:', Object.fromEntries(res.headers.entries()))
    console.error('[MoMo] Response body:', body)
    throw new Error(`MoMo token request failed (${res.status}): ${body}`)
  }

  const data = await res.json()
  console.log('[MoMo] Token obtained — token_type:', data.token_type, '| expires_in:', data.expires_in)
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

    // ── Phone → MSISDN ─────────────────────────────────────────────────
    // MoMo requires 12-digit format: 2507XXXXXXXX (no + sign, no spaces).
    //   07XXXXXXXX   →  2507XXXXXXXX  (prepend 250, drop leading 0)
    //   +2507XXXXXXXX → 2507XXXXXXXX  (strip +)
    //   2507XXXXXXXX  → 2507XXXXXXXX  (already correct)
    let msisdn = normalisePhone(phone) // handles all three cases via validate middleware
    msisdn = msisdn.replace(/\s+/g, '') // strip any stray whitespace
    if (msisdn.startsWith('+')) msisdn = msisdn.slice(1) // belt-and-suspenders: drop leading +

    console.log(`[donate] Phone normalisation: raw="${phone}" → msisdn="${msisdn}"`)

    if (!/^2507\d{8}$/.test(msisdn)) {
      console.error(`[donate] MSISDN failed format check: "${msisdn}" — expected 2507XXXXXXXX (12 digits)`)
      return res.status(400).json({ error: 'Phone number could not be converted to a valid MSISDN. Use format: 07XXXXXXXX or +2507XXXXXXXX' })
    }

    const referenceId = uuidv4()
    const externalId = uuidv4()

    // ── Get MoMo token ──────────────────────────────────────────────────
    let token
    try {
      token = await getMoMoToken()
    } catch (err) {
      console.error('[donate] MoMo token error:', err.message)
      return res.status(502).json({ error: 'Payment service unavailable. Please try again or contact us directly.' })
    }

    // ── Initiate payment request ────────────────────────────────────────
    const payUrl = `${MOMO_BASE_URL}/collection/v1_0/requesttopay`
    const requestBody = {
      amount: String(Math.round(parsedAmount)),
      currency: MOMO_CURRENCY,
      externalId,
      payer: {
        partyIdType: 'MSISDN',
        partyId: msisdn,
      },
      payerMessage: 'Donation to The Guard Family Foundation',
      payeeNote: 'Guard Foundation Donation',
    }

    console.log('[MoMo] Initiating requesttopay to:', payUrl)
    console.log('[MoMo] Request headers (masked):', {
      Authorization: `Bearer ${token ? token.slice(0, 10) + '...[redacted]' : 'MISSING'}`,
      'X-Reference-Id': referenceId,
      'X-Target-Environment': MOMO_ENVIRONMENT,
      'Ocp-Apim-Subscription-Key': maskSecret(MOMO_SUBSCRIPTION_KEY),
      'Content-Type': 'application/json',
    })
    console.log('[MoMo] Request body:', JSON.stringify(requestBody, null, 2))

    const momoRes = await fetch(payUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'X-Reference-Id': referenceId,
        'X-Target-Environment': MOMO_ENVIRONMENT,
        'Ocp-Apim-Subscription-Key': MOMO_SUBSCRIPTION_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    })

    console.log('[MoMo] requesttopay response status:', momoRes.status, momoRes.statusText)

    // MoMo returns 202 Accepted on success (async — payment prompt is sent to phone)
    if (momoRes.status !== 202) {
      let errorBody
      try {
        errorBody = await momoRes.json()
      } catch {
        errorBody = await momoRes.text()
      }
      console.error('[MoMo] requesttopay FAILED')
      console.error('[MoMo] Status:', momoRes.status, momoRes.statusText)
      console.error('[MoMo] Response headers:', Object.fromEntries(momoRes.headers.entries()))
      console.error('[MoMo] Response body:', JSON.stringify(errorBody, null, 2))
      return res.status(502).json({
        error: 'Payment request failed. Please check the phone number and try again.',
      })
    }

    // ── Save pending transaction to Supabase ────────────────────────────
    const { error: dbError } = await supabase.from('donations').insert({
      reference_id: referenceId,
      amount: parsedAmount,
      currency: MOMO_CURRENCY,
      phone: msisdn,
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
    const statusUrl = `${MOMO_BASE_URL}/collection/v1_0/requesttopay/${referenceId}`
    console.log('[MoMo/status] Checking transaction status at:', statusUrl)

    const momoRes = await fetch(statusUrl, {
      headers: {
        Authorization: `Bearer ${token}`,
        'X-Target-Environment': MOMO_ENVIRONMENT,
        'Ocp-Apim-Subscription-Key': MOMO_SUBSCRIPTION_KEY,
      },
    })

    console.log('[MoMo/status] Response status:', momoRes.status, momoRes.statusText)

    if (!momoRes.ok) {
      let errorBody
      try {
        errorBody = await momoRes.json()
      } catch {
        errorBody = await momoRes.text()
      }
      console.error('[MoMo/status] Status check FAILED')
      console.error('[MoMo/status] Status:', momoRes.status, momoRes.statusText)
      console.error('[MoMo/status] Response headers:', Object.fromEntries(momoRes.headers.entries()))
      console.error('[MoMo/status] Response body:', JSON.stringify(errorBody, null, 2))
      return res.status(502).json({ error: 'Could not retrieve payment status' })
    }

    const momoData = await momoRes.json()

    // MTN statuses: PENDING | SUCCESSFUL | FAILED
    const momoStatus = momoData.status
    const appStatus =
      momoStatus === 'SUCCESSFUL' ? 'successful'
      : momoStatus === 'FAILED'     ? 'failed'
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
