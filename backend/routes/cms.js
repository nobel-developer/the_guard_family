const express = require('express')
const router = express.Router()
const supabase = require('../config/supabase')

// ── Auth middleware ──────────────────────────────────────────────────────────
// Reads x-cms-token header and compares to CMS_ADMIN_TOKEN env var.
function requireCmsAdmin(req, res, next) {
  const token = req.headers['x-cms-token']
  const expected = process.env.CMS_ADMIN_TOKEN

  if (!expected) {
    console.error('[CMS] CMS_ADMIN_TOKEN not set in environment')
    return res.status(500).json({ error: 'CMS not configured' })
  }
  if (!token || token !== expected) {
    return res.status(401).json({ error: 'Unauthorized' })
  }
  next()
}

// ── Permission-aware auth middleware ─────────────────────────────────────────
// Like requireCmsAdmin but also loads the admin's section permissions from DB.
// Falls back to full access ({ '*': true }) if the admins table doesn't exist yet.
async function requireCmsPermission(req, res, next) {
  const token = req.headers['x-cms-token']
  const expected = process.env.CMS_ADMIN_TOKEN

  if (!expected) {
    console.error('[CMS] CMS_ADMIN_TOKEN not set in environment')
    return res.status(500).json({ error: 'CMS not configured' })
  }
  if (!token || token !== expected) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  req.adminEmail = req.headers['x-admin-email'] || null

  // Try to load permissions from DB; fall back to full access if table missing.
  if (req.adminEmail) {
    try {
      const { data } = await supabase
        .from('admins')
        .select('permissions')
        .eq('login_email', req.adminEmail)
        .single()
      req.adminPermissions = (data && data.permissions) ? data.permissions : { '*': true }
    } catch {
      req.adminPermissions = { '*': true }
    }
  } else {
    req.adminPermissions = { '*': true }
  }

  next()
}

// ── GET /api/cms/content ─────────────────────────────────────────────────────
// Public endpoint — no auth required (public pages need to read content).
// Optional query param: ?section=hero
router.get('/content', async (req, res) => {
  try {
    const { section } = req.query
    let query = supabase
      .from('site_content')
      .select('id, section, key, value, type, updated_at')
      .order('section')
      .order('key')

    if (section) query = query.eq('section', section)

    const { data, error } = await query
    if (error) throw error

    // Return as flat array AND as nested map for convenience
    const map = {}
    for (const row of data || []) {
      if (!map[row.section]) map[row.section] = {}
      map[row.section][row.key] = row.value
    }

    res.set('Cache-Control', 'no-store')
    res.json({ data, map })
  } catch (err) {
    console.error('[CMS GET]', err.message)
    res.status(500).json({ error: 'Failed to fetch content' })
  }
})

// ── PUT /api/cms/content ─────────────────────────────────────────────────────
// Update (upsert) a single content row. Requires auth.
router.put('/content', requireCmsPermission, async (req, res) => {
  try {
    const { section, key, value, type } = req.body
    if (!section || key === undefined) {
      return res.status(400).json({ error: 'section and key are required' })
    }

    // Permission check for general admin (section-level)
    if (req.adminEmail && !req.adminPermissions['*'] && !req.adminPermissions[section]) {
      return res.status(403).json({ error: `No permission for section: ${section}` })
    }

    const now = new Date().toISOString()
    const { data, error } = await supabase
      .from('site_content')
      .upsert(
        { 
          section, 
          key, 
          value: value ?? '', 
          type: type || 'text', 
          updated_at: now,
          updated_by: req.adminEmail ? (await supabase.from('admins').select('id').eq('login_email', req.adminEmail).single())?.data?.id : null,
          updated_by_email: req.adminEmail || null
        },
        { onConflict: 'section,key' }
      )
      .select()

    if (error) throw error

    // Log success
    if (req.adminEmail) {
      await supabase.from('activity_log').insert({
        admin_email: req.adminEmail,
        action: 'cms_save',
        section,
        details: { key, old_value: null, new_value: value, count: 1 },
        status: 'success'
      })
    }

    res.json({ data })
  } catch (err) {
    console.error('[CMS PUT]', err.message)
    if (req.adminEmail) {
      await supabase.from('activity_log').insert({
        admin_email: req.adminEmail,
        action: 'cms_save',
        section,
        details: { error: err.message },
        status: 'error'
      }).catch(() => {}) // ignore log errors
    }
    res.status(500).json({ error: 'Failed to update content' })
  }
})

