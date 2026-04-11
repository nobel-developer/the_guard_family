const express = require('express')
const router = express.Router()
const supabase = require('../config/supabase')

// ── requireSuperAdmin middleware ───────────────────────────────────────────────
const SUPER_ADMIN_EMAIL = 'iguynobel@gmail.com'

const requireSuperAdmin = (req, res, next) => {
  // Extract admin email from header (set by frontend in every request)
  const adminEmail = req.headers['x-admin-email']
  if (!adminEmail) return res.status(401).json({ error: 'Admin auth required' })
  if (adminEmail !== SUPER_ADMIN_EMAIL) return res.status(403).json({ error: 'SuperAdmin access only' })
  req.adminEmail = adminEmail
  next()
}

// ── GET /api/superadmin/admins — List all admins (for cards) ───────────────────
router.get('/admins', requireSuperAdmin, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('admins')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    res.json({ data })
  } catch (err) {
    console.error('[SUPERADMIN/ADMINS GET]', err)
    res.status(500).json({ error: err.message })
  }
})

// ── POST /api/superadmin/admins — Create new admin ─────────────────────────────
router.post('/admins', requireSuperAdmin, async (req, res) => {
  try {
    const { full_name, email, password, role, send_invite } = req.body

    if (!['admin', 'superadmin'].includes(role)) {
      return res.status(400).json({ error: 'role must be "admin" or "superadmin"' })
    }

    const { data, error } = await supabase
      .from('admins')
      .insert({
        login_email: email,
        full_name,
        role,
        status: 'active',
        permissions: role === 'superadmin' ? { '*': true } : {}, // SuperAdmin full access
        personal_email: email // Use login email until they set personal
      })
      .select()
      .single()

    if (error) throw error

    // Send invite email if requested (Resend)
    if (send_invite) {
      // TODO: implement Resend email
      console.log(`[INVITE] Would send invite to ${email} (temp pw: ${password?.slice(0,4)}****)`)
    }

    res.json({ data, message: 'Admin created' })
  } catch (err) {
    console.error('[SUPERADMIN/ADMINS POST]', err)
    res.status(500).json({ error: err.message })
  }
})

// ── PATCH /api/superadmin/admins/:id — Update admin (status, perms, etc.) ──────
router.patch('/admins/:id', requireSuperAdmin, async (req, res) => {
  try {
    const { id } = req.params
    const { status, permissions, suspend, full_name, role } = req.body
    const updates = {}
    if (status !== undefined) updates.status = status
    if (permissions !== undefined) updates.permissions = permissions
    if (suspend !== undefined) updates.status = suspend ? 'suspended' : 'active'
    if (full_name !== undefined) updates.full_name = full_name
    if (role !== undefined) updates.role = role

    const { data, error } = await supabase
      .from('admins')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    res.json({ data, message: 'Admin updated' })
  } catch (err) {
    console.error('[SUPERADMIN/ADMINS PATCH]', err)
    res.status(500).json({ error: err.message })
  }
})

// ── DELETE /api/superadmin/admins/:id — Delete admin ───────────────────────────
router.delete('/admins/:id', requireSuperAdmin, async (req, res) => {
  try {
    const { id } = req.params
    const { current_superadmin_id } = req.body // Self-delete protection

    if (id === current_superadmin_id) {
      return res.status(403).json({ error: 'Cannot delete own account' })
    }

    const { error } = await supabase
      .from('admins')
      .delete()
      .eq('id', id)

    if (error) throw error
    res.json({ message: 'Admin deleted' })
  } catch (err) {
    console.error('[SUPERADMIN/ADMINS DELETE]', err)
    res.status(500).json({ error: err.message })
  }
})

