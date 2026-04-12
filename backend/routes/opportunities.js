const express = require('express')
const router = express.Router()
const { createClient } = require('@supabase/supabase-js')

// Use service_role key for admin writes (bypass RLS)
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
)

// ── requireSuperAdmin middleware ──────────────────────────────────────────────
const requireSuperAdmin = async (req, res, next) => {
  if (!req.adminEmail) return res.status(401).json({ error: 'SuperAdmin auth required' })
  try {
    const { data } = await supabase
      .from('admins')
      .select('role')
      .eq('login_email', req.adminEmail)
      .single()
    if (!data || data.role !== 'superadmin') {
      return res.status(403).json({ error: 'SuperAdmin access only' })
    }
    next()
  } catch (err) {
    res.status(500).json({ error: 'DB error' })
  }
}

// ── GET /api/opportunities — List opportunities ────────────────────────────────
// ?active=true filters to is_active=true rows only (used by public Scholarships page)
router.get('/', async (req, res) => {
  try {
    let query = supabase
      .from('opportunities')
      .select('*')
      .order('deadline', { ascending: true })
      .order('created_at', { ascending: false })

    if (req.query.active === 'true') {
      query = query.eq('is_active', true)
    }

    const { data, error } = await query
    if (error) throw error
    res.json({ data })
  } catch (err) {
    console.error('[OPPORTUNITIES GET]', err)
    res.status(500).json({ error: err.message })
  }
})

// ── POST /api/opportunities — Create new opportunity ──────────────────────────
router.post('/', requireSuperAdmin, async (req, res) => {
  try {
    const { title, type, organization, deadline, description, apply_link, eligibility, support_url, is_active } = req.body
    if (!title || !description) return res.status(400).json({ error: 'title and description required' })

    const row = {
      title, type, organization, deadline, description,
      apply_link: apply_link || null,
      eligibility: eligibility || null,
      support_url: support_url || null,
      is_active: is_active !== false,
    }

    const { data, error } = await supabase
      .from('opportunities')
      .insert(row)
      .select()
      .single()

    if (error) throw error
    res.json({ data, message: 'Opportunity created' })
  } catch (err) {
    console.error('[OPPORTUNITIES POST]', err)
    res.status(500).json({ error: err.message })
  }
})

// ── PATCH /api/opportunities/:id — Update opportunity ─────────────────────────
router.patch('/:id', requireSuperAdmin, async (req, res) => {
  try {
    const { id } = req.params
    const { title, type, organization, deadline, description, apply_link, eligibility, support_url, is_active } = req.body
    const updates = {}
    if (title       !== undefined) updates.title       = title
    if (type        !== undefined) updates.type        = type
    if (organization!== undefined) updates.organization= organization
    if (deadline    !== undefined) updates.deadline    = deadline
    if (description !== undefined) updates.description = description
    if (apply_link  !== undefined) updates.apply_link  = apply_link || null
    if (eligibility !== undefined) updates.eligibility = eligibility || null
    if (support_url !== undefined) updates.support_url = support_url || null
    if (is_active   !== undefined) updates.is_active   = is_active
    
    const { data, error } = await supabase
      .from('opportunities')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    res.json({ data, message: 'Opportunity updated' })
  } catch (err) {
    console.error('[OPPORTUNITIES PATCH]', err)
    res.status(500).json({ error: err.message })
  }
})

// ── DELETE /api/opportunities/:id — Delete opportunity ────────────────────────
router.delete('/:id', requireSuperAdmin, async (req, res) => {
  try {
    const { id } = req.params
    const { error } = await supabase
      .from('opportunities')
      .delete()
      .eq('id', id)
    
    if (error) throw error
    res.json({ message: 'Opportunity deleted' })
  } catch (err) {
    console.error('[OPPORTUNITIES DELETE]', err)
    res.status(500).json({ error: err.message })
  }
})

module.exports = router

