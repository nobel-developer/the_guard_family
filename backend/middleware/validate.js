/**
 * Lightweight validation helpers.
 * Each function returns an error string or null.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// Rwandan numbers: 07XXXXXXXX or +250 7XXXXXXXX or 250 7XXXXXXXX
const RWANDA_PHONE_RE = /^(\+?250|0)[7][0-9]{8}$/

/**
 * Validate that required string fields are present and non-empty.
 * @param {object} body - Request body
 * @param {string[]} fields - Field names that must be present
 * @returns {string|null} Error message or null
 */
function requireFields(body, fields) {
  for (const field of fields) {
    const val = body[field]
    if (val === undefined || val === null || String(val).trim() === '') {
      return `Missing required field: ${field}`
    }
  }
  return null
}

/**
 * Validate an email address string.
 * @param {string} email
 * @returns {string|null}
 */
function validateEmail(email) {
  if (!email || !EMAIL_RE.test(String(email).trim())) {
    return 'Invalid email address'
  }
  return null
}

/**
 * Validate a Rwandan phone number (MTN or other).
 * @param {string} phone
 * @returns {string|null}
 */
function validateRwandanPhone(phone) {
  if (!phone || !RWANDA_PHONE_RE.test(String(phone).trim())) {
    return 'Invalid phone number. Use format: 07XXXXXXXX or +250 7XXXXXXXX'
  }
  return null
}

/**
 * Normalise a Rwandan phone number to the 12-digit international format
 * required by MTN MoMo API: 250XXXXXXXXX (no + prefix).
 * @param {string} phone
 * @returns {string}
 */
function normalisePhone(phone) {
  const clean = String(phone).replace(/\s+/g, '')
  if (clean.startsWith('+250')) return clean.slice(1)        // +250... → 250...
  if (clean.startsWith('250')) return clean                   // already international
  if (clean.startsWith('0')) return '250' + clean.slice(1)   // 07... → 2507...
  return clean
}

/**
 * Sanitise a string value: trim and truncate to maxLen.
 * @param {string} val
 * @param {number} maxLen
 * @returns {string}
 */
function sanitise(val, maxLen = 500) {
  return String(val ?? '').trim().slice(0, maxLen)
}

module.exports = { requireFields, validateEmail, validateRwandanPhone, normalisePhone, sanitise }
