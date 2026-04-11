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

// ── GET /api/library — List all library items (public read) ──────────────────
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('library_items')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) throw error
    res.json({ data })
  } catch (err) {
    console.error('[LIBRARY GET]', err)
    res.status(500).json({ error: err.message })
  }
})

// ── POST /api/library — Create new library item ───────────────────────────────
router.post('/', requireSuperAdmin, async (req, res) => {
  try {
    const { title, author, category, description, url, visibility } = req.body
    if (!title) return res.status(400).json({ error: 'title required' })
    
    const { data, error } = await supabase
      .from('library_items')
      .insert({ title, author, category, description, url, visibility })
      .select()
      .single()
    
    if (error) throw error
    res.json({ data, message: 'Item created' })
  } catch (err) {
    console.error('[LIBRARY POST]', err)
    res.status(500).json({ error: err.message })
  }
})

// ── PATCH /api/library/:id — Update library item ──────────────────────────────
router.patch('/:id', requireSuperAdmin, async (req, res) => {
  try {
    const { id } = req.params
    const updates = req.body
    
    const { data, error } = await supabase
      .from('library_items')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    res.json({ data, message: 'Item updated' })
  } catch (err) {
    console.error('[LIBRARY PATCH]', err)
    res.status(500).json({ error: err.message })
  }
})

// ── DELETE /api/library/:id — Delete library item ─────────────────────────────
router.delete('/:id', requireSuperAdmin, async (req, res) => {
  try {
    const { id } = req.params
    const { error } = await supabase
      .from('library_items')
      .delete()
      .eq('id', id)
    
    if (error) throw error
    res.json({ message: 'Item deleted' })
  } catch (err) {
    console.error('[LIBRARY DELETE]', err)
    res.status(500).json({ error: err.message })
  }
})

module.exports = router

