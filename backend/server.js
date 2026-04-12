require('dotenv').config({ path: require('path').join(__dirname, '.env') })

const express = require('express')
const cors = require('cors')

const contactRoute = require('./routes/contact')
const suggestRoute = require('./routes/suggest')
const volunteerRoute = require('./routes/volunteer')
const newsletterRoute = require('./routes/newsletter')
const donateRoute = require('./routes/donate')
const joinRoute = require('./routes/joinUs')
const cmsRoute           = require('./routes/cms')
const authRoute          = require('./routes/auth')
const proxyImageRoute    = require('./routes/proxyImage')
const adminPermRoute     = require('./routes/admin-permissions')
const superadminRoute     = require('./routes/superadmin')
const libraryRoute        = require('./routes/library')
const opportunitiesRoute  = require('./routes/opportunities')

const app = express()
const PORT = process.env.PORT || 3001

// ── Middleware ──────────────────────────────────────────────────────────────

const allowedOrigins = [
  process.env.FRONTEND_URL || 'http://localhost:3000',
  'https://the-guard-family.vercel.app',
  'https://the-guard-family-foundation.vercel.app',
  'http://localhost:3000',
  'http://localhost:3001',
  'http://localhost:5173',
  'http://localhost:3002',
  'http://localhost:4173',
]

app.use(cors({
  origin: (origin, cb) => {
    // Allow requests with no origin (e.g. curl, Postman, server-to-server)
    if (!origin) return cb(null, true)
    if (allowedOrigins.includes(origin)) return cb(null, true)
    cb(new Error(`CORS: origin '${origin}' not allowed`))
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'x-cms-token', 'x-admin-email', 'x-admin-token', 'Authorization'],
  credentials: true,
}))

app.use(express.json({ limit: '10kb' }))

// ── Routes ──────────────────────────────────────────────────────────────────

app.use('/api/contact', contactRoute)
app.use('/api/suggest', suggestRoute)
app.use('/api/volunteer', volunteerRoute)
app.use('/api/newsletter', newsletterRoute)
app.use('/api/donate', donateRoute)
app.use('/api/join', joinRoute)
app.use('/api/cms', cmsRoute)
app.use('/api/auth', authRoute)
app.use('/api/admin-permissions', adminPermRoute)
app.use('/api/proxy-image', proxyImageRoute)
app.use('/api/superadmin', superadminRoute)
app.use('/api/library', libraryRoute)
app.use('/api/opportunities', opportunitiesRoute)

// ── Health check ────────────────────────────────────────────────────────────

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// ── 404 handler ─────────────────────────────────────────────────────────────

app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

// ── Global error handler ─────────────────────────────────────────────────────

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error('[ERROR]', err)
  res.status(500).json({ error: 'Internal server error' })
})

// ── Start ────────────────────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`Guard Foundation API running on http://localhost:${PORT}`)
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`)
})
