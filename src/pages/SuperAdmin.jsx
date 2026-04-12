/**
 * Super Admin Panel — /superadmin
 * Credentials: iguynobel@gmail.com / Superadmin2003%
 * Session stored as { role: 'superadmin' } in localStorage['gff_superadmin_session']
 */

import { useState, useEffect } from 'react'
import CMSContent from '../components/admin/CMSContent'
import AdminManagement from './AdminManagement'
import AvatarUpload from '../components/AvatarUpload'
import ErrorBoundary from '../components/ErrorBoundary'


// ── Constants ─────────────────────────────────────────────────────────────────

const CREDENTIALS = { email: 'iguynobel@gmail.com', password: 'Superadmin2003%' }
const SESSION_KEY = 'gff_superadmin_session'
const CONTENT_KEY = 'gff_content'
const SETTINGS_KEY = 'gff_settings'

const NAVY = '#0F1F3D'
const GOLD = '#C9974A'

const DEFAULT_CONTENT = {
  heroHeadline: 'Empowering Youth Through Education',
  heroSubtitle: 'The Guard Family Foundation supports young Rwandans to thrive.',
  aboutText:
    'We are dedicated to empowering youth through education, innovation, and community support. Since 2022 we have worked alongside families, schools, and partners across Rwanda.',
  impactNumbers: [
    { value: '500+', label: 'Students Supported' },
    { value: '85%', label: 'Graduation Rate' },
    { value: '120+', label: 'Partners' },
    { value: '40+', label: 'Programs' },
  ],
  contactEmail: 'theguardfamilyf@gmail.com',
  contactPhone: '+250 792 048 080',
  contactAddress: 'Kigali, Rwanda',
  teamMembers: [],
}

const DEFAULT_SETTINGS = {
  siteName: 'The Guard Family Foundation',
  tagline: 'Empowering Youth Through Education and Innovation',
  facebook: '',
  twitter: '',
  instagram: '',
  linkedin: '',
  youtube: '',
}

// ── Supabase helpers ──────────────────────────────────────────────────────────

function sbConfig() {
  return {
    url: (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_URL) || '',
    key: (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_ANON_KEY) || '',
  }
}

// Secure API proxies replace direct Supabase calls
const API = import.meta.env.VITE_API_URL || 'http://localhost:3001'
const SUPER_ADMIN_EMAIL = 'iguynobel@gmail.com'

async function apiFetch(endpoint, opts = {}) {
  const { method = 'GET', body } = opts
  const headers = {
    'Content-Type': 'application/json',
    'x-admin-email': SUPER_ADMIN_EMAIL
  }
  const res = await fetch(`${API}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  })
  if (!res.ok) {
    const txt = await res.text()
    throw new Error(`HTTP ${res.status}: ${txt.slice(0, 200)}`)
  }
  const data = await res.json()
  return data.data || data  // normalize .data wrapper
}

async function sbCount(table) {
  const { url, key } = sbConfig()
  if (!url || !key) return null
  try {
    const res = await fetch(`${url}/rest/v1/${table}?select=id`, {
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        Prefer: 'count=exact',
        'Range-Unit': 'items',
        Range: '0-0',
      },
    })
    if (!res.ok) return null
    const cr = res.headers.get('Content-Range') // "0-0/42"
    const m = cr?.match(/\/(\d+)$/)
    return m ? parseInt(m[1], 10) : null
  } catch {
    return null
  }
}

// ── CSV export ────────────────────────────────────────────────────────────────

function exportCSV(rows, filename) {
  if (!rows.length) return
  const keys = Object.keys(rows[0])
  const escape = (v) => {
    const s = String(v ?? '')
    return s.includes(',') || s.includes('"') || s.includes('\n') ? `"${s.replace(/"/g, '""')}"` : s
  }
  const csv = [keys.join(','), ...rows.map((r) => keys.map((k) => escape(r[k])).join(','))].join('\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
  a.download = filename
  a.click()
  URL.revokeObjectURL(a.href)
}

// ── Shared UI primitives ──────────────────────────────────────────────────────

function FieldLabel({ children }) {
  return (
    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
      {children}
    </label>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      {children}
    </div>
  )
}

const inputCls =
  'w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:border-transparent bg-[#fafafa]'
const inputFocusCls = `${inputCls} focus:ring-[#C9974A]/40`

function TextInput({ className = '', ...props }) {
  return <input className={`${inputFocusCls} ${className}`} {...props} />
}

function TextArea({ rows = 3, className = '', ...props }) {
  return <textarea rows={rows} className={`${inputFocusCls} resize-none ${className}`} {...props} />
}

function SelectInput({ children, className = '', ...props }) {
  return (
    <select className={`${inputFocusCls} ${className}`} {...props}>
      {children}
    </select>
  )
}

function GoldBtn({ children, className = '', ...props }) {
  return (
    <button
      style={{ backgroundColor: GOLD }}
      className={`px-4 py-2 rounded-lg text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

function OutlineBtn({ children, className = '', ...props }) {
  return (
    <button
      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors focus:outline-none ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

function DangerBtn({ children, className = '', ...props }) {
  return (
    <button
      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border border-red-200 text-red-600 hover:bg-red-50 transition-colors focus:outline-none ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

function Panel({ title, action, children }) {
  return (
    <div className="bg-[#ffffff] rounded-xl border border-gray-100 shadow-sm p-6">
      {(title || action) && (
        <div className="flex items-center justify-between mb-5">
          {title && <p className="text-base font-bold text-gray-800">{title}</p>}
          {action}
        </div>
      )}
      {children}
    </div>
  )
}

function Toast({ msg, type }) {
  if (!msg) return null
  return (
    <div
      className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-lg text-sm font-medium shadow-lg pointer-events-none ${
        type === 'error' ? 'bg-red-600 text-white' : 'bg-green-600 text-white'
      }`}
    >
      {msg}
    </div>
  )
}

function useToast() {
  const [toast, setToast] = useState(null)
  const show = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }
  return [toast, show]
}

function SectionTitle({ children }) {
  return <p className="text-2xl font-bold text-gray-900 mb-6">{children}</p>
}

function TableHead({ cols }) {
  return (
    <thead>
      <tr className="border-b border-gray-100">
        {cols.map((c) => (
          <th key={c} className="py-2 pr-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide whitespace-nowrap">
            {c}
          </th>
        ))}
      </tr>
    </thead>
  )
}

function isExpired(deadline) {
  return deadline ? new Date(deadline) < new Date() : false
}

// ── Section: Overview ─────────────────────────────────────────────────────────

