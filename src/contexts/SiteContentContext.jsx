import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'

// Backend API base — reads go here (service-role key, bypasses RLS)
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001'

export const SiteContentContext = createContext({
  content: {},
  rawRows: [],
  loading: true,
  loaded: false,
  lastUpdated: null,
  saveItem: async () => {},
  saveBulk: async () => {},
  seedContent: async () => {},
  refresh: async () => {},
  getVal: () => '',
})

// ── Provider ─────────────────────────────────────────────────────────────────
export function SiteContentProvider({ children }) {
  const [content, setContent]         = useState({})
  const [rawRows, setRawRows]         = useState([])
  const [loading, setLoading]         = useState(true)
  const [loaded, setLoaded]           = useState(false)
  const [lastUpdated, setLastUpdated] = useState(null)

  const buildMap = (rows) => {
    const map = {}
    for (const row of rows || []) {
      if (!map[row.section]) map[row.section] = {}
      map[row.section][row.key] = row.value
    }
    return map
  }

  // Inject CSS variables and dynamic fonts from the global section
  const applyGlobalStyles = useCallback((map) => {
    const g = map.global || {}
    const root = document.documentElement

    if (g.primary_color) {
      root.style.setProperty('--sea-green', g.primary_color)
      root.style.setProperty('--primary',   g.primary_color)
      root.style.setProperty('--ink2',      g.primary_color)
    }
    if (g.secondary_color) {
      root.style.setProperty('--orchid',     g.secondary_color)
      // Derive lighter/darker shades from the secondary color
      root.style.setProperty('--orchid-dk',  g.secondary_color)
      root.style.setProperty('--orchid-lt',  g.secondary_color)
    }
    if (g.accent_color) {
      root.style.setProperty('--gold',   g.accent_color)
      root.style.setProperty('--accent', g.accent_color)
    }

    const headingFont = g.heading_font
    const bodyFont    = g.body_font
    if (headingFont || bodyFont) {
      // Inject Google Fonts link
      const families = [headingFont, bodyFont]
        .filter(Boolean)
        .map((f) => encodeURIComponent(f) + ':wght@400;700')
        .join('&family=')
      const linkId = 'cms-dynamic-fonts'
      let link = document.getElementById(linkId)
      if (!link) {
        link = document.createElement('link')
        link.id  = linkId
        link.rel = 'stylesheet'
        document.head.appendChild(link)
      }
      link.href = `https://fonts.googleapis.com/css2?family=${families}&display=swap`

      // Override font-family via injected style tag
      const styleId = 'cms-font-override'
      let style = document.getElementById(styleId)
      if (!style) {
        style = document.createElement('style')
        style.id = styleId
        document.head.appendChild(style)
      }
      style.textContent = [
        headingFont ? `h1,h2,h3,h4,h5,h6{font-family:'${headingFont}',serif!important;}` : '',
        bodyFont    ? `body{font-family:'${bodyFont}',sans-serif!important;}` : '',
      ].join('')
    }
  }, [])

  const fetchContent = useCallback(async () => {
    try {
      // Read via backend (service-role key) so RLS never blocks public reads.
      // Falls back to direct Supabase anon-key read if the backend is unreachable.
      let data, map

      try {
        const res = await fetch(`${API_BASE}/api/cms/content?_=${Date.now()}`, {
          headers: { Accept: 'application/json', 'Cache-Control': 'no-cache' },
        })
        if (!res.ok) throw new Error(`CMS API ${res.status}`)
        ;({ data, map } = await res.json())
        console.log('[CMS] Loaded', data?.length, 'rows via backend')
      } catch (backendErr) {
        console.warn('[CMS] Backend unreachable, falling back to Supabase direct:', backendErr.message)
        const { data: rows, error } = await supabase
          .from('site_content')
          .select('id, section, key, value, type, updated_at')
          .order('section')
          .order('key')
        if (error) throw error
        data = rows
        map  = buildMap(rows)
        console.log('[CMS] Loaded', data?.length, 'rows via Supabase direct')
      }

      applyGlobalStyles(map)
      setContent(map)
      setRawRows(data || [])
      setLastUpdated(new Date())
      setLoaded(true)
    } catch (err) {
      console.error('[CMS] Fetch error:', err.message)
    } finally {
      setLoading(false)
    }
  }, [applyGlobalStyles])

  useEffect(() => {
    fetchContent()
    // Poll every 5 s so edits appear quickly on any open public page tab
    const interval = setInterval(fetchContent, 5_000)
    return () => clearInterval(interval)
  }, [fetchContent])

  // Refresh when the user switches back to this tab (e.g. after editing in SuperAdmin)
  useEffect(() => {
    const onVisible = () => { if (!document.hidden) fetchContent() }
    document.addEventListener('visibilitychange', onVisible)
    return () => document.removeEventListener('visibilitychange', onVisible)
  }, [fetchContent])

  // Refresh immediately when SuperAdmin dispatches 'cms-updated' in the same tab
  useEffect(() => {
    const onUpdate = () => fetchContent()
    window.addEventListener('cms-updated', onUpdate)
    return () => window.removeEventListener('cms-updated', onUpdate)
  }, [fetchContent])

  // BroadcastChannel: pick up saves made in OTHER open tabs (e.g. admin panel tab)
  useEffect(() => {
    let bc
    try {
      bc = new BroadcastChannel('gff-cms-updates')
      bc.onmessage = (e) => {
        if (e.data?.action === 'cms-saved') fetchContent()
      }
    } catch {}
    return () => { try { bc?.close() } catch {} }
  }, [fetchContent])

  // Get a value with fallback default.
  // Returns defaultValue if the key is absent, null, or empty string.
  const getVal = useCallback(
    (section, key, defaultValue = '') => {
      const val = content?.[section]?.[key]
      return (val === undefined || val === null || val === '') ? defaultValue : val
    },
    [content]
  )

  // Save a single item — tries backend (service-role key) first, falls back to anon client
  const saveItem = useCallback(async (section, key, value, type = 'text') => {
    console.log('[CMS] Saving:', section, key, value)
    const cmsToken = localStorage.getItem('gff_cms_token')
    if (cmsToken) {
      try {
        const res = await fetch(`${API_BASE}/api/cms/content`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'x-cms-token': cmsToken },
          body: JSON.stringify({ section, key, value: String(value ?? ''), type }),
        })
        if (res.ok) {
          const result = await res.json()
          console.log('[CMS] saveItem success via backend:', result)
          setContent((prev) => {
            const next = { ...prev, [section]: { ...(prev[section] || {}), [key]: value } }
            applyGlobalStyles(next)
            return next
          })
          setLastUpdated(new Date())
          return result
        }
        const errData = await res.json().catch(() => ({}))
        throw new Error(errData.error || `HTTP ${res.status}`)
      } catch (backendErr) {
        console.warn('[CMS] Backend saveItem failed, falling back to Supabase direct:', backendErr.message)
      }
    }

    const { data, error } = await supabase
      .from('site_content')
      .upsert(
        { section, key, value: String(value ?? ''), type, updated_at: new Date().toISOString() },
        { onConflict: 'section,key' }
      )
      .select()

    if (error) {
      console.error('[CMS] saveItem error:', error.message, error)
      throw new Error(error.message)
    }

    console.log('[CMS] saveItem success via Supabase direct:', data)
    setContent((prev) => {
      const next = { ...prev, [section]: { ...(prev[section] || {}), [key]: value } }
      applyGlobalStyles(next)
      return next
    })
    setLastUpdated(new Date())
    return data
  }, [applyGlobalStyles])

  // Save many items at once — tries backend (service-role key) first, falls back to anon client
  const saveBulk = useCallback(async (items) => {
    const now = new Date().toISOString()
    const rows = items.map((item) => ({
      section: item.section,
      key: item.key,
      value: String(item.value ?? ''),
      type: item.type || 'text',
      updated_at: now,
    }))

    console.log('[CMS] saveBulk:', rows.length, 'items')

    // Try backend first — uses service-role key so saves work regardless of RLS
    // configuration. The gff_cms_token is set in localStorage when the super-admin
    // or admin logs in.
    const cmsToken = localStorage.getItem('gff_cms_token')
    if (cmsToken) {
      try {
        const res = await fetch(`${API_BASE}/api/cms/content/bulk`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'x-cms-token': cmsToken },
          body: JSON.stringify({ items: rows }),
        })
        if (res.ok) {
          const result = await res.json()
          console.log('[CMS] saveBulk success via backend:', result?.count, 'rows saved')
          setContent((prev) => {
            const next = { ...prev }
            for (const item of items) {
              next[item.section] = { ...(next[item.section] || {}), [item.key]: item.value }
            }
            applyGlobalStyles(next)
            return next
          })
          setLastUpdated(new Date())
          return result
        }
        const errData = await res.json().catch(() => ({}))
        throw new Error(errData.error || `HTTP ${res.status}`)
      } catch (backendErr) {
        console.warn('[CMS] Backend save failed, falling back to Supabase direct:', backendErr.message)
      }
    }

    // Fallback: direct Supabase anon client (requires RLS policies to allow anon writes)
    const { data, error } = await supabase
      .from('site_content')
      .upsert(rows, { onConflict: 'section,key' })
      .select()

    if (error) {
      console.error('[CMS] saveBulk error:', error.message, error)
      throw new Error(error.message)
    }

    console.log('[CMS] saveBulk success via Supabase direct:', data?.length, 'rows saved')
    setContent((prev) => {
      const next = { ...prev }
      for (const item of items) {
        next[item.section] = { ...(next[item.section] || {}), [item.key]: item.value }
      }
      applyGlobalStyles(next)
      return next
    })
    setLastUpdated(new Date())
    return data
  }, [applyGlobalStyles])

  // Seed database with defaults
  const seedContent = useCallback(async () => {
    const now = new Date().toISOString()
    const seedData = buildSeedData(now)

    console.log('[CMS] Seeding', seedData.length, 'rows...')
    const { data, error } = await supabase
      .from('site_content')
      .upsert(seedData, { onConflict: 'section,key' })
      .select()

    if (error) {
      console.error('[CMS] seedContent error:', error.message, error)
      throw new Error(error.message)
    }

    console.log('[CMS] Seed success:', data?.length, 'rows seeded')
    await fetchContent()
    return data
  }, [fetchContent])

  return (
    <SiteContentContext.Provider
      value={{ content, rawRows, loading, loaded, lastUpdated, getVal, saveItem, saveBulk, seedContent, refresh: fetchContent }}
    >
      {children}
    </SiteContentContext.Provider>
  )
}