// ── POST /api/cms/content/bulk ───────────────────────────────────────────────
// Bulk upsert multiple rows at once (used when saving a whole section). Requires auth.
router.post('/content/bulk', requireCmsPermission, async (req, res) => {
  try {
    const { items } = req.body
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'items must be a non-empty array' })
    }

    // Permission: same section for all items
    const section = items[0]?.section
    if (!section) return res.status(400).json({ error: 'All items must have section' })
    if (req.adminEmail && !req.adminPermissions['*'] && !req.adminPermissions[section]) {
      return res.status(403).json({ error: `No permission for section: ${section}` })
    }

    const now = new Date().toISOString()
    const adminId = req.adminEmail ? (await supabase.from('admins').select('id').eq('login_email', req.adminEmail).single())?.data?.id : null
    const rows = items.map((item) => ({
      section: item.section,
      key: item.key,
      value: item.value ?? '',
      type: item.type || 'text',
      updated_at: now,
      updated_by: adminId,
      updated_by_email: req.adminEmail || null
    }))

    const { data, error } = await supabase
      .from('site_content')
      .upsert(rows, { onConflict: 'section,key' })
      .select()

    if (error) throw error

    // Log
    if (req.adminEmail) {
      await supabase.from('activity_log').insert({
        admin_email: req.adminEmail,
        action: 'cms_bulk_save',
        section,
        details: { count: rows.length, keys: items.map(i => i.key) },
        status: 'success'
      })
    }

    res.json({ data, count: rows.length })
  } catch (err) {
    console.error('[CMS BULK]', err.message)
    if (req.adminEmail) {
      await supabase.from('activity_log').insert({
        admin_email: req.adminEmail,
        action: 'cms_bulk_save',
        details: { error: err.message },
        status: 'error'
      }).catch(() => {})
    }
    res.status(500).json({ error: 'Failed to bulk update content' })
  }
})

// ── POST /api/cms/content/seed ───────────────────────────────────────────────
// Seeds the database with all default content. Safe to call multiple times
// (upsert does not overwrite existing customised values... actually it does,
// so only use when resetting to defaults). Requires auth.
router.post('/content/seed', requireCmsAdmin, async (req, res) => {
  try {
    const seedData = buildSeedData()
    const { data, error } = await supabase
      .from('site_content')
      .upsert(seedData, { onConflict: 'section,key' })
      .select()

    if (error) throw error
    res.json({ message: 'Database seeded successfully', count: seedData.length })
  } catch (err) {
    console.error('[CMS SEED]', err.message)
    res.status(500).json({ error: 'Failed to seed content' })
  }
})

// ── DELETE /api/cms/content ──────────────────────────────────────────────────
// Delete a single row by section+key. Requires auth.
router.delete('/content', requireCmsPermission, async (req, res) => {
  try {
    const { section, key } = req.body
    if (!section || !key) {
      return res.status(400).json({ error: 'section and key are required' })
    }

    if (req.adminEmail && !req.adminPermissions['*'] && !req.adminPermissions[section]) {
      return res.status(403).json({ error: `No permission for section: ${section}` })
    }

    const { error } = await supabase
      .from('site_content')
      .delete()
      .eq('section', section)
      .eq('key', key)

    if (error) throw error

    // Log
    if (req.adminEmail) {
      await supabase.from('activity_log').insert({
        admin_email: req.adminEmail,
        action: 'cms_delete',
        section,
        details: { key },
        status: 'success'
      })
    }

    res.json({ message: 'Deleted' })
  } catch (err) {
    console.error('[CMS DELETE]', err.message)
    res.status(500).json({ error: 'Failed to delete content' })
  }
})

