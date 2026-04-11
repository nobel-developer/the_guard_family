const rateLimit = require('express-rate-limit')

/** Contact & volunteer forms: 10 submissions per 15 minutes per IP */
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please try again in a few minutes.' },
})

/** Newsletter signups: 5 per hour per IP */
const newsletterLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many signup attempts. Please try again later.' },
})

/** Donate: 5 per 15 minutes per IP — each call triggers a real MoMo request */
const donateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many payment requests. Please wait a few minutes before trying again.' },
})

/** Join Us form: 10 submissions per 15 minutes per IP */
const joinLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please try again in a few minutes.' },
})

module.exports = { contactLimiter, newsletterLimiter, donateLimiter, joinLimiter }