// ── Hooks ────────────────────────────────────────────────────────────────────
export function useSiteContent() {
  return useContext(SiteContentContext)
}

export function useSectionContent(section, defaults = {}) {
  const { content } = useSiteContent()
  const sectionData = content[section] || {}
  return Object.keys(defaults).reduce((acc, key) => {
    acc[key] = sectionData[key] !== undefined ? sectionData[key] : defaults[key]
    return acc
  }, {})
}

// ── Default seed data ────────────────────────────────────────────────────────
function buildSeedData(now = new Date().toISOString()) {
  return [
    // GLOBAL
    { section: 'global', key: 'site_name',       value: 'The Guard Family Foundation',  type: 'text' },
    { section: 'global', key: 'site_tagline',    value: 'Protecting Futures',            type: 'text' },
    { section: 'global', key: 'primary_color',   value: '#1A3C2E',                       type: 'color' },
    { section: 'global', key: 'accent_color',    value: '#C9974A',                       type: 'color' },
    { section: 'global', key: 'secondary_color', value: '#cc60c8',                       type: 'color' },
    { section: 'global', key: 'heading_font',    value: 'Libre Baskerville',             type: 'font' },
    { section: 'global', key: 'body_font',       value: 'Inter',                         type: 'font' },
    { section: 'global', key: 'font_size_scale', value: 'medium',                        type: 'text' },

    // NAVBAR
    { section: 'navbar', key: 'brand_name',    value: 'THE GUARD FAMILY',   type: 'text' },
    { section: 'navbar', key: 'brand_tagline', value: 'Protecting Futures', type: 'text' },
    { section: 'navbar', key: 'cta_text',      value: 'Donate',             type: 'text' },
    { section: 'navbar', key: 'cta_link',      value: '/donate',            type: 'text' },

    // HERO
    { section: 'hero', key: 'tagline',          value: 'EST. 2022 • YOUTH • COMMUNITY • PURPOSE',                             type: 'text' },
    { section: 'hero', key: 'title1',           value: 'Guard the',                                                            type: 'text' },
    { section: 'hero', key: 'title2',           value: 'next generation.',                                                     type: 'text' },
    { section: 'hero', key: 'title3',           value: 'Together.',                                                            type: 'text' },
    { section: 'hero', key: 'description',      value: 'The Guard Family Foundation walks alongside youth — not above them. We build safe spaces, strong mentors, and lasting purpose for every young person who deserves more.', type: 'textarea' },
    { section: 'hero', key: 'cta1_text',        value: 'Join the Movement',    type: 'text' },
    { section: 'hero', key: 'cta1_link',        value: '/volunteer',           type: 'text' },
    { section: 'hero', key: 'cta2_text',        value: 'Our Story',            type: 'text' },
    { section: 'hero', key: 'cta2_link',        value: '/our-organisation',    type: 'text' },
    { section: 'hero', key: 'image_url',        value: 'https://images.unsplash.com/photo-1627556704302-624286467c65?w=900&q=80', type: 'image_url' },
    { section: 'hero', key: 'foundation_label', value: 'The Guard Family Foundation',               type: 'text' },
    { section: 'hero', key: 'subtitle',         value: 'Protecting Futures • Building Generations', type: 'text' },
    { section: 'hero', key: 'stat1_value',      value: '800+',           type: 'text' },
    { section: 'hero', key: 'stat1_label',      value: 'Youth Reached',  type: 'text' },
    { section: 'hero', key: 'stat2_value',      value: '6',              type: 'text' },
    { section: 'hero', key: 'stat2_label',      value: 'Communities',    type: 'text' },
    { section: 'hero', key: 'stat3_value',      value: '88%',            type: 'text' },
    { section: 'hero', key: 'stat3_label',      value: 'Stay in School', type: 'text' },
    { section: 'hero', key: 'stat4_value',      value: '2023',           type: 'text' },
    { section: 'hero', key: 'stat4_label',      value: 'Official Launch',type: 'text' },

    // ABOUT
    { section: 'about', key: 'section_eye', value: 'OUR STORY',      type: 'text' },
    { section: 'about', key: 'title1',      value: 'Built from the', type: 'text' },
    { section: 'about', key: 'title2',      value: 'ground up.',     type: 'text' },
    { section: 'about', key: 'description', value: 'The Guard Family Foundation did not start in a boardroom. It started in a community losing its young people to streets, silence, and systems that did not see them. A handful of mentors decided enough was enough.', type: 'textarea' },
    { section: 'about', key: 'paragraph2',  value: 'Today we are a family. Not a program. Not a brand. We show up because real transformation happens in relationship — when someone trusts you enough to grow alongside them.', type: 'textarea' },
    { section: 'about', key: 'timeline',    value: '2022 — Present',        type: 'text' },
    { section: 'about', key: 'launch',      value: 'Launched January 2023', type: 'text' },
    { section: 'about', key: 'mission',     value: 'To empower displaced and marginalized youth in Rwanda through education, mentorship, and sustainable community programs that build dignity, resilience, and opportunity.', type: 'textarea' },
    { section: 'about', key: 'vision',      value: 'A Rwanda — and Africa — where every young person, regardless of background or displacement, has equal access to quality education, skills, and the opportunity to thrive.', type: 'textarea' },
    { section: 'about', key: 'value1_title',value: 'Protection Without Control', type: 'text' },
    { section: 'about', key: 'value1_desc', value: 'We create safety, not surveillance. Youth lead their own paths; we keep the road clear.', type: 'textarea' },
    { section: 'about', key: 'value2_title',value: 'Root Before Branch', type: 'text' },
    { section: 'about', key: 'value2_desc', value: 'Deep identity, strong community. We invest in who someone is before what they produce.', type: 'textarea' },
    { section: 'about', key: 'value3_title',value: 'No Youth Left Behind', type: 'text' },
    { section: 'about', key: 'value3_desc', value: 'Every young person — including refugees and displaced youth — deserves a champion in their corner.', type: 'textarea' },

    // TEAM
    { section: 'team', key: 'section_eye', value: 'MEET THE TEAM',      type: 'text' },
    { section: 'team', key: 'title1',      value: 'The people',          type: 'text' },
    { section: 'team', key: 'title2',      value: 'behind the mission.', type: 'text' },
    { section: 'team', key: 'coming_soon', value: 'Full profiles coming soon — we believe stories matter more than titles.', type: 'text' },
    { section: 'team', key: 'join_title',  value: 'Join Our Growing Team', type: 'text' },
    { section: 'team', key: 'join_desc',   value: 'We are always looking for passionate individuals who want to make a real difference in the lives of youth.', type: 'textarea' },
    { section: 'team', key: 'members',     value: JSON.stringify([
      { name: 'Nobel Uwitonze',  role: 'Founder & Executive Director', initials: 'NU', bio: 'Nobel founded The Guard Family Foundation with a vision to transform how communities support displaced youth. He leads strategy and partnerships.' },
      { name: 'Sarah Mukamana',  role: 'Programs Director',            initials: 'SM', bio: 'Sarah oversees all program delivery and community partnerships, ensuring every initiative meets our youth where they are.' },
      { name: 'Eric Habimana',   role: 'Scholarships Coordinator',     initials: 'EH', bio: 'Eric connects youth to education opportunities, managing our scholarship database and mentoring applicants through the process.' },
      { name: 'Alice Uwimana',   role: 'Community Mobilizer',          initials: 'AU', bio: 'Alice leads grassroots engagement, building trust and relationships in refugee-hosting communities across Rwanda.' },
    ]), type: 'textarea' },

    // PROGRAMS
    { section: 'programs', key: 'section_eye', value: 'WHAT WE DO',    type: 'text' },
    { section: 'programs', key: 'title1',      value: 'Programs that', type: 'text' },
    { section: 'programs', key: 'title2',      value: 'move people.',  type: 'text' },
    { section: 'programs', key: 'cards',       value: JSON.stringify([
      { icon: '🎓', number: '01', title: 'Education & Scholarships',    description: 'We identify talented youth and connect them to scholarships, universities, and learning programs they never knew existed.' },
      { icon: '🤝', number: '02', title: 'Youth Mentorship',            description: 'Real mentors. Real talk. One-on-one and group coaching for life skills, career readiness, and confidence.' },
      { icon: '💪', number: '03', title: 'Community Health & Hygiene',  description: 'We run health education campaigns and provide hygiene resources in underserved refugee communities.' },
    ]), type: 'textarea' },

    // IMPACT
    { section: 'impact', key: 'section_eye',  value: 'REAL CHANGE',        type: 'text' },
    { section: 'impact', key: 'title1',       value: 'Numbers that',        type: 'text' },
    { section: 'impact', key: 'title2',       value: 'tell the truth.',     type: 'text' },
    { section: 'impact', key: 'stat1_value',  value: '800+',                type: 'text' },
    { section: 'impact', key: 'stat1_label',  value: 'Youth Supported',     type: 'text' },
    { section: 'impact', key: 'stat2_value',  value: '6',                   type: 'text' },
    { section: 'impact', key: 'stat2_label',  value: 'Communities',         type: 'text' },
    { section: 'impact', key: 'stat3_value',  value: '88%',                 type: 'text' },
    { section: 'impact', key: 'stat3_label',  value: 'Stay in School',      type: 'text' },
    { section: 'impact', key: 'stat4_value',  value: '12',                  type: 'text' },
    { section: 'impact', key: 'stat4_label',  value: 'Programs Active',     type: 'text' },
    { section: 'impact', key: 'quote',        value: 'Every stat was once someone who had almost given up. We showed up, and they stayed.', type: 'textarea' },
    { section: 'impact', key: 'quote_author', value: '— Nobel Uwitonze, Founder', type: 'text' },
    { section: 'impact', key: 'stories',      value: JSON.stringify([
      { icon: '🌱', type: 'EDUCATION',  title: 'From dropout to degree', description: 'After losing his school fees, Emmanuel came to us with nothing but determination. We connected him to a full scholarship. He graduated last year.' },
      { icon: '💼', type: 'LIVELIHOOD', title: 'Skills that pay',       description: 'Our livelihood training helped 40 women start small businesses in 2023. Average monthly income tripled.' },
      { icon: '🏠', type: 'COMMUNITY',  title: 'Safe spaces matter',   description: 'We built a safe meeting space in Gihanga. Youth attendance in programs grew 200% in six months.' },
    ]), type: 'textarea' },

    // VOLUNTEER
    { section: 'volunteer', key: 'section_eye', value: 'GET INVOLVED',  type: 'text' },
    { section: 'volunteer', key: 'title1',      value: 'Be part of',    type: 'text' },
    { section: 'volunteer', key: 'title2',      value: 'the change.',   type: 'text' },
    { section: 'volunteer', key: 'description', value: 'Whether you have an hour or a year, your time transforms lives. Join our growing network of volunteers, mentors, and community builders.', type: 'textarea' },
    { section: 'volunteer', key: 'roles',       value: JSON.stringify([
      { title: 'Mentor',            commitment: '2–4 hrs/week', skills: 'Communication, empathy',    description: 'Walk alongside a young person as they navigate education, identity, and their future.' },
      { title: 'Program Assistant', commitment: 'Flexible',     skills: 'Organisation, teaching',   description: 'Support our team in running workshops, community events, and programme delivery.' },
      { title: 'Digital Trainer',   commitment: '1 day/week',   skills: 'Tech skills, patience',    description: 'Help youth build digital literacy — from basic computer skills to online opportunities.' },
    ]), type: 'textarea' },

    // DONATE
    { section: 'donate', key: 'section_eye',  value: 'GIVE TODAY',             type: 'text' },
    { section: 'donate', key: 'title1',       value: 'Your donation',          type: 'text' },
    { section: 'donate', key: 'title2',       value: 'changes everything.',    type: 'text' },
    { section: 'donate', key: 'description',  value: 'Every franc goes directly to programs that transform young lives in Rwanda. No overhead excuses — just impact.', type: 'textarea' },
    { section: 'donate', key: 'momo_number',  value: '+250 792 048 080',       type: 'text' },
    { section: 'donate', key: 'bank_name',    value: '',                       type: 'text' },
    { section: 'donate', key: 'bank_account', value: '',                       type: 'text' },
    { section: 'donate', key: 'impact_stats', value: JSON.stringify([
      { value: '5,000 RWF',  label: 'Provides school supplies for 1 student for a term' },
      { value: '10,000 RWF', label: 'Funds one mentorship session for 5 youth' },
      { value: '20,000 RWF', label: 'Covers hygiene kits for an entire family' },
      { value: '50,000 RWF', label: 'Sponsors a scholarship application for 1 student' },
    ]), type: 'textarea' },

    // CONTACT
    { section: 'contact', key: 'address',       value: 'Kigali, Rwanda',              type: 'text' },
    { section: 'contact', key: 'email',         value: 'theguardfamilyf@gmail.com',   type: 'text' },
    { section: 'contact', key: 'phone',         value: '+250 792 048 080',            type: 'text' },
    { section: 'contact', key: 'whatsapp',      value: '+250792048080',               type: 'text' },
    { section: 'contact', key: 'response_time', value: 'Within 48 hours',            type: 'text' },
    { section: 'contact', key: 'map_lat',       value: '-1.9441',                     type: 'text' },
    { section: 'contact', key: 'map_lng',       value: '30.0619',                     type: 'text' },

    // FOOTER
    { section: 'footer', key: 'tagline',       value: 'A Rwanda-based NGO fostering fair access to education, youth empowerment, and community resilience through mentorship, scholarships, and sustainable projects.', type: 'textarea' },
    { section: 'footer', key: 'copyright',     value: 'The Guard Family Foundation. All rights reserved.', type: 'text' },
    { section: 'footer', key: 'made_with',     value: 'Made with purpose for youth impact and community growth.', type: 'text' },
    { section: 'footer', key: 'facebook_url',  value: 'https://facebook.com',  type: 'text' },
    { section: 'footer', key: 'instagram_url', value: 'https://instagram.com', type: 'text' },
    { section: 'footer', key: 'twitter_url',   value: 'https://twitter.com',   type: 'text' },
    { section: 'footer', key: 'linkedin_url',  value: 'https://linkedin.com',  type: 'text' },
    { section: 'footer', key: 'youtube_url',   value: '',                       type: 'text' },
    { section: 'footer', key: 'tiktok_url',    value: '',                       type: 'text' },

    // NOBEL TECH CAFE
    { section: 'nobel_tech', key: 'section_eye',  value: 'INNOVATION HUB',                                                           type: 'text' },
    { section: 'nobel_tech', key: 'title',        value: 'Technology for Good',                                                       type: 'text' },
    { section: 'nobel_tech', key: 'badge',        value: 'LAUNCHING SOON',                                                            type: 'text' },
    { section: 'nobel_tech', key: 'tagline',      value: 'Where youth learn, build, and lead the digital future.',                    type: 'text' },
    { section: 'nobel_tech', key: 'description1', value: 'Nobel Tech Cafe is our flagship digital skills hub — a space where young Rwandans access free coding classes, entrepreneurship workshops, and tech mentorship.', type: 'textarea' },
    { section: 'nobel_tech', key: 'description2', value: 'We believe that access to technology is a human right, not a privilege. Nobel Tech Cafe removes every barrier between youth and the digital economy.', type: 'textarea' },
    { section: 'nobel_tech', key: 'description3', value: 'Powered by volunteer instructors, local partnerships, and community investment — this is technology with a soul.', type: 'textarea' },
    { section: 'nobel_tech', key: 'by',           value: 'A project by The Guard Family Foundation',                                  type: 'text' },

    // LEGAL
    { section: 'legal', key: 'terms_title',    value: 'Terms & Conditions', type: 'text' },
    { section: 'legal', key: 'terms_content',  value: 'These Terms & Conditions govern your use of The Guard Family Foundation website and services. By accessing our website, you agree to these terms.\n\nLast updated: January 2023', type: 'textarea' },
    { section: 'legal', key: 'privacy_title',  value: 'Privacy Policy', type: 'text' },
    { section: 'legal', key: 'privacy_content',value: 'The Guard Family Foundation is committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data.\n\nWe collect contact form data, newsletter sign-ups, and anonymous usage analytics. We do not sell your data to third parties.\n\nLast updated: January 2023', type: 'textarea' },
    { section: 'legal', key: 'cookie_title',   value: 'Cookie Policy', type: 'text' },
    { section: 'legal', key: 'cookie_content', value: 'We use cookies to improve your experience. Essential cookies keep the site working; optional cookies help us understand how visitors use the site.\n\nYou can accept or reject non-essential cookies using the banner at the bottom of this page.\n\nLast updated: January 2023', type: 'textarea' },
  ].map((r) => ({ ...r, updated_at: now }))
}