// ── Seed data ────────────────────────────────────────────────────────────────
function buildSeedData() {
  const now = new Date().toISOString()

  const rows = [
    // ── GLOBAL SETTINGS ─────────────────────────────────────────────────────
    { section: 'global', key: 'site_name',       value: 'The Guard Family Foundation', type: 'text' },
    { section: 'global', key: 'site_tagline',    value: 'Protecting Futures',           type: 'text' },
    { section: 'global', key: 'primary_color',   value: '#1A3C2E',                      type: 'color' },
    { section: 'global', key: 'accent_color',    value: '#C9974A',                      type: 'color' },
    { section: 'global', key: 'secondary_color', value: '#cc60c8',                      type: 'color' },
    { section: 'global', key: 'heading_font',    value: 'Libre Baskerville',            type: 'font' },
    { section: 'global', key: 'body_font',       value: 'Inter',                        type: 'font' },
    { section: 'global', key: 'font_size_scale', value: 'medium',                       type: 'text' },

    // ── NAVBAR ───────────────────────────────────────────────────────────────
    { section: 'navbar', key: 'brand_name',    value: 'THE GUARD FAMILY',  type: 'text' },
    { section: 'navbar', key: 'brand_tagline', value: 'Protecting Futures', type: 'text' },
    { section: 'navbar', key: 'cta_text',      value: 'Donate',             type: 'text' },
    { section: 'navbar', key: 'cta_link',      value: '/donate',            type: 'text' },

    // ── HERO ─────────────────────────────────────────────────────────────────
    { section: 'hero', key: 'tagline',         value: 'EST. 2022 • YOUTH • COMMUNITY • PURPOSE', type: 'text' },
    { section: 'hero', key: 'title1',          value: 'Guard the',                                type: 'text' },
    { section: 'hero', key: 'title2',          value: 'next generation.',                         type: 'text' },
    { section: 'hero', key: 'title3',          value: 'Together.',                                type: 'text' },
    { section: 'hero', key: 'description',     value: 'The Guard Family Foundation walks alongside youth — not above them. We build safe spaces, strong mentors, and lasting purpose for every young person who deserves more.', type: 'textarea' },
    { section: 'hero', key: 'cta1_text',       value: 'Join the Movement',    type: 'text' },
    { section: 'hero', key: 'cta1_link',       value: '/volunteer',           type: 'text' },
    { section: 'hero', key: 'cta2_text',       value: 'Our Story',            type: 'text' },
    { section: 'hero', key: 'cta2_link',       value: '/our-organisation',    type: 'text' },
    { section: 'hero', key: 'image_url',       value: 'https://images.unsplash.com/photo-1627556704302-624286467c65?w=900&q=80', type: 'image_url' },
    { section: 'hero', key: 'foundation_label',value: 'The Guard Family Foundation',               type: 'text' },
    { section: 'hero', key: 'subtitle',        value: 'Protecting Futures • Building Generations', type: 'text' },
    { section: 'hero', key: 'stat1_value',     value: '800+',          type: 'text' },
    { section: 'hero', key: 'stat1_label',     value: 'Youth Reached', type: 'text' },
    { section: 'hero', key: 'stat2_value',     value: '6',             type: 'text' },
    { section: 'hero', key: 'stat2_label',     value: 'Communities',   type: 'text' },
    { section: 'hero', key: 'stat3_value',     value: '88%',           type: 'text' },
    { section: 'hero', key: 'stat3_label',     value: 'Stay in School',type: 'text' },
    { section: 'hero', key: 'stat4_value',     value: '2023',          type: 'text' },
    { section: 'hero', key: 'stat4_label',     value: 'Official Launch',type: 'text' },

    // ── ABOUT ────────────────────────────────────────────────────────────────
    { section: 'about', key: 'section_eye', value: 'OUR STORY',        type: 'text' },
    { section: 'about', key: 'title1',      value: 'Built from the',   type: 'text' },
    { section: 'about', key: 'title2',      value: 'ground up.',       type: 'text' },
    { section: 'about', key: 'description', value: 'The Guard Family Foundation did not start in a boardroom. It started in a community losing its young people to streets, silence, and systems that did not see them. A handful of mentors decided enough was enough.', type: 'textarea' },
    { section: 'about', key: 'paragraph2',  value: 'Today we are a family. Not a program. Not a brand. We show up because real transformation happens in relationship — when someone trusts you enough to grow alongside them.', type: 'textarea' },
    { section: 'about', key: 'timeline',    value: '2022 — Present',   type: 'text' },
    { section: 'about', key: 'launch',      value: 'Launched January 2023', type: 'text' },
    { section: 'about', key: 'mission',     value: 'To empower displaced and marginalized youth in Rwanda through education, mentorship, and sustainable community programs that build dignity, resilience, and opportunity.', type: 'textarea' },
    { section: 'about', key: 'vision',      value: 'A Rwanda — and Africa — where every young person, regardless of background or displacement, has equal access to quality education, skills, and the opportunity to thrive.', type: 'textarea' },
    { section: 'about', key: 'value1_title',value: 'Protection Without Control', type: 'text' },
    { section: 'about', key: 'value1_desc', value: 'We create safety, not surveillance. Youth lead their own paths; we keep the road clear.', type: 'textarea' },
    { section: 'about', key: 'value2_title',value: 'Root Before Branch', type: 'text' },
    { section: 'about', key: 'value2_desc', value: 'Deep identity, strong community. We invest in who someone is before what they produce.', type: 'textarea' },
    { section: 'about', key: 'value3_title',value: 'No Youth Left Behind', type: 'text' },
    { section: 'about', key: 'value3_desc', value: 'Every young person — including refugees and displaced youth — deserves a champion in their corner.', type: 'textarea' },

    // ── TEAM ─────────────────────────────────────────────────────────────────
    { section: 'team', key: 'section_eye',   value: 'MEET THE TEAM',   type: 'text' },
    { section: 'team', key: 'title1',        value: 'The people',      type: 'text' },
    { section: 'team', key: 'title2',        value: 'behind the mission.', type: 'text' },
    { section: 'team', key: 'coming_soon',   value: 'Full profiles coming soon — we believe stories matter more than titles.', type: 'text' },
    { section: 'team', key: 'join_title',    value: 'Join Our Growing Team', type: 'text' },
    { section: 'team', key: 'join_desc',     value: 'We are always looking for passionate individuals who want to make a real difference in the lives of youth.', type: 'textarea' },
    { section: 'team', key: 'members',       value: JSON.stringify([
      { name: 'Nobel Uwitonze',  role: 'Founder & Executive Director', initials: 'NU', bio: 'Nobel founded The Guard Family Foundation with a vision to transform how communities support displaced youth. He leads strategy and partnerships.' },
      { name: 'Sarah Mukamana',  role: 'Programs Director',            initials: 'SM', bio: 'Sarah oversees all program delivery and community partnerships, ensuring every initiative meets our youth where they are.' },
      { name: 'Eric Habimana',   role: 'Scholarships Coordinator',     initials: 'EH', bio: 'Eric connects youth to education opportunities, managing our scholarship database and mentoring applicants through the process.' },
      { name: 'Alice Uwimana',   role: 'Community Mobilizer',          initials: 'AU', bio: 'Alice leads grassroots engagement, building trust and relationships in refugee-hosting communities across Rwanda.' },
    ]), type: 'textarea' },

    // ── PROGRAMS ─────────────────────────────────────────────────────────────
    { section: 'programs', key: 'section_eye', value: 'WHAT WE DO',          type: 'text' },
    { section: 'programs', key: 'title1',      value: 'Programs that',       type: 'text' },
    { section: 'programs', key: 'title2',      value: 'move people.',        type: 'text' },
    { section: 'programs', key: 'cards',       value: JSON.stringify([
      { icon: '🎓', number: '01', title: 'Education & Scholarships', description: 'We identify talented youth and connect them to scholarships, universities, and learning programs they never knew existed.' },
      { icon: '🤝', number: '02', title: 'Youth Mentorship',         description: 'Real mentors. Real talk. One-on-one and group coaching for life skills, career readiness, and confidence.' },
      { icon: '💪', number: '03', title: 'Community Health & Hygiene', description: 'We run health education campaigns and provide hygiene resources in underserved refugee communities.' },
    ]), type: 'textarea' },

    // ── IMPACT ───────────────────────────────────────────────────────────────
    { section: 'impact', key: 'section_eye',       value: 'REAL CHANGE',             type: 'text' },
    { section: 'impact', key: 'title1',            value: 'Numbers that',             type: 'text' },
    { section: 'impact', key: 'title2',            value: 'tell the truth.',          type: 'text' },
    { section: 'impact', key: 'stat1_value',       value: '800+',                     type: 'text' },
    { section: 'impact', key: 'stat1_label',       value: 'Youth Supported',          type: 'text' },
    { section: 'impact', key: 'stat2_value',       value: '6',                        type: 'text' },
    { section: 'impact', key: 'stat2_label',       value: 'Communities',              type: 'text' },
    { section: 'impact', key: 'stat3_value',       value: '88%',                      type: 'text' },
    { section: 'impact', key: 'stat3_label',       value: 'Stay in School',           type: 'text' },
    { section: 'impact', key: 'stat4_value',       value: '12',                       type: 'text' },
    { section: 'impact', key: 'stat4_label',       value: 'Programs Active',          type: 'text' },
    { section: 'impact', key: 'quote',             value: 'Every stat was once someone who had almost given up. We showed up, and they stayed.',       type: 'textarea' },
    { section: 'impact', key: 'quote_author',      value: '— Nobel Uwitonze, Founder', type: 'text' },
    { section: 'impact', key: 'stories',           value: JSON.stringify([
      { icon: '🌱', type: 'EDUCATION', title: 'From dropout to degree', description: 'After losing his school fees, Emmanuel came to us with nothing but determination. We connected him to a full scholarship. He graduated last year.' },
      { icon: '💼', type: 'LIVELIHOOD', title: 'Skills that pay',       description: 'Our livelihood training helped 40 women start small businesses in 2023. Average monthly income tripled.' },
      { icon: '🏠', type: 'COMMUNITY', title: 'Safe spaces matter',   description: 'We built a safe meeting space in Gihanga. Youth attendance in programs grew 200% in six months.' },
    ]), type: 'textarea' },

    // ── GET INVOLVED ─────────────────────────────────────────────────────────
    { section: 'volunteer', key: 'section_eye', value: 'GET INVOLVED',   type: 'text' },
    { section: 'volunteer', key: 'title1',      value: 'Be part of',      type: 'text' },
    { section: 'volunteer', key: 'title2',      value: 'the change.',     type: 'text' },
    { section: 'volunteer', key: 'description', value: 'Whether you have an hour or a year, your time transforms lives. Join our growing network of volunteers, mentors, and community builders.', type: 'textarea' },
    { section: 'volunteer', key: 'roles',       value: JSON.stringify([
      { title: 'Mentor', commitment: '2–4 hrs/week', skills: 'Communication, empathy', description: 'Walk alongside a young person as they navigate education, identity, and their future.' },
      { title: 'Program Assistant', commitment: 'Flexible', skills: 'Organisation, teaching', description: 'Support our team in running workshops, community events, and programme delivery.' },
      { title: 'Digital Trainer', commitment: '1 day/week', skills: 'Tech skills, patience', description: 'Help youth build digital literacy — from basic computer skills to online opportunities.' },
    ]), type: 'textarea' },

    // ── DONATE ───────────────────────────────────────────────────────────────
    { section: 'donate', key: 'section_eye', value: 'GIVE TODAY',          type: 'text' },
    { section: 'donate', key: 'title1',      value: 'Your donation',        type: 'text' },
    { section: 'donate', key: 'title2',      value: 'changes everything.',  type: 'text' },
    { section: 'donate', key: 'description', value: 'Every franc goes directly to programs that transform young lives in Rwanda. No overhead excuses — just impact.', type: 'textarea' },
    { section: 'donate', key: 'momo_number', value: '+250 792 048 080', type: 'text' },
    { section: 'donate', key: 'bank_name',   value: '',                  type: 'text' },
    { section: 'donate', key: 'bank_account',value: '',                  type: 'text' },
    { section: 'donate', key: 'impact_stats',value: JSON.stringify([
      { value: '5,000 RWF', label: 'Provides school supplies for 1 student for a term' },
      { value: '10,000 RWF', label: 'Funds one mentorship session for 5 youth' },
      { value: '20,000 RWF', label: 'Covers hygiene kits for an entire family' },
      { value: '50,000 RWF', label: 'Sponsors a scholarship application for 1 student' },
    ]), type: 'textarea' },

    // ── CONTACT ──────────────────────────────────────────────────────────────
    { section: 'contact', key: 'address',       value: 'Kigali, Rwanda',                type: 'text' },
    { section: 'contact', key: 'email',         value: 'theguardfamilyf@gmail.com',     type: 'text' },
    { section: 'contact', key: 'phone',         value: '+250 792 048 080',              type: 'text' },
    { section: 'contact', key: 'whatsapp',      value: '+250792048080',                 type: 'text' },
    { section: 'contact', key: 'response_time', value: 'Within 48 hours',              type: 'text' },
    { section: 'contact', key: 'map_lat',       value: '-1.9441',                       type: 'text' },
    { section: 'contact', key: 'map_lng',       value: '30.0619',                       type: 'text' },

    // ── FOOTER ───────────────────────────────────────────────────────────────
    { section: 'footer', key: 'tagline',       value: 'A Rwanda-based NGO fostering fair access to education, youth empowerment, and community resilience through mentorship, scholarships, and sustainable projects.', type: 'textarea' },
    { section: 'footer', key: 'copyright',     value: 'The Guard Family Foundation. All rights reserved.', type: 'text' },
    { section: 'footer', key: 'made_with',     value: 'Made with purpose for youth impact and community growth.', type: 'text' },
    { section: 'footer', key: 'facebook_url',  value: 'https://facebook.com',    type: 'text' },
    { section: 'footer', key: 'instagram_url', value: 'https://instagram.com',   type: 'text' },
    { section: 'footer', key: 'twitter_url',   value: 'https://twitter.com',     type: 'text' },
    { section: 'footer', key: 'linkedin_url',  value: 'https://linkedin.com',    type: 'text' },
    { section: 'footer', key: 'youtube_url',   value: '',                         type: 'text' },
    { section: 'footer', key: 'tiktok_url',    value: '',                         type: 'text' },

    // ── LEGAL ────────────────────────────────────────────────────────────────
    { section: 'legal', key: 'terms_title',   value: 'Terms & Conditions', type: 'text' },
    { section: 'legal', key: 'terms_content', value: 'These Terms & Conditions govern your use of The Guard Family Foundation website and services. By accessing our website, you agree to these terms.\n\nLast updated: January 2023', type: 'textarea' },
    { section: 'legal', key: 'privacy_title', value: 'Privacy Policy', type: 'text' },
    { section: 'legal', key: 'privacy_content',value: 'The Guard Family Foundation is committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data.\n\nWe collect contact form data, newsletter sign-ups, and anonymous usage analytics. We do not sell your data to third parties.\n\nLast updated: January 2023', type: 'textarea' },
    { section: 'legal', key: 'cookie_title',  value: 'Cookie Policy', type: 'text' },
    { section: 'legal', key: 'cookie_content',value: 'We use cookies to improve your experience. Essential cookies keep the site working; optional cookies help us understand how visitors use the site.\n\nYou can accept or reject non-essential cookies using the banner at the bottom of this page.\n\nLast updated: January 2023', type: 'textarea' },
  ]

  return rows.map((r) => ({ ...r, updated_at: now }))
}