// ── GET /api/superadmin/activity — Activity logs (Section 3) ───────────────────
router.get('/activity', requireSuperAdmin, async (req, res) => {
  try {
    const { admin_email, action, from_date, to_date } = req.query

    let query = supabase
      .from('activity_log')
      .select('*')
      .order('timestamp', { ascending: false })

    if (admin_email) query = query.eq('admin_email', admin_email)
    if (action) query = query.eq('action', action)
    if (from_date) query = query.gte('timestamp', from_date)
    if (to_date) query = query.lte('timestamp', to_date)

    const { data, error } = await query

    if (error) throw error
    res.json({ data })
  } catch (err) {
    console.error('[SUPERADMIN/ACTIVITY GET]', err)
    res.status(500).json({ error: err.message })
  }
})

// ── DELETE /api/superadmin/activity — Clear old logs (>90 days) ────────────────
router.delete('/activity', requireSuperAdmin, async (req, res) => {
  try {
    const cutoff = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString()
    const { error } = await supabase
      .from('activity_log')
      .delete()
      .lt('timestamp', cutoff)

    if (error) throw error
    res.json({ message: 'Old logs cleared' })
  } catch (err) {
    console.error('[SUPERADMIN/ACTIVITY DELETE]', err)
    res.status(500).json({ error: err.message })
  }
})

// ── GET /api/superadmin/sessions — List active sessions (Section 4) ────────────
router.get('/sessions', requireSuperAdmin, async (req, res) => {
  try {
    // Note: supabase.auth.admin.listUsers() requires service_role client
    // For now, return from admins.sessions JSONB array
    const { data, error } = await supabase
      .from('admins')
      .select('login_email, sessions')
      .eq('status', 'active')

    if (error) throw error
    
    // Flatten sessions array across all admins
    const allSessions = data.flatMap(admin => 
      admin.sessions.map(session => ({ ...session, admin_email: admin.login_email }))
    )
    
    res.json({ data: allSessions })
  } catch (err) {
    console.error('[SUPERADMIN/SESSIONS GET]', err)
    res.status(500).json({ error: err.message })
  }
})

// ── POST /api/superadmin/sessions/:adminEmail/:sessionId/signout — Force logout
router.post('/sessions/:adminEmail/:sessionId/signout', requireSuperAdmin, async (req, res) => {
  try {
    const { adminEmail, sessionId } = req.params
    
    // Remove session from admins table
    const { data: admin, error } = await supabase
      .from('admins')
      .select('sessions')
      .eq('login_email', adminEmail)
      .single()

    if (error || !admin) throw new Error('Admin not found')

    const updatedSessions = admin.sessions.filter(s => s.id !== sessionId)
    await supabase
      .from('admins')
      .update({ sessions: updatedSessions })
      .eq('login_email', adminEmail)

    // Frontend JWT invalidation would require custom auth_signup trigger
    // For now: just remove from sessions array (next login refreshes)
    
    res.json({ message: 'Session terminated' })
  } catch (err) {
    console.error('[SUPERADMIN/SESSIONS POST]', err)
    res.status(500).json({ error: err.message })
  }
})

// ── PATCH /api/superadmin/settings — Global session settings ───────────────────
router.patch('/settings', requireSuperAdmin, async (req, res) => {
  try {
    const { session_timeout_hours, max_failed_attempts, lockout_minutes } = req.body
    
    // Store in feature_flags or new settings table?
    // For now, new row in admins with login_email = 'GLOBAL'
    const { error } = await supabase
      .from('admins')
      .upsert({
        login_email: 'GLOBAL_SETTINGS',
        permissions: {
          session_timeout_hours: parseInt(session_timeout_hours) || 24,
          max_failed_attempts: parseInt(max_failed_attempts) || 5,
          lockout_minutes: parseInt(lockout_minutes) || 30
        }
      })

    if (error) throw error
    res.json({ message: 'Settings updated' })
  } catch (err) {
    console.error('[SUPERADMIN/SETTINGS PATCH]', err)
    res.status(500).json({ error: err.message })
  }
})

module.exports = router