function Overview() {
  const [counts, setCounts] = useState(null)

  useEffect(() => {
    const tables = [
      { key: 'contacts', table: 'contact_submissions' },
      { key: 'volunteers', table: 'volunteer_applications' },
      { key: 'donations', table: 'donations' },
      { key: 'newsletter', table: 'newsletter_subscribers' },
      { key: 'library', table: 'library_items' },
      { key: 'opportunities', table: 'opportunities' },
    ]
    Promise.all(tables.map(async ({ key, table }) => [key, await sbCount(table)])).then((entries) =>
      setCounts(Object.fromEntries(entries))
    )
  }, [])

  const cards = [
    { key: 'contacts', label: 'Contacts', color: GOLD },
    { key: 'volunteers', label: 'Volunteers', color: '#2563EB' },
    { key: 'donations', label: 'Donations', color: '#16A34A' },
    { key: 'newsletter', label: 'Subscribers', color: '#7C3AED' },
    { key: 'library', label: 'Library Items', color: '#DB2777' },
    { key: 'opportunities', label: 'Opportunities', color: '#0F766E' },
  ]

  return (
    <div>
      <SectionTitle>Overview</SectionTitle>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {cards.map(({ key, label, color }) => (
          <div key={key} className="bg-[#ffffff] rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="text-3xl font-bold mb-1" style={{ color }}>
              {counts === null ? '…' : counts[key] === null ? '—' : counts[key]}
            </div>
            <div className="text-sm text-gray-500 font-medium">{label}</div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-gray-400">Live counts fetched from Supabase.</p>
    </div>
  )
}

// ── Section: Content Editor ───────────────────────────────────────────────────

function ContentEditor() {
  const [content, setContent] = useState(() => {
    try {
      return { ...DEFAULT_CONTENT, ...JSON.parse(localStorage.getItem(CONTENT_KEY) || '{}') }
    } catch {
      return DEFAULT_CONTENT
    }
  })
  const [toast, show] = useToast()

  const set = (k, v) => setContent((p) => ({ ...p, [k]: v }))

  const setImpact = (i, field, val) =>
    set('impactNumbers', content.impactNumbers.map((x, idx) => (idx === i ? { ...x, [field]: val } : x)))

  const addMember = () =>
    set('teamMembers', [...(content.teamMembers || []), { id: Date.now(), name: '', role: '', bio: '' }])

  const updateMember = (id, field, val) =>
    set('teamMembers', content.teamMembers.map((m) => (m.id === id ? { ...m, [field]: val } : m)))

  const removeMember = (id) =>
    set('teamMembers', content.teamMembers.filter((m) => m.id !== id))

  const save = () => {
    localStorage.setItem(CONTENT_KEY, JSON.stringify(content))
    show('Content saved. Public pages will use this on next load.')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <SectionTitle>Content Editor</SectionTitle>
        <GoldBtn onClick={save}>Save All Changes</GoldBtn>
      </div>
      {toast && <Toast {...toast} />}

      <Panel title="Hero Section">
        <div className="space-y-4">
          <Field label="Headline">
            <TextInput value={content.heroHeadline} onChange={(e) => set('heroHeadline', e.target.value)} />
          </Field>
          <Field label="Subtitle">
            <TextArea rows={2} value={content.heroSubtitle} onChange={(e) => set('heroSubtitle', e.target.value)} />
          </Field>
        </div>
      </Panel>

      <Panel title="About Section">
        <Field label="About Text">
          <TextArea rows={5} value={content.aboutText} onChange={(e) => set('aboutText', e.target.value)} />
        </Field>
      </Panel>

      <Panel title="Impact Numbers">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {content.impactNumbers.map((item, idx) => (
            <div key={idx} className="p-3 bg-gray-50 rounded-lg space-y-2">
              <Field label="Value (e.g. 500+)">
                <TextInput value={item.value} onChange={(e) => setImpact(idx, 'value', e.target.value)} />
              </Field>
              <Field label="Label">
                <TextInput value={item.label} onChange={(e) => setImpact(idx, 'label', e.target.value)} />
              </Field>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Contact Details">
        <div className="space-y-4">
          <Field label="Email">
            <TextInput type="email" value={content.contactEmail} onChange={(e) => set('contactEmail', e.target.value)} />
          </Field>
          <Field label="Phone">
            <TextInput value={content.contactPhone} onChange={(e) => set('contactPhone', e.target.value)} />
          </Field>
          <Field label="Address">
            <TextInput value={content.contactAddress} onChange={(e) => set('contactAddress', e.target.value)} />
          </Field>
        </div>
      </Panel>

      <Panel title="Team Members" action={<GoldBtn onClick={addMember}>+ Add Member</GoldBtn>}>
        {!(content.teamMembers?.length) ? (
          <p className="text-sm text-gray-400">No team members added yet. Click "+ Add Member" to start.</p>
        ) : (
          <div className="space-y-4">
            {content.teamMembers.map((m) => (
              <div key={m.id} className="p-4 border border-gray-100 rounded-lg space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field label="Full Name">
                    <TextInput value={m.name} onChange={(e) => updateMember(m.id, 'name', e.target.value)} placeholder="Jane Doe" />
                  </Field>
                  <Field label="Role / Title">
                    <TextInput value={m.role} onChange={(e) => updateMember(m.id, 'role', e.target.value)} placeholder="Program Director" />
                  </Field>
                </div>
                <Field label="Bio">
                  <TextArea rows={2} value={m.bio} onChange={(e) => updateMember(m.id, 'bio', e.target.value)} placeholder="Short bio…" />
                </Field>
                <div className="flex justify-end">
                  <DangerBtn onClick={() => removeMember(m.id)}>Remove</DangerBtn>
                </div>
              </div>
            ))}
          </div>
        )}
      </Panel>
    </div>
  )
}

// ── Section: Library Manager ──────────────────────────────────────────────────

const EMPTY_BOOK = { title: '', author: '', category: 'Academic', description: '', visibility: 'Public', url: '' }

function LibraryManager() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState(EMPTY_BOOK)
  const [editId, setEditId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [toast, show] = useToast()

  const load = async () => {
    setLoading(true)
    try {
      const data = await apiFetch('/api/library')
      setItems(data || [])
    } catch (e) {
      show(e.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, []) // eslint-disable-line

  const setF = (k, v) => setForm((p) => ({ ...p, [k]: v }))

  const startEdit = (item) => {
    setEditId(item.id)
    setForm({ title: item.title || '', author: item.author || '', category: item.category || 'Academic', description: item.description || '', visibility: item.visibility || 'Public', url: item.url || '' })
  }

  const cancelEdit = () => { setEditId(null); setForm(EMPTY_BOOK) }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const method = editId ? 'PATCH' : 'POST'
      const path = editId ? `/api/library/${editId}` : '/api/library'
      await apiFetch(path, { method, body: form })
      show(editId ? 'Item updated.' : 'Item added to library.')
      cancelEdit()
      await load()
    } catch (e) {
      show(e.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  const del = async (id) => {
    if (!window.confirm('Delete this library item?')) return
    setLoading(true)
    try {
      await apiFetch(`/api/library/${id}`, { method: 'DELETE' })
      show('Deleted.')
      await load()
    } catch (e) {
      show(e.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <SectionTitle>Library Manager</SectionTitle>
      {toast && <Toast {...toast} />}

      <Panel title={editId ? 'Edit Item' : 'Add New Item'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Title *">
              <TextInput required value={form.title} onChange={(e) => setF('title', e.target.value)} />
            </Field>
            <Field label="Author">
              <TextInput value={form.author} onChange={(e) => setF('author', e.target.value)} />
            </Field>
            <Field label="Category">
              <SelectInput value={form.category} onChange={(e) => setF('category', e.target.value)}>
                <option>Academic</option>
                <option>Exam Papers</option>
                <option>Science</option>
                <option>History</option>
                <option>Political</option>
                <option>Other</option>
              </SelectInput>
            </Field>
            <Field label="Visibility">
              <SelectInput value={form.visibility} onChange={(e) => setF('visibility', e.target.value)}>
                <option>Public</option>
                <option>Members only</option>
              </SelectInput>
            </Field>
          </div>
          <Field label="PDF or External URL *">
            <TextInput required type="url" placeholder="https://…" value={form.url} onChange={(e) => setF('url', e.target.value)} />
          </Field>
          <Field label="Description">
            <TextArea rows={2} value={form.description} onChange={(e) => setF('description', e.target.value)} placeholder="Optional short description…" />
          </Field>
          <div className="flex gap-3">
            <GoldBtn type="submit" disabled={loading}>{editId ? 'Update Item' : 'Add to Library'}</GoldBtn>
            {editId && <OutlineBtn type="button" onClick={cancelEdit}>Cancel</OutlineBtn>}
          </div>
        </form>
      </Panel>

      <Panel title={`All Items (${items.length})`}>
        {loading && !items.length ? (
          <p className="text-sm text-gray-400">Loading…</p>
        ) : !items.length ? (
          <p className="text-sm text-gray-400">No items yet.</p>
        ) : (
          <div className="overflow-auto">
            <table className="min-w-full text-sm">
              <TableHead cols={['Title / Author', 'Category', 'Visibility', 'Actions']} />
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="py-2.5 pr-4">
                      <div className="font-medium text-gray-800 truncate max-w-xs">{item.title}</div>
                      {item.author && <div className="text-xs text-gray-400">{item.author}</div>}
                    </td>
                    <td className="py-2.5 pr-4 text-gray-600 text-sm">{item.category}</td>
                    <td className="py-2.5 pr-4">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${item.visibility === 'Public' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>
                        {item.visibility}
                      </span>
                    </td>
                    <td className="py-2.5">
                      <div className="flex gap-2">
                        <OutlineBtn onClick={() => startEdit(item)}>Edit</OutlineBtn>
                        <DangerBtn onClick={() => del(item.id)}>Delete</DangerBtn>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </div>
  )
}

// ── Section: Opportunities Manager ───────────────────────────────────────────

const EMPTY_OPP = { title: '', type: 'Scholarship', organization: '', deadline: '', deadline_display: '', description: '', apply_link: '', eligibility: '', support_url: '', is_active: true }

function OpportunitiesManager() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState(EMPTY_OPP)
  const [editId, setEditId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [toast, show] = useToast()

  const load = async () => {
    setLoading(true)
    try {
      const data = await apiFetch('/api/opportunities')
      setItems(data || [])
    } catch (e) {
      show(e.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, []) // eslint-disable-line

  const setF = (k, v) => setForm((p) => ({ ...p, [k]: v }))

  const startEdit = (item) => {
    setEditId(item.id)
    setForm({
      title:            item.title            || '',
      type:             item.type             || 'Scholarship',
      organization:     item.organization     || '',
      deadline:         item.deadline         || '',
      deadline_display: item.deadline_display || '',
      description:      item.description      || '',
      apply_link:       item.apply_link       || '',
      eligibility:      item.eligibility      || '',
      support_url:      item.support_url      || '',
      is_active:        item.is_active        !== false,
    })
  }

  const cancelEdit = () => { setEditId(null); setForm(EMPTY_OPP) }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const payload = { ...form, expired: isExpired(form.deadline) }
      const method = editId ? 'PATCH' : 'POST'
      const path = editId ? `/api/opportunities/${editId}` : '/api/opportunities'
      await apiFetch(path, { method, body: payload })
      show(editId ? 'Opportunity updated.' : 'Opportunity posted.')
      cancelEdit()
      await load()
    } catch (e) {
      show(e.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  const del = async (id) => {
    if (!window.confirm('Delete this opportunity?')) return
    setLoading(true)
    try {
      await apiFetch(`/api/opportunities/${id}`, { method: 'DELETE' })
      show('Deleted.')
      await load()
    } catch (e) {
      show(e.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  const toggleActive = async (item) => {
    try {
      await apiFetch(`/api/opportunities/${item.id}`, { method: 'PATCH', body: { is_active: !item.is_active } })
      show(item.is_active ? 'Hidden from public page.' : 'Now visible on public page.')
      await load()
    } catch (e) {
      show(e.message, 'error')
    }
  }

  const active  = items.filter((i) => i.is_active !== false)
  const hidden  = items.filter((i) => i.is_active === false)

  return (
    <div className="space-y-6">
      <SectionTitle>Opportunities / Scholarships Page</SectionTitle>
      {toast && <Toast {...toast} />}

      <Panel title={editId ? 'Edit Opportunity' : 'Post New Opportunity'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Title *">
              <TextInput required value={form.title} onChange={(e) => setF('title', e.target.value)} />
            </Field>
            <Field label="Category">
              <SelectInput value={form.type} onChange={(e) => setF('type', e.target.value)}>
                <option>Scholarship</option>
                <option>Job</option>
                <option>Fellowship</option>
                <option>Internship</option>
                <option>Program</option>
              </SelectInput>
            </Field>
            <Field label="Organization">
              <TextInput value={form.organization} onChange={(e) => setF('organization', e.target.value)} placeholder="e.g. Mastercard Foundation" />
            </Field>
            <Field label="Deadline (date, for sorting)">
              <TextInput type="date" value={form.deadline} onChange={(e) => setF('deadline', e.target.value)} />
            </Field>
            <Field label="Deadline (display text)" >
              <TextInput value={form.deadline_display} onChange={(e) => setF('deadline_display', e.target.value)} placeholder="e.g. Rolling, Varies, Annual — leave blank to use the date above" />
            </Field>
          </div>
          <Field label="Description *">
            <TextArea required rows={3} value={form.description} onChange={(e) => setF('description', e.target.value)} placeholder="Brief description of the opportunity…" />
          </Field>
          <Field label="Eligibility">
            <TextInput value={form.eligibility} onChange={(e) => setF('eligibility', e.target.value)} placeholder="e.g. African youth 18–35, strong academic record" />
          </Field>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Apply Now Link (external URL)">
              <TextInput type="url" placeholder="No link yet — add the real application URL here" value={form.apply_link} onChange={(e) => setF('apply_link', e.target.value)} />
            </Field>
            <Field label="Get Support URL (internal)">
              <TextInput placeholder="/contact or /get-support" value={form.support_url} onChange={(e) => setF('support_url', e.target.value)} />
            </Field>
          </div>
          <Field label="Visibility">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_active}
                onChange={(e) => setF('is_active', e.target.checked)}
                className="w-4 h-4 rounded"
              />
              <span className="text-sm text-gray-700">Active (visible on public Scholarships page)</span>
            </label>
          </Field>
          <div className="flex gap-3">
            <GoldBtn type="submit" disabled={loading}>{editId ? 'Update' : 'Post Opportunity'}</GoldBtn>
            {editId && <OutlineBtn type="button" onClick={cancelEdit}>Cancel</OutlineBtn>}
          </div>
        </form>
      </Panel>

      {/* Active / visible */}
      <Panel title={`Active — visible on public page (${active.length})`}>
        {!active.length ? (
          <p className="text-sm text-gray-400">No active opportunities. Add one above or mark an existing entry as active.</p>
        ) : (
          <OppTable rows={active} onEdit={startEdit} onDelete={del} onToggleActive={toggleActive} />
        )}
      </Panel>

      {/* Hidden */}
      {hidden.length > 0 && (
        <Panel title={`Hidden — not shown on public page (${hidden.length})`}>
          <p className="text-xs text-gray-400 mb-3">Toggle "Active" to show these on the Scholarships page.</p>
          <OppTable rows={hidden} onEdit={startEdit} onDelete={del} onToggleActive={toggleActive} />
        </Panel>
      )}
    </div>
  )
}

function OppTable({ rows, onEdit, onDelete, onToggleActive }) {
  return (
    <div className="overflow-auto">
      <table className="min-w-full text-sm">
        <TableHead cols={['Title / Org', 'Category', 'Deadline', 'Apply Link', 'Visible', 'Actions']} />
        <tbody>
          {rows.map((item) => (
            <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50">
              <td className="py-2.5 pr-4">
                <div className="font-medium text-gray-800 truncate max-w-[200px]">{item.title}</div>
                {item.organization && <div className="text-xs text-gray-400">{item.organization}</div>}
              </td>
              <td className="py-2.5 pr-4 text-gray-600 whitespace-nowrap">{item.type}</td>
              <td className="py-2.5 pr-4 text-gray-500 whitespace-nowrap text-xs">
                {item.deadline_display || item.deadline || '—'}
              </td>
              <td className="py-2.5 pr-4">
                {item.apply_link ? (
                  <span className="inline-flex items-center gap-1 text-xs text-green-700 font-medium" title={item.apply_link}>
                    ✅ Has link
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs text-amber-600 font-medium">
                    ⚠️ Missing link
                  </span>
                )}
              </td>
              <td className="py-2.5 pr-4">
                <button
                  onClick={() => onToggleActive(item)}
                  className={`text-xs px-2 py-0.5 rounded-full font-medium border transition-colors ${
                    item.is_active !== false
                      ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100'
                      : 'bg-gray-100 text-gray-500 border-gray-200 hover:bg-gray-200'
                  }`}
                  title="Click to toggle visibility"
                >
                  {item.is_active !== false ? 'Active' : 'Hidden'}
                </button>
              </td>
              <td className="py-2.5">
                <div className="flex gap-2">
                  <OutlineBtn onClick={() => onEdit(item)}>Edit</OutlineBtn>
                  <DangerBtn onClick={() => onDelete(item.id)}>Delete</DangerBtn>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ── Section: Data Manager ─────────────────────────────────────────────────────

const DATA_SOURCES = [
  {
    key: 'contact_submissions',
    label: 'Contacts',
    cols: ['Name', 'Email', 'Reason', 'Message', 'Date'],
    map: (r) => ({
      Name: `${r.first_name || ''} ${r.last_name || ''}`.trim() || '—',
      Email: r.email || '—',
      Reason: r.reason || '—',
      Message: r.message || '—',
      Date: r.created_at ? new Date(r.created_at).toLocaleDateString() : '—',
    }),
  },
  {
    key: 'volunteer_applications',
    label: 'Volunteers',
    cols: ['Name', 'Email', 'Role', 'Availability', 'Motivation', 'Date'],
    map: (r) => ({
      Name: r.name || '—',
      Email: r.email || '—',
      Role: r.role || '—',
      Availability: r.availability || '—',
      Motivation: r.motivation || '—',
      Date: r.created_at ? new Date(r.created_at).toLocaleDateString() : '—',
    }),
  },
  {
    key: 'donations',
    label: 'Donations',
    cols: ['Reference', 'Donor', 'Amount', 'Status', 'Date'],
    map: (r) => ({
      Reference: r.reference_id || '—',
      Donor: r.donor_name || r.donor_email || '—',
      Amount: r.amount != null ? `${r.amount} ${r.currency || ''}`.trim() : '—',
      Status: r.status || r.momo_status || '—',
      Date: r.created_at ? new Date(r.created_at).toLocaleDateString() : '—',
    }),
  },
  {
    key: 'newsletter_subscribers',
    label: 'Newsletter',
    cols: ['Email', 'Active', 'Date'],
    map: (r) => ({
      Email: r.email || '—',
      Active: r.active ? 'Yes' : 'No',
      Date: r.created_at ? new Date(r.created_at).toLocaleDateString() : '—',
    }),
  },
  {
    key: 'join_requests',
    label: 'Join Requests',
    cols: ['Name', 'Email', 'Phone', 'Role', 'Message', 'Date'],
    map: (r) => ({
      Name: r.name || '—',
      Email: r.email || '—',
      Phone: r.phone || '—',
      Role: r.role || '—',
      Message: r.message || '—',
      Date: r.created_at ? new Date(r.created_at).toLocaleDateString() : '—',
    }),
  },
]

// ── Partners Manager ──────────────────────────────────────────────────────────

const EMPTY_PARTNER = {
  name: '',
  type: 'Technology',
  description: '',
  website_url: '',
  logo_url: '',
  is_active: true,
}

const PARTNER_TYPES = ['Technology','NGO','Government','Education','Health','Finance','Media','Other']

function PartnersManager() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState(EMPTY_PARTNER)
  const [editId, setEditId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [toast, show] = useToast()

  const { url, key } = sbConfig()

  const sbHeaders = {
    apikey: key,
    Authorization: `Bearer ${key}`,
    'Content-Type': 'application/json',
    Prefer: 'return=representation',
  }

  const load = async () => {
    setLoading(true)
    try {
      const res = await fetch(`${url}/rest/v1/partners?select=*&order=created_at.asc`, { headers: sbHeaders })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      setItems(data || [])
    } catch (e) {
      show(e.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, []) // eslint-disable-line

  const setF = (k, v) => setForm((p) => ({ ...p, [k]: v }))

  const startEdit = (item) => {
    setEditId(item.id)
    setForm({
      name:        item.name        || '',
      type:        item.type        || 'Technology',
      description: item.description || '',
      website_url: item.website_url || '',
      logo_url:    item.logo_url    || '',
      is_active:   item.is_active   !== false,
    })
  }

  const cancelEdit = () => { setEditId(null); setForm(EMPTY_PARTNER) }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim()) return show('Name is required.', 'error')
    setLoading(true)
    try {
      const payload = {
        name:        form.name.trim(),
        type:        form.type,
        description: form.description.trim() || null,
        website_url: form.website_url.trim() || null,
        logo_url:    form.logo_url.trim()    || null,
        is_active:   form.is_active,
      }
      if (editId) {
        const res = await fetch(`${url}/rest/v1/partners?id=eq.${editId}`, {
          method: 'PATCH',
          headers: sbHeaders,
          body: JSON.stringify(payload),
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        show('Partner updated.')
      } else {
        const res = await fetch(`${url}/rest/v1/partners`, {
          method: 'POST',
          headers: sbHeaders,
          body: JSON.stringify(payload),
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        show('Partner added.')
      }
      cancelEdit()
      await load()
    } catch (e) {
      show(e.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  const del = async (id) => {
    if (!window.confirm('Delete this partner? This cannot be undone.')) return
    setLoading(true)
    try {
      const res = await fetch(`${url}/rest/v1/partners?id=eq.${id}`, {
        method: 'DELETE',
        headers: sbHeaders,
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      show('Deleted.')
      await load()
    } catch (e) {
      show(e.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  const toggleActive = async (item) => {
    try {
      const res = await fetch(`${url}/rest/v1/partners?id=eq.${item.id}`, {
        method: 'PATCH',
        headers: sbHeaders,
        body: JSON.stringify({ is_active: !item.is_active }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      show(item.is_active ? 'Hidden from public page.' : 'Now visible on public page.')
      await load()
    } catch (e) {
      show(e.message, 'error')
    }
  }

  const active = items.filter((i) => i.is_active !== false)
  const hidden = items.filter((i) => i.is_active === false)

  return (
    <div className="space-y-6">
      <SectionTitle>Partners Page</SectionTitle>
      {toast && <Toast {...toast} />}

      <Panel title={editId ? 'Edit Partner' : 'Add New Partner'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Name *">
              <TextInput required value={form.name} onChange={(e) => setF('name', e.target.value)} placeholder="Organisation name" />
            </Field>
            <Field label="Type">
              <SelectInput value={form.type} onChange={(e) => setF('type', e.target.value)}>
                {PARTNER_TYPES.map((t) => <option key={t}>{t}</option>)}
              </SelectInput>
            </Field>
          </div>
          <Field label="Description">
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setF('description', e.target.value)}
              placeholder="Short description of the organisation and partnership"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </Field>
          <Field label="Website URL">
            <TextInput value={form.website_url} onChange={(e) => setF('website_url', e.target.value)} placeholder="https://example.com" />
          </Field>
          <Field label="Logo">
            <div className="flex items-start gap-4">
              <AvatarUpload
                bucket="partner-logos"
                path="logos/"
                value={form.logo_url || null}
                onChange={(url) => setF('logo_url', url)}
                label=""
                size={64}
                initials={form.name?.[0]?.toUpperCase() || '?'}
              />
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-1">Click circle to upload, or paste a URL:</p>
                <TextInput
                  value={form.logo_url}
                  onChange={(e) => setF('logo_url', e.target.value)}
                  placeholder="https://... (optional)"
                />
              </div>
            </div>
          </Field>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="partner_active"
              checked={form.is_active}
              onChange={(e) => setF('is_active', e.target.checked)}
              className="w-4 h-4 rounded border-gray-300 accent-blue-600"
            />
            <label htmlFor="partner_active" className="text-sm text-gray-700">Visible on public Partners page</label>
          </div>
          <div className="flex gap-2 justify-end pt-2 border-t border-gray-100">
            {editId && (
              <button type="button" onClick={cancelEdit} className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition">
                Cancel
              </button>
            )}
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 transition"
            >
              {loading ? 'Saving…' : editId ? 'Update Partner' : 'Add Partner'}
            </button>
          </div>
        </form>
      </Panel>

      {/* Active partners */}
      <Panel title={`Active Partners (${active.length})`}>
        {loading && items.length === 0 ? (
          <p className="text-sm text-gray-400 py-4 text-center">Loading…</p>
        ) : active.length === 0 ? (
          <p className="text-sm text-gray-400 py-4 text-center">No active partners yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-gray-100">
                  {['Name','Type','Website','Visible','Actions'].map((h) => (
                    <th key={h} className="text-left py-2 px-3 text-gray-500 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {active.map((item) => (
                  <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="py-2 px-3 font-medium text-gray-800">{item.name}</td>
                    <td className="py-2 px-3 text-gray-500">{item.type}</td>
                    <td className="py-2 px-3">
                      {item.website_url
                        ? <a href={item.website_url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Link</a>
                        : <span className="text-gray-400">—</span>}
                    </td>
                    <td className="py-2 px-3">
                      <button
                        type="button"
                        onClick={() => toggleActive(item)}
                        className="text-green-600 font-semibold hover:text-amber-600 transition text-[11px]"
                        title="Click to hide"
                      >
                        ✅ Visible
                      </button>
                    </td>
                    <td className="py-2 px-3">
                      <div className="flex gap-2">
                        <button type="button" onClick={() => startEdit(item)} className="text-blue-600 hover:underline">Edit</button>
                        <button type="button" onClick={() => del(item.id)} className="text-red-500 hover:underline">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      {/* Hidden partners */}
      {hidden.length > 0 && (
        <Panel title={`Hidden Partners (${hidden.length})`}>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-gray-100">
                  {['Name','Type','Visible','Actions'].map((h) => (
                    <th key={h} className="text-left py-2 px-3 text-gray-500 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {hidden.map((item) => (
                  <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50 opacity-60">
                    <td className="py-2 px-3 font-medium text-gray-800">{item.name}</td>
                    <td className="py-2 px-3 text-gray-500">{item.type}</td>
                    <td className="py-2 px-3">
                      <button
                        type="button"
                        onClick={() => toggleActive(item)}
                        className="text-amber-600 font-semibold hover:text-green-600 transition text-[11px]"
                        title="Click to show"
                      >
                        ⚠️ Hidden
                      </button>
                    </td>
                    <td className="py-2 px-3">
                      <div className="flex gap-2">
                        <button type="button" onClick={() => startEdit(item)} className="text-blue-600 hover:underline">Edit</button>
                        <button type="button" onClick={() => del(item.id)} className="text-red-500 hover:underline">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────

function DataManager() {
  const [activeKey, setActiveKey] = useState('contact_submissions')
  const [cache, setCache] = useState({})
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')

  const cfg = DATA_SOURCES.find((s) => s.key === activeKey)

  const load = async (key, force = false) => {
    if (cache[key] && !force) return
    const src = DATA_SOURCES.find((s) => s.key === key)
    if (!src) return
    setLoading(true)
    try {
      const rows = await sbFetch(key)
      setCache((p) => ({ ...p, [key]: (rows || []).map(src.map) }))
    } catch {
      setCache((p) => ({ ...p, [key]: [] }))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load(activeKey)
  }, [activeKey]) // eslint-disable-line

  const rows = cache[activeKey] || []
  const filtered = search
    ? rows.filter((r) => Object.values(r).some((v) => String(v).toLowerCase().includes(search.toLowerCase())))
    : rows

  return (
    <div className="space-y-6">
      <SectionTitle>Data Manager</SectionTitle>

      <div className="flex flex-wrap gap-2">
        {DATA_SOURCES.map((src) => (
          <button
            key={src.key}
            onClick={() => { setActiveKey(src.key); setSearch('') }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeKey === src.key ? 'text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            style={activeKey === src.key ? { backgroundColor: GOLD } : {}}
          >
            {src.label}
          </button>
        ))}
      </div>

      <Panel>
        <div className="flex flex-wrap gap-3 mb-4">
          <input
            type="search"
            placeholder="Search records…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 min-w-[200px] border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9974A]/40"
          />
          <GoldBtn onClick={() => exportCSV(filtered, `${cfg?.label || 'data'}.csv`)}>
            Export CSV
          </GoldBtn>
          <OutlineBtn onClick={() => load(activeKey, true)}>Refresh</OutlineBtn>
        </div>

        {loading ? (
          <p className="text-sm text-gray-400 py-6 text-center">Loading…</p>
        ) : !filtered.length ? (
          <p className="text-sm text-gray-400 py-6 text-center">{search ? 'No matching records.' : 'No records found.'}</p>
        ) : (
          <div className="overflow-auto">
            <table className="min-w-full text-sm">
              <TableHead cols={cfg?.cols || []} />
              <tbody>
                {filtered.map((row, i) => (
                  <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                    {(cfg?.cols || []).map((col) => (
                      <td key={col} className="py-2.5 pr-4 text-gray-700 align-top">
                        <span className="block max-w-[220px] truncate" title={String(row[col] ?? '—')}>
                          {String(row[col] ?? '—')}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-xs text-gray-400">{filtered.length} record{filtered.length !== 1 ? 's' : ''}</p>
          </div>
        )}
      </Panel>
    </div>
  )
}

// ── Section: Settings ─────────────────────────────────────────────────────────

function SettingsPanel() {
  const [settings, setSettings] = useState(() => {
    try {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}') }
    } catch {
      return DEFAULT_SETTINGS
    }
  })
  const [toast, show] = useToast()

  const set = (k, v) => setSettings((p) => ({ ...p, [k]: v }))

  const save = () => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
    show('Settings saved.')
  }

  const socialPlatforms = ['facebook', 'twitter', 'instagram', 'linkedin', 'youtube']

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <SectionTitle>Settings</SectionTitle>
        <GoldBtn onClick={save}>Save Settings</GoldBtn>
      </div>
      {toast && <Toast {...toast} />}

      <Panel title="Profile Picture">
        <p className="text-xs text-gray-500 mb-4">Your photo appears in the sidebar. Click the circle to upload.</p>
        <AvatarUpload
          bucket="admin-avatars"
          path="superadmin/"
          value={localStorage.getItem('gff_superadmin_avatar') || ''}
          onChange={(url) => { localStorage.setItem('gff_superadmin_avatar', url); show('Avatar updated — refresh sidebar to see it.') }}
          label="Super Admin Avatar"
          size={96}
          initials="S"
        />
      </Panel>

      <Panel title="Site Identity">
        <div className="space-y-4">
          <Field label="Site Name">
            <TextInput value={settings.siteName} onChange={(e) => set('siteName', e.target.value)} />
          </Field>
          <Field label="Tagline">
            <TextInput value={settings.tagline} onChange={(e) => set('tagline', e.target.value)} />
          </Field>
        </div>
      </Panel>

      <Panel title="Social Media Links">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {socialPlatforms.map((p) => (
            <Field key={p} label={p.charAt(0).toUpperCase() + p.slice(1)}>
              <TextInput type="url" placeholder={`https://${p}.com/…`} value={settings[p]} onChange={(e) => set(p, e.target.value)} />
            </Field>
          ))}
        </div>
      </Panel>
    </div>
  )
}

// ── Sidebar ───────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { id: 'overview',        label: 'Overview',                      icon: '◉' },
  { id: 'cms',             label: 'CMS Editor',                    icon: '◎' },
  { id: 'content',         label: 'Content Editor',                icon: '✎' },
  { id: 'library',         label: 'Library Manager',               icon: '⊟' },
  { id: 'opportunities',   label: 'Opportunities / Scholarships',  icon: '◈' },
  { id: 'partners',        label: 'Partners Page',                 icon: '🤝' },
  { id: 'data',            label: 'Data Manager',                  icon: '⊞' },
  { id: 'adminManagement', label: 'Admin Management',              icon: '👥' },
  { id: 'settings',        label: 'Settings',                      icon: '⚙' },
]

function Sidebar({ active, onSelect, onLogout, avatar, onAvatarChange }) {
  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: NAVY }}>
      {/* Logo / branding + avatar */}
      <div className="px-5 py-5 border-b border-white/10">
        <div className="flex items-center gap-3 mb-3">
          <AvatarUpload
            bucket="admin-avatars"
            path="superadmin/"
            value={avatar}
            onChange={onAvatarChange}
            label=""
            size={48}
            initials="S"
          />
          <div>
            <div className="font-bold text-base leading-tight" style={{ color: GOLD }}>
              Guard Family
            </div>
            <div className="text-xs" style={{ color: '#8A9BC0' }}>
              Super Admin
            </div>
          </div>
        </div>
        <a
          href="/"
          className="inline-flex items-center gap-1 text-xs hover:text-white transition-colors"
          style={{ color: '#8A9BC0' }}
        >
          ← Back to Website
        </a>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left"
              style={
                isActive
                  ? { backgroundColor: `${GOLD}22`, color: GOLD }
                  : { color: '#8A9BC0' }
              }
              onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.color = '#ffffff' }}
              onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.color = '#8A9BC0' }}
            >
              <span className="w-5 text-center text-base leading-none">{item.icon}</span>
              {item.label}
            </button>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-white/10">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors"
        >
          <span className="w-5 text-center text-base">⊗</span>
          Logout
        </button>
      </div>
    </div>
  )
}

// ── Root component ────────────────────────────────────────────────────────────

export default function SuperAdmin() {
  const [isAuth, setIsAuth] = useState(false)
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [loginError, setLoginError] = useState('')
  const [section, setSection] = useState('overview')
  const [mobileSidebar, setMobileSidebar] = useState(false)
  const [cmsSubTab, setCmsSubTab] = useState('site')
  const [avatar, setAvatar] = useState(() => localStorage.getItem('gff_superadmin_avatar') || '')
  const handleAvatarChange = (url) => { setAvatar(url); localStorage.setItem('gff_superadmin_avatar', url) }

  // steps: 'credentials' | 'register' | 'otp'
  const [step, setStep]             = useState('credentials')
  const [sendingOtp, setSendingOtp] = useState(false)
  const [otpSentTo, setOtpSentTo]   = useState('')
  const [otpCode, setOtpCode]       = useState('')
  const [otpError, setOtpError]     = useState('')
  const [otpLoading, setOtpLoading] = useState(false)
  const [resendTimer, setResendTimer] = useState(0)

  // Registration step
  const [personalEmail, setPersonalEmail] = useState('')
  const [phoneNumber, setPhoneNumber]     = useState('')
  const [regError, setRegError]           = useState('')
  const [regLoading, setRegLoading]       = useState(false)

  const API = import.meta.env.VITE_API_URL || 'http://localhost:3001'

  // Countdown for resend button
  useEffect(() => {
    if (step !== 'otp' || resendTimer <= 0) return
    const t = setTimeout(() => setResendTimer((r) => r - 1), 1000)
    return () => clearTimeout(t)
  }, [step, resendTimer])

  // Restore session
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null')
      if (s?.role === 'superadmin') setIsAuth(true)
    } catch {}
  }, [])

  // ── Step 1: send credentials → OTP or registration ───────────────────────────
  const handleCredentials = async (e) => {
    e.preventDefault()
    setLoginError('')
    setSendingOtp(true)
    try {
      const res  = await fetch(`${API}/api/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.email, password: form.password }),
      })
      const data = await res.json()
      if (!res.ok) {
        setLoginError(data.error || 'Invalid email or password.')
        return
      }
      if (data.needsRegistration) {
        setStep('register')
      } else if (data.success) {
        setOtpSentTo(data.sentTo || '')
        setStep('otp')
        setResendTimer(60)
      }
    } catch {
      setLoginError('Network error. Is the backend server running?')
    } finally {
      setSendingOtp(false)
    }
  }

  // ── Step 2 (first-time): save personal contact → send OTP ─────────────────
  const handleRegister = async (e) => {
    e.preventDefault()
    setRegError('')
    setRegLoading(true)
    try {
      const res  = await fetch(`${API}/api/auth/register-contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.email, password: form.password, personalEmail, phoneNumber }),
      })
      const data = await res.json()
      if (!res.ok) {
        setRegError(data.error || 'Failed to save contact. Please try again.')
        return
      }
      if (data.success) {
        setOtpSentTo(data.sentTo || personalEmail)
        setStep('otp')
        setResendTimer(60)
      }
    } catch {
      setRegError('Network error. Please try again.')
    } finally {
      setRegLoading(false)
    }
  }

  // ── Step 3: verify OTP → grant access ────────────────────────────────────────
  const handleOtpVerify = async (e) => {
    e.preventDefault()
    setOtpLoading(true)
    setOtpError('')
    try {
      const res  = await fetch(`${API}/api/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.email, code: otpCode }),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        localStorage.setItem(SESSION_KEY, JSON.stringify({ role: 'superadmin' }))
        localStorage.setItem('gff_cms_token', 'gff-cms-secure-2024')
        setIsAuth(true)
        setOtpError('')
      } else {
        setOtpError(data.message || 'Invalid code. Please try again.')
      }
    } catch {
      setOtpError('Network error. Please try again.')
    } finally {
      setOtpLoading(false)
    }
  }

  const handleResendOtp = async () => {
    setSendingOtp(true)
    setOtpError('')
    try {
      const res  = await fetch(`${API}/api/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.email, password: form.password }),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setOtpSentTo(data.sentTo || otpSentTo)
        setResendTimer(60)
      } else {
        setOtpError(data.error || 'Failed to resend code.')
      }
    } catch {
      setOtpError('Network error. Please try again.')
    } finally {
      setSendingOtp(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem(SESSION_KEY)
    localStorage.removeItem('gff_cms_token')
    setIsAuth(false)
    setForm({ email: '', password: '' })
    setSection('overview')
    setStep('credentials')
    setOtpCode('')
    setOtpSentTo('')
    setPersonalEmail('')
    setPhoneNumber('')
  }

  // ── Login ─────────────────────────────────────────────────────────────────
  if (!isAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ backgroundColor: NAVY }}>
        <div className="w-full max-w-md">
          {/* Avatar + title */}
          <div className="text-center mb-8">
            {avatar ? (
              <img src={avatar} alt="Super Admin" className="w-20 h-20 rounded-full object-cover mx-auto mb-4" style={{ border: `3px solid ${GOLD}` }} />
            ) : (
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-4" style={{ backgroundColor: `${GOLD}22`, border: `2px solid ${GOLD}44` }}>
                <span className="text-2xl font-bold" style={{ color: GOLD }}>SA</span>
              </div>
            )}
            <p className="text-3xl font-bold text-white">Super Admin</p>
            <p className="text-sm mt-2" style={{ color: '#8A9BC0' }}>
              {step === 'credentials' && 'Guard Family Foundation'}
              {step === 'register'    && 'One-time setup — personal contact'}
              {step === 'otp'        && `Code sent to ${otpSentTo || 'your email'}`}
            </p>
          </div>

          {/* Step 1 — credentials */}
          {step === 'credentials' && (
            <form onSubmit={handleCredentials} className="rounded-2xl p-8 space-y-5" style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div>
                <FieldLabel><span style={{ color: '#8A9BC0' }}>Email Address</span></FieldLabel>
                <input
                  type="email" required autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="admin@example.com"
                  className="w-full rounded-lg px-3 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:ring-2"
                  style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}
                />
              </div>
              <div>
                <FieldLabel><span style={{ color: '#8A9BC0' }}>Password</span></FieldLabel>
                <div className="relative">
                  <input
                    type={showPw ? 'text' : 'password'} required autoComplete="current-password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="••••••••"
                    className="w-full rounded-lg px-3 py-2.5 pr-10 text-sm text-white placeholder-white/30 focus:outline-none focus:ring-2"
                    style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((v) => !v)}
                    style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: '#666' }}
                    aria-label={showPw ? 'Hide password' : 'Show password'}
                  >
                    {showPw ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>
              {loginError && <p className="text-red-400 text-sm" role="alert">{loginError}</p>}
              <button type="submit" disabled={sendingOtp} className="w-full py-2.5 rounded-lg font-bold text-sm text-white transition-opacity hover:opacity-90 focus:outline-none disabled:opacity-60" style={{ backgroundColor: GOLD }}>
                {sendingOtp ? 'Checking…' : 'Continue'}
              </button>
            </form>
          )}

          {/* Step 2 — first-time registration */}
          {step === 'register' && (
            <form onSubmit={handleRegister} className="rounded-2xl p-8 space-y-5" style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <p className="text-sm rounded-lg p-3" style={{ color: GOLD, backgroundColor: `${GOLD}15`, border: `1px solid ${GOLD}30` }}>
                First login detected. Enter a personal email where your verification codes will be sent going forward.
              </p>
              <div>
                <FieldLabel><span style={{ color: '#8A9BC0' }}>Your Personal Email *</span></FieldLabel>
                <input
                  type="email" required
                  value={personalEmail}
                  onChange={(e) => setPersonalEmail(e.target.value)}
                  placeholder="yourname@gmail.com"
                  className="w-full rounded-lg px-3 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:ring-2"
                  style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}
                />
              </div>
              <div>
                <FieldLabel><span style={{ color: '#8A9BC0' }}>Phone Number <span style={{ color: '#8A9BC0', fontWeight: 'normal' }}>(optional)</span></span></FieldLabel>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="07XXXXXXXX"
                  className="w-full rounded-lg px-3 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:ring-2"
                  style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}
                />
              </div>
              {regError && <p className="text-red-400 text-sm" role="alert">{regError}</p>}
              <button type="submit" disabled={regLoading} className="w-full py-2.5 rounded-lg font-bold text-sm text-white transition-opacity hover:opacity-90 focus:outline-none disabled:opacity-60" style={{ backgroundColor: GOLD }}>
                {regLoading ? 'Saving & sending code…' : 'Save & Send Code'}
              </button>
              <button type="button" onClick={() => { setStep('credentials'); setRegError('') }} className="w-full text-sm hover:underline focus:outline-none" style={{ color: '#8A9BC0' }}>
                Back
              </button>
            </form>
          )}

          {/* Step 3 — OTP */}
          {step === 'otp' && (
            <form onSubmit={handleOtpVerify} className="rounded-2xl p-8 space-y-5" style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <p className="text-sm" style={{ color: '#8A9BC0' }}>
                A 6-digit code was sent to{' '}
                <strong style={{ color: 'white' }}>{otpSentTo || 'your registered email'}</strong>.
              </p>
              <div>
                <FieldLabel><span style={{ color: '#8A9BC0' }}>Verification Code</span></FieldLabel>
                <input
                  type="text" inputMode="numeric" maxLength={6} required autoFocus autoComplete="one-time-code"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="000000"
                  className="w-full rounded-lg px-3 py-3 text-2xl font-bold tracking-[0.5em] text-center text-white placeholder-white/20 focus:outline-none focus:ring-2"
                  style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}
                />
              </div>
              {otpError && <p className="text-red-400 text-sm" role="alert">{otpError}</p>}
              <button type="submit" disabled={otpLoading || otpCode.length < 6} className="w-full py-2.5 rounded-lg font-bold text-sm text-white transition-opacity hover:opacity-90 focus:outline-none disabled:opacity-60" style={{ backgroundColor: GOLD }}>
                {otpLoading ? 'Verifying…' : 'Verify & Login'}
              </button>
              <div className="flex items-center justify-between text-sm">
                <button type="button" onClick={() => { setStep('credentials'); setOtpCode(''); setOtpError('') }} className="hover:underline focus:outline-none" style={{ color: '#8A9BC0' }}>
                  Back
                </button>
                {resendTimer > 0 ? (
                  <span style={{ color: '#8A9BC0' }}>Resend in {resendTimer}s</span>
                ) : (
                  <button type="button" onClick={handleResendOtp} disabled={sendingOtp} className="hover:underline focus:outline-none disabled:opacity-50" style={{ color: GOLD }}>
                    {sendingOtp ? 'Sending…' : 'Resend code'}
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    )
  }

  // ── Dashboard ─────────────────────────────────────────────────────────────
  const SECTIONS = {
    overview: <Overview />,
        cms: (
          <ErrorBoundary key='cms-editor'>
            <CMSContent activeTab={cmsSubTab} onTabChange={setCmsSubTab} permissions={{'*': true}} />
          </ErrorBoundary>
        ),
    content: <ContentEditor />,
    library: <LibraryManager />,
    opportunities: <OpportunitiesManager />,
    partners: <PartnersManager />,
    data: <DataManager />,
    adminManagement: <AdminManagement />,
    settings: <SettingsPanel />,
  }

  return (
    <div className="flex min-h-screen bg-[#F5F6FA]">
      {/* Mobile overlay */}
      {mobileSidebar && (
        <div
          className="fixed inset-0 z-20 lg:hidden"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
          onClick={() => setMobileSidebar(false)}
        />
      )}

      {/* Sidebar — fixed, full height */}
      <aside
        className={`fixed top-0 left-0 bottom-0 w-64 z-30 transition-transform duration-200 ${
          mobileSidebar ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <Sidebar
          active={section}
          onSelect={(id) => { setSection(id); setMobileSidebar(false) }}
          onLogout={handleLogout}
          avatar={avatar}
          onAvatarChange={handleAvatarChange}
        />
      </aside>

      {/* Main area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        {/* Mobile top bar */}
        <header className="lg:hidden flex items-center justify-between px-4 py-3 bg-[#ffffff] border-b border-gray-200">
          <button
            onClick={() => setMobileSidebar(true)}
            className="text-gray-600 text-xl font-bold focus:outline-none"
            aria-label="Open menu"
          >
            ☰
          </button>
          <span className="text-sm font-bold text-gray-800">Super Admin</span>
          <button onClick={handleLogout} className="text-xs font-semibold text-red-500">
            Logout
          </button>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 lg:p-8 max-w-5xl w-full">
          {SECTIONS[section] || <Overview />}
        </main>
      </div>
    </div>
  )
}