// ── GET /api/cms/profile ─────────────────────────────────────────────────────
// Get admin profile + permissions (called after login/OTP).
// MUST be defined BEFORE /:section so Express does not swallow 'profile' as a param.
router.get('/profile', requireCmsPermission, async (req, res) => {
  try {
    const adminEmail = req.headers['x-admin-email']
    if (!adminEmail) return res.status(400).json({ error: 'x-admin-email header required' })

    const { data, error } = await supabase
      .from('admins')
      .select('login_email, role, permissions')
      .eq('login_email', adminEmail)
      .single()

    if (error || !data) {
      return res.status(404).json({ error: 'Admin profile not found' })
    }

    res.json({
      email: data.login_email,
      role: data.role,
      permissions: data.permissions || {}
    })
  } catch (err) {
    console.error('[CMS PROFILE]', err)
    res.status(500).json({ error: err.message })
  }
})

// ── GET /api/cms/all ─────────────────────────────────────────────────────────
// Public, no auth. Returns all content rows grouped by section.
// Response: { success: true, data: { hero: { key: value }, about: { key: value }, ... } }
// Must be defined BEFORE /:section so Express does not swallow 'all' as a param.
router.get('/all', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('site_content')
      .select('section, key, value, type')
      .order('section')
      .order('key')

    if (error) throw error

    const grouped = {}
    for (const row of data || []) {
      if (!grouped[row.section]) grouped[row.section] = {}
      grouped[row.section][row.key] = row.value
    }

    res.set('Cache-Control', 'no-store')
    res.json({ success: true, data: grouped })
  } catch (err) {
    console.error('[CMS ALL]', err.message)
    res.status(500).json({ success: false, error: 'Failed to fetch all content' })
  }
})

