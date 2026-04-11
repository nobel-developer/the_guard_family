/**
 * SMS utility — sends a text message via Twilio if credentials are configured.
 * If TWILIO_ACCOUNT_SID / TWILIO_AUTH_TOKEN / TWILIO_PHONE_NUMBER are not set,
 * the call is a no-op and logs a notice to the console only.
 */

const sendSMS = async (phone, message) => {
  const accountSid = process.env.TWILIO_ACCOUNT_SID
  const authToken  = process.env.TWILIO_AUTH_TOKEN
  const fromNumber = process.env.TWILIO_PHONE_NUMBER

  if (!accountSid || !authToken || !fromNumber) {
    console.log(`[SMS not configured] Would send to ${phone}: ${message}`)
    return { success: false, reason: 'not_configured' }
  }

  try {
    const twilio = require('twilio')(accountSid, authToken)
    await twilio.messages.create({
      body: message,
      from: fromNumber,
      to: phone,
    })
    return { success: true }
  } catch (err) {
    console.error('[SMS] Send error:', err.message)
    return { success: false, reason: err.message }
  }
}

module.exports = { sendSMS }
