/**
 * create-momo-user.js
 * ─────────────────────────────────────────────────────────────────────────────
 * One-time script to provision a fresh MTN MoMo Sandbox API User + API Key.
 *
 * Usage:
 *   node create-momo-user.js
 *
 * After it runs, copy the printed values into backend/.env:
 *   MTN_MOMO_API_USER=<printed UUID>
 *   MTN_MOMO_API_KEY=<printed API Key>
 * ─────────────────────────────────────────────────────────────────────────────
 */

require('dotenv').config()
const axios = require('axios')
const { v4: uuidv4 } = require('uuid')

const BASE_URL        = process.env.MTN_MOMO_BASE_URL        || 'https://sandbox.momodeveloper.mtn.com'
const SUBSCRIPTION_KEY = process.env.MTN_MOMO_SUBSCRIPTION_KEY

if (!SUBSCRIPTION_KEY) {
  console.error('ERROR: MTN_MOMO_SUBSCRIPTION_KEY is not set in backend/.env')
  process.exit(1)
}

async function main() {
  const apiUserId = uuidv4()

  console.log('\n──────────────────────────────────────────────────────')
  console.log('  MTN MoMo Sandbox — Provisioning API User')
  console.log('──────────────────────────────────────────────────────')
  console.log('Base URL         :', BASE_URL)
  console.log('Subscription Key :', SUBSCRIPTION_KEY)
  console.log('New API User UUID:', apiUserId)
  console.log('──────────────────────────────────────────────────────\n')

  // ── Step 1: Create API User ────────────────────────────────────────────────
  console.log('Step 1 — Creating API User...')
  try {
    await axios.post(
      `${BASE_URL}/v1_0/apiuser`,
      { providerCallbackHost: 'localhost' },
      {
        headers: {
          'X-Reference-Id':            apiUserId,
          'Ocp-Apim-Subscription-Key': SUBSCRIPTION_KEY,
          'Content-Type':              'application/json',
        },
      }
    )
    console.log('         API User created (HTTP 201)\n')
  } catch (err) {
    const status = err.response?.status
    const body   = JSON.stringify(err.response?.data || err.message)
    console.error(`ERROR creating API User — HTTP ${status}: ${body}`)
    process.exit(1)
  }

  // ── Step 2: Generate API Key ───────────────────────────────────────────────
  console.log('Step 2 — Generating API Key...')
  let apiKey
  try {
    const res = await axios.post(
      `${BASE_URL}/v1_0/apiuser/${apiUserId}/apikey`,
      {},
      {
        headers: {
          'Ocp-Apim-Subscription-Key': SUBSCRIPTION_KEY,
          'Content-Type':              'application/json',
        },
      }
    )
    apiKey = res.data?.apiKey
    if (!apiKey) throw new Error('No apiKey in response: ' + JSON.stringify(res.data))
    console.log('         API Key generated (HTTP 201)\n')
  } catch (err) {
    const status = err.response?.status
    const body   = JSON.stringify(err.response?.data || err.message)
    console.error(`ERROR generating API Key — HTTP ${status}: ${body}`)
    process.exit(1)
  }

  // ── Results ────────────────────────────────────────────────────────────────
  console.log('══════════════════════════════════════════════════════')
  console.log('  SUCCESS — Copy these into backend/.env')
  console.log('══════════════════════════════════════════════════════')
  console.log(`MTN_MOMO_API_USER=${apiUserId}`)
  console.log(`MTN_MOMO_API_KEY=${apiKey}`)
  console.log('══════════════════════════════════════════════════════\n')
}

main()
