const express = require('express')
const router = express.Router()
const supabase = require('../config/supabase')

// ── Auth middleware ──────────────────────────────────────────────────────────
function requireCmsAdmin(req, res, next) {
  const token = req.headers['x-cms-token']
  const expected = process.env.CMS_ADMIN_TOKEN
  if (!expected) {
    console.error('[ADMIN-PERM] CMS_ADMIN_TOKEN not set in environment')
    return res.status(500).json({ error: 'CMS not configured' })
  }
  if (!token || token !== expected) {
    return res.status(401).json({ error: 'Unauthorized' })
  }
  req.adminEmail = req.headers['x-admin-email'] || null
  next()
}

// ── SuperAdmin-only: Get all admins + permissions ────────────────────────────
router.get('/', requireCmsAdmin, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('admins')
      .select('login_email, role, personal_email, permissions')
      .neq('role', 'superadmin')  // hide other superadmins

    if (error) throw error
    res.json({ data })
  } catch (err) {
    console.error('[ADMIN-PERM GET]', err)
    res.status(500).json({ error: err.message })
  }
})

// ── SuperAdmin-only: Update permissions for specific admin ───────────────────
router.patch('/:loginEmail', requireCmsAdmin, async (req, res) => {
  try {
    const { loginEmail } = req.params
    const { permissions } = req.body

    if (typeof permissions !== 'object') {
      return res.status(400).json({ error: 'permissions must be JSON object' })
    }

    const { data, error } = await supabase
      .from('admins')
      .update({ permissions, updated_at: new Date().toISOString() })
      .eq('login_email', loginEmail)
      .select('login_email, permissions')
      .single()

    if (error) throw error
    res.json({ data, message: 'Permissions updated' })
  } catch (err) {
    console.error('[ADMIN-PERM PATCH]', err)
    res.status(500).json({ error: err.message })
  }
})

module.exports = router