// ── GET /api/cms/:section ────────────────────────────────────────────────────
// Public, no auth. Returns { key: value } flat object for the requested section.
// Uses service-role key so RLS never interferes with public reads.
// Must be defined AFTER the explicit /content routes so Express matches those first.
router.get('/:section', async (req, res) => {
  try {
    const { section } = req.params
    const { data, error } = await supabase
      .from('site_content')
      .select('key, value')
      .eq('section', section)
      .order('key')

    if (error) throw error

    const flat = {}
    for (const row of data || []) {
      flat[row.key] = row.value
    }

    res.json(flat)
  } catch (err) {
    console.error('[CMS /:section]', err.message)
    res.status(500).json({ error: 'Failed to fetch section content' })
  }
})

// ── Generic CRUD for list tables (team_members, programs, gallery_media, etc.)
// Permission table name (e.g. POST /team_members requires 'team_members' permission)
const LIST_TABLES = [
  'team_members', 'programs', 'gallery_media', 'newsletter_issues',
  'opportunities', 'impact_stories', 'volunteer_roles'
]

async function checkTablePermission(table, permissions, res) {
  if (permissions['*'] || permissions[table]) return true
  res.status(403).json({ error: `No permission for table: ${table}` })
  return false
}

// ── POST /:table - Create item
router.post('/:table', requireCmsPermission, async (req, res) => {
  const { table } = req.params
  if (!LIST_TABLES.includes(table)) return res.status(400).json({ error: 'Invalid table' })

  if (req.adminEmail && !await checkTablePermission(table, req.adminPermissions, res)) return

  try {
    const now = new Date().toISOString()
    const adminId = req.adminEmail ? (await supabase.from('admins').select('id').eq('login_email', req.adminEmail).single())?.data?.id : null
    const item = {
      ...req.body,
      created_by: adminId,
      updated_by: adminId,
      created_at: now,
      updated_at: now
    }

    const { data, error } = await supabase.from(table).insert(item).select().single()
    if (error) throw error

    // Log
    if (req.adminEmail) {
      await supabase.from('activity_log').insert({
        admin_email: req.adminEmail,
        action: `list_create_${table}`,
        section: table,
        details: { item_id: data.id },
        status: 'success'
      })
    }

    res.json({ data })
  } catch (err) {
    console.error(`[CMS POST ${table}]`, err)
    res.status(500).json({ error: err.message })
  }
})

// ── PATCH /:table - Update item(s)
router.patch('/:table', requireCmsPermission, async (req, res) => {
  const { table } = req.params
  if (!LIST_TABLES.includes(table)) return res.status(400).json({ error: 'Invalid table' })

  if (req.adminEmail && !await checkTablePermission(table, req.adminPermissions, res)) return

  try {
    const now = new Date().toISOString()
    const adminId = req.adminEmail ? (await supabase.from('admins').select('id').eq('login_email', req.adminEmail).single())?.data?.id : null
    const updates = Array.isArray(req.body) ? req.body : [req.body]
    const items = updates.map(item => ({
      ...item,
      updated_by: adminId,
      updated_at: now,
      updated_by_email: req.adminEmail || null
    }))

    const { data, error } = await supabase.from(table).upsert(items).select()
    if (error) throw error

    // Log
    if (req.adminEmail) {
      await supabase.from('activity_log').insert({
        admin_email: req.adminEmail,
        action: `list_update_${table}`,
        section: table,
        details: { count: data.length },
        status: 'success'
      })
    }

    res.json({ data })
  } catch (err) {
    console.error(`[CMS PATCH ${table}]`, err)
    res.status(500).json({ error: err.message })
  }
})

// ── DELETE /:table - Delete item(s)
router.delete('/:table', requireCmsPermission, async (req, res) => {
  const { table } = req.params
  if (!LIST_TABLES.includes(table)) return res.status(400).json({ error: 'Invalid table' })

  if (req.adminEmail && !await checkTablePermission(table, req.adminPermissions, res)) return

  try {
    const { id } = req.body  // single or array
    const query = Array.isArray(id) ? { id: { _in: id } } : { id: { _eq: id } }

    const { data, error } = await supabase.from(table).delete().match(query).select('id')
    if (error) throw error

    // Log
    if (req.adminEmail) {
      await supabase.from('activity_log').insert({
        admin_email: req.adminEmail,
        action: `list_delete_${table}`,
        section: table,
        details: { count: data.length, ids: id },
        status: 'success'
      })
    }

    res.json({ data, count: data.length })
  } catch (err) {
    console.error(`[CMS DELETE ${table}]`, err)
    res.status(500).json({ error: err.message })
  }
})

// ── GET /:table - List items (public read)
router.get('/:table', async (req, res) => {
  const { table } = req.params
  if (!LIST_TABLES.includes(table)) return res.status(400).json({ error: 'Invalid table' })

  try {
    const { data, error } = await supabase
      .from(table)
      .select('*')
      .order('sort_order')
      .order('created_at', { ascending: false })

    if (error) throw error
    res.json({ data })
  } catch (err) {
    console.error(`[CMS GET ${table}]`, err)
    res.status(500).json({ error: err.message })
  }
})

module.exports = router

