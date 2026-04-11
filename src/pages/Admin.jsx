import { useState, useEffect } from 'react'
import { useAdmin } from '../contexts/AdminContext'
import PermissionShield from '../components/Shield'
import { logActivity, getLogs, clearLogs } from '../lib/activityLog'

// ── Alias so JSX can use <Shield> ─────────────────────────────────────────────
const Shield = PermissionShield

// ── Storage keys ──────────────────────────────────────────────────────────────
const HIDDEN_TABS_KEY   = 'gff_admin_hidden_tabs'
const FEATURE_FLAGS_KEY = 'gff_feature_flags'

// ── Stat sources for the dashboard overview cards ─────────────────────────────
const STAT_SOURCES = [
  { key: 'contacts',      table: 'contacts',               label: 'Contacts',    color: '#1A3C2E' },
  { key: 'volunteers',    table: 'volunteers',              label: 'Volunteers',  color: '#cc60c8' },
  { key: 'newsletter',    table: 'newsletter_subscribers', label: 'Subscribers', color: '#1A3C2E' },
  { key: 'donations',     table: 'donations',              label: 'Donations',   color: '#cc60c8' },
  { key: 'join_requests', table: 'join_requests',          label: 'Join Req.',   color: '#1A3C2E' },
  { key: 'library',       table: 'library_items',          label: 'Library',     color: '#cc60c8' },
]

// ── Submission tabs config ────────────────────────────────────────────────────
const SUBMISSION_TABS = [
  { key: 'contacts',      label: 'Contacts',      table: 'contacts',               orderCol: 'created_at', columns: ['Name', 'Email', 'Reason', 'Message', 'Date'] },
  { key: 'volunteers',    label: 'Volunteers',     table: 'volunteers',              orderCol: 'created_at', columns: ['Photo', 'Name', 'Email', 'Role', 'Availability', 'Motivation', 'Date'] },
  { key: 'newsletter',    label: 'Newsletter',     table: 'newsletter_subscribers', orderCol: 'created_at', columns: ['Email', 'Active', 'Date'] },
  { key: 'donations',     label: 'Donations',      table: 'donations',              orderCol: 'created_at', columns: ['Reference ID', 'Donor', 'Amount', 'Status', 'Date'] },
  { key: 'join_requests', label: 'Join Requests',  table: 'join_requests',          orderCol: '',           columns: ['Photo', 'Name', 'Email', 'Phone', 'Role', 'Message', 'Date'] },
]

const TOGGLEABLE_SECTIONS = [
  { key: 'contacts',      label: 'Contacts tab',      desc: 'View contact form submissions.' },
  { key: 'volunteers',    label: 'Volunteers tab',     desc: 'View volunteer applications.' },
  { key: 'newsletter',    label: 'Newsletter tab',     desc: 'View newsletter subscribers.' },
  { key: 'donations',     label: 'Donations tab',      desc: 'View donation records.' },
  { key: 'join_requests', label: 'Join Requests tab',  desc: 'View Join Us submissions.' },
  { key: 'library',       label: 'Library tab',        desc: 'Add, edit, and delete library resources.' },
]

const SITE_FEATURES = [
  { key: 'volunteer_applications', label: 'Volunteer Applications',  desc: 'Accept new applications from the public /volunteer page.' },
  { key: 'newsletter_signups',     label: 'Newsletter Signups',      desc: 'Allow visitors to subscribe on the /newsletter page.' },
  { key: 'contact_form',           label: 'Contact Form',            desc: 'Allow visitors to send messages via /contact.' },
  { key: 'donations_page',         label: 'Donations / Donate Page', desc: 'Show the Donate page and accept MoMo payments.' },
  { key: 'public_library',         label: 'Public Library',          desc: 'Make the /library page visible to all visitors.' },
  { key: 'opportunities_page',     label: 'Opportunities Page',      desc: 'Show scholarships and jobs at /opportunities.' },
  { key: 'join_us_form',           label: 'Join Us Form',            desc: 'Allow visitors to submit a Join Us application.' },
]

const DEFAULT_FEATURES = Object.fromEntries(SITE_FEATURES.map((f) => [f.key, true]))

// ── Supabase REST helpers ─────────────────────────────────────────────────────
async function sbRequest(path, { method = 'GET', body, prefer } = {}) {
  const url = import.meta.env.VITE_SUPABASE_URL
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY
  if (!url || !key) throw new Error('Supabase credentials not configured.')
  const headers = { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Accept: 'application/json' }
  if (prefer) headers['Prefer'] = prefer
  const res = await fetch(`${url}/rest/v1/${path}`, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined })
  if (!res.ok) { const t = await res.text().catch(() => ''); throw new Error(`HTTP ${res.status}: ${t.slice(0, 120)}`) }
  const t = await res.text()
  return t ? JSON.parse(t) : null
}

async function sbCount(table) {
  const url = import.meta.env.VITE_SUPABASE_URL
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY
  if (!url || !key) return null
  try {
    const res = await fetch(`${url}/rest/v1/${table}?select=id`, {
      headers: { apikey: key, Authorization: `Bearer ${key}`, Prefer: 'count=exact', 'Range-Unit': 'items', Range: '0-0' },
    })
    if (!res.ok) return null
    const cr = res.headers.get('Content-Range')
    const m = cr?.match(/\/(\d+)$/)
    return m ? parseInt(m[1], 10) : null
  } catch { return null }
}

// ── Row mapper for Data tables ────────────────────────────────────────────────
function mapRow(tabKey, row) {
  const date = row.created_at ? new Date(row.created_at).toLocaleDateString() : '-'
  if (tabKey === 'contacts')      return { id: row.id, Name: `${row.first_name || ''} ${row.last_name || ''}`.trim() || '-', Email: row.email || '-', Reason: row.reason || '-', Message: row.message || '-', Date: date }
  if (tabKey === 'volunteers')    return { id: row.id, Photo: row.profile_picture_url || '', Name: row.name || '-', Email: row.email || '-', Role: row.role || '-', Availability: row.availability || '-', Motivation: row.motivation || '-', Date: date }
  if (tabKey === 'newsletter')    return { id: row.id, Email: row.email || '-', Active: row.active ? 'Yes' : 'No', Date: date }
  if (tabKey === 'donations')     return { id: row.id, 'Reference ID': row.reference_id || '-', Donor: row.donor_name || row.donor_email || '-', Amount: row.amount != null ? `${row.amount} ${row.currency || ''}`.trim() : '-', Status: row.status || row.momo_status || '-', Date: date }
  if (tabKey === 'join_requests') return { id: row.id, Photo: row.profile_picture_url || '', Name: row.name || '-', Email: row.email || '-', Phone: row.phone || '-', Role: row.role || '-', Message: row.message || '-', Date: date }
  return { id: row.id }
}

// ── Toggle switch ─────────────────────────────────────────────────────────────
function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ${checked ? 'bg-[#1A3C2E]' : 'bg-gray-300'}`}
    >
      <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${checked ? 'translate-x-4' : 'translate-x-0'}`} />
    </button>
  )
}

// ── Activity Log ──────────────────────────────────────────────────────────────
function ActivityLog() {
  const [logs, setLogs]       = useState(() => getLogs())
  const [filter, setFilter]   = useState('all')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo]   = useState('')

  const reload = () => setLogs(getLogs())

  const filtered = logs.filter((log) => {
    if (filter !== 'all' && log.action !== filter) return false
    if (dateFrom && new Date(log.timestamp) < new Date(dateFrom)) return false
    if (dateTo   && new Date(log.timestamp) > new Date(dateTo + 'T23:59:59Z')) return false
    return true
  })

  const handleClear = () => {
    if (!window.confirm('Clear all activity logs? This cannot be undone.')) return
    clearLogs(); reload()
  }

  const exportCSV = () => {
    const header = 'Timestamp,Action,User,Status,Details'
    const rows = filtered.map((l) => [`"${l.timestamp}"`, `"${l.action}"`, `"${l.user}"`, `"${l.status}"`, `"${(l.details || '').replace(/"/g, '""')}"`].join(','))
    const csv  = [header, ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href = url; a.download = `gff_activity_log_${Date.now()}.csv`; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-5 items-end">
        <div>
          <label className="block text-xs font-mono text-gray-500 mb-1">Type</label>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#1A3C2E]">
            <option value="all">All actions</option>
            <option value="cms_save">CMS saves</option>
            <option value="login">Login attempts</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-mono text-gray-500 mb-1">From</label>
          <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#1A3C2E]" />
        </div>
        <div>
          <label className="block text-xs font-mono text-gray-500 mb-1">To</label>
          <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#1A3C2E]" />
        </div>
        <button onClick={reload}     className="px-3 py-1.5 border border-gray-300 rounded-lg text-xs font-semibold hover:bg-gray-50 transition">Refresh</button>
        <button onClick={exportCSV}  className="px-4 py-1.5 bg-[#1A3C2E] text-white rounded-lg text-xs font-semibold hover:bg-[#163827] transition">Export CSV</button>
        <button onClick={handleClear} className="px-3 py-1.5 border border-red-200 text-red-600 rounded-lg text-xs font-semibold hover:bg-red-50 transition">Clear Log</button>
      </div>
      <p className="text-xs font-mono text-gray-400 mb-3">{filtered.length} log entr{filtered.length !== 1 ? 'ies' : 'y'}</p>
      <div className="overflow-auto border border-gray-200 rounded-xl">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-50">
            <tr>{['Timestamp', 'Action', 'User', 'Status', 'Details'].map((h) => (
              <th key={h} className="px-4 py-3 font-mono text-xs text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
            ))}</tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={5} className="px-4 py-10 text-center text-gray-400 text-sm">No activity logged yet.</td></tr>
            ) : filtered.map((log) => (
              <tr key={log.id} className="border-t border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-xs text-gray-500 font-mono whitespace-nowrap">{new Date(log.timestamp).toLocaleString()}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold ${log.action === 'cms_save' ? 'bg-blue-50 text-blue-700 border border-blue-100' : log.action === 'login' ? 'bg-purple-50 text-purple-700 border border-purple-100' : 'bg-gray-100 text-gray-600 border border-gray-200'}`}>{log.action}</span>
                </td>
                <td className="px-4 py-3 text-xs text-gray-700">{log.user}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold ${log.status === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>{log.status}</span>
                </td>
                <td className="px-4 py-3 text-xs text-gray-600 max-w-xs truncate" title={log.details}>{log.details || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
function Dashboard({ hiddenTabs, onHiddenTabsChange }) {
  const [counts, setCounts]   = useState(null)
  const [features, setFeatures] = useState(DEFAULT_FEATURES)
  const [saved, setSaved]     = useState(false)
  const [saving, setSaving]   = useState(false)

  useEffect(() => {
    Promise.all(STAT_SOURCES.map(async (s) => [s.key, await sbCount(s.table)]))
      .then((entries) => setCounts(Object.fromEntries(entries)))

    const url = import.meta.env.VITE_SUPABASE_URL
    const key = import.meta.env.VITE_SUPABASE_ANON_KEY
    if (!url || !key) return
    fetch(`${url}/rest/v1/feature_flags?select=feature_key,enabled`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    })
      .then((r) => r.json())
      .then((rows) => {
        if (!Array.isArray(rows)) return
        const map = {}
        rows.forEach((r) => { map[r.feature_key] = r.enabled })
        setFeatures((prev) => ({ ...prev, ...map }))
      })
      .catch(() => {})
  }, [])

  const setFeature = (key, val) => setFeatures((p) => ({ ...p, [key]: val }))

  const saveFeatures = async () => {
    setSaving(true)
    const url = import.meta.env.VITE_SUPABASE_URL
    const key = import.meta.env.VITE_SUPABASE_ANON_KEY
    if (url && key) {
      try {
        const rows = Object.entries(features).map(([feature_key, enabled]) => ({ feature_key, enabled, updated_at: new Date().toISOString() }))
        await fetch(`${url}/rest/v1/feature_flags`, {
          method: 'POST',
          headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates' },
          body: JSON.stringify(rows),
        })
      } catch {}
    }
    localStorage.setItem(FEATURE_FLAGS_KEY, JSON.stringify(features))
    setSaving(false); setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const toggleSection = (key, checked) => {
    const next = checked ? hiddenTabs.filter((k) => k !== key) : [...hiddenTabs, key]
    onHiddenTabsChange(next)
    localStorage.setItem(HIDDEN_TABS_KEY, JSON.stringify(next))
  }

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div>
        <p className="text-xs font-mono tracking-wider text-gray-400 uppercase mb-4">Overview</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {STAT_SOURCES.map((s) => (
            <div key={s.key} className="bg-[#F7F4EF] rounded-xl p-4 border border-gray-100">
              <div className="text-2xl font-bold mb-0.5" style={{ color: s.color }}>
                {counts === null ? '…' : counts[s.key] === null ? '—' : counts[s.key]}
              </div>
              <div className="text-xs text-gray-500 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Panel sections */}
      <div>
        <p className="text-xs font-mono tracking-wider text-gray-400 uppercase mb-1">Panel sections</p>
        <p className="text-sm text-gray-500 mb-4">Choose which tabs are visible in the sidebar.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {TOGGLEABLE_SECTIONS.map((section) => {
            const visible = !hiddenTabs.includes(section.key)
            return (
              <div key={section.key} className="flex items-start gap-3 p-4 rounded-xl border border-gray-100 bg-[#F7F4EF]">
                <Toggle checked={visible} onChange={(val) => toggleSection(section.key, val)} label={section.label} />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800">{section.label}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{section.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Features */}
      <div>
        <p className="text-xs font-mono tracking-wider text-gray-400 uppercase mb-1">Website features</p>
        <p className="text-sm text-gray-500 mb-4">Toggle public features. Saved to Supabase and reflect in 30s.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
          {SITE_FEATURES.map((feature) => {
            const enabled = features[feature.key] !== false
            return (
              <div key={feature.key} className="flex items-start gap-3 p-4 rounded-xl border border-gray-100 bg-[#F7F4EF]">
                <Toggle checked={enabled} onChange={(val) => setFeature(feature.key, val)} label={feature.label} />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800">{feature.label}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{feature.desc}</p>
                </div>
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${enabled ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
                  {enabled ? 'ON' : 'OFF'}
                </span>
              </div>
            )
          })}
        </div>
        <button onClick={saveFeatures} disabled={saving} className="px-5 py-2 rounded-full text-sm font-bold text-white bg-[#1A3C2E] hover:bg-[#163827] disabled:opacity-60 transition">
          {saving ? 'Saving…' : saved ? '✓ Saved!' : 'Save Feature Settings'}
        </button>
        <p className="text-xs text-gray-400 mt-2">Changes reflect on public website within 30 seconds.</p>
      </div>
    </div>
  )
}

// ── Data table viewer ─────────────────────────────────────────────────────────
function DataManager({ hiddenTabs }) {
  const visibleTabs = SUBMISSION_TABS.filter((t) => !hiddenTabs.includes(t.key))
  const [activeTab, setActiveTab] = useState(visibleTabs[0]?.key || 'contacts')
  const [rows, setRows]   = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const currentTab = SUBMISSION_TABS.find((t) => t.key === activeTab)

  useEffect(() => {
    if (!currentTab) return
    setLoading(true); setError('')
    sbRequest(`${currentTab.table}?select=*${currentTab.orderCol ? `&order=${currentTab.orderCol}.desc` : ''}&limit=200`)
      .then((data) => setRows((data || []).map((r) => mapRow(currentTab.key, r))))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [activeTab])

  const exportCSV = () => {
    if (!currentTab || !rows.length) return
    const cols = currentTab.columns.filter((c) => c !== 'Photo')
    const header = cols.join(',')
    const body   = rows.map((r) => cols.map((c) => `"${String(r[c] || '').replace(/"/g, '""')}"`).join(',')).join('\n')
    const blob   = new Blob([header + '\n' + body], { type: 'text/csv' })
    const url    = URL.createObjectURL(blob)
    const a      = document.createElement('a')
    a.href = url; a.download = `${currentTab.key}_${Date.now()}.csv`; a.click()
    URL.revokeObjectURL(url)
  }

  if (!visibleTabs.length) return <p className="text-gray-500 text-sm">All data tabs are hidden. Enable them from the Dashboard tab.</p>

  return (
    <div>
      {/* Sub-tabs */}
      <div className="flex gap-1 mb-5 border-b border-gray-200 overflow-x-auto">
        {visibleTabs.map((tab) => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)} className={`px-4 py-2 text-sm font-medium whitespace-nowrap transition border-b-2 -mb-px ${activeTab === tab.key ? 'border-[#1A3C2E] text-[#1A3C2E]' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">{loading ? 'Loading…' : `${rows.length} record${rows.length !== 1 ? 's' : ''}`}</p>
        <button onClick={exportCSV} disabled={!rows.length} className="px-4 py-1.5 bg-[#1A3C2E] text-white rounded-lg text-xs font-semibold hover:bg-[#163827] disabled:opacity-50 transition">Export CSV</button>
      </div>

      {error && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2 mb-4">{error}</p>}

      <div className="overflow-auto border border-gray-200 rounded-xl">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-50">
            <tr>{currentTab?.columns.map((c) => <th key={c} className="px-4 py-3 font-mono text-xs text-gray-500 uppercase tracking-wider whitespace-nowrap">{c}</th>)}</tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={currentTab?.columns.length} className="px-4 py-10 text-center text-gray-400">Loading…</td></tr>
            ) : !rows.length ? (
              <tr><td colSpan={currentTab?.columns.length} className="px-4 py-10 text-center text-gray-400">No records yet.</td></tr>
            ) : rows.map((row) => (
              <tr key={row.id} className="border-t border-gray-100 hover:bg-gray-50">
                {currentTab.columns.map((col) => (
                  <td key={col} className="px-4 py-3 text-gray-700 max-w-[200px] truncate" title={String(row[col] || '')}>
                    {col === 'Photo'
                      ? row[col] ? <img src={row[col]} alt="" className="h-8 w-8 rounded-full object-cover" /> : '—'
                      : row[col] || '—'
                    }
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ── Library CRUD ──────────────────────────────────────────────────────────────
const LIBRARY_CATEGORIES = ['Academic', 'Exam Papers', 'Science', 'History', 'Political', 'Other']
const EMPTY_LIB = { title: '', author: '', category: 'Academic', description: '', url: '', visibility: 'Public' }

function LibraryManager() {
  const [items, setItems]   = useState([])
  const [form, setForm]     = useState(EMPTY_LIB)
  const [editId, setEditId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [status, setStatus]   = useState('')
  const [statusType, setStatusType] = useState('info')

  const showStatus = (msg, type = 'ok') => {
    setStatus(msg); setStatusType(type)
    if (type !== 'error') setTimeout(() => setStatus(''), 4000)
  }

  const load = async () => {
    setLoading(true)
    try {
      const data = await sbRequest('library_items?select=*&order=created_at.desc')
      setItems(data || [])
    } catch (e) { showStatus(e.message, 'error') }
    finally     { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const setF = (k, v) => setForm((p) => ({ ...p, [k]: v }))
  const cancelEdit = () => { setEditId(null); setForm(EMPTY_LIB) }

  const startEdit = (item) => {
    setEditId(item.id)
    setForm({ title: item.title || '', author: item.author || '', category: item.category || 'Academic', description: item.description || '', url: item.url || '', visibility: item.visibility || 'Public' })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title.trim()) return showStatus('Title is required.', 'error')
    setLoading(true)
    try {
      if (editId) {
        await sbRequest(`library_items?id=eq.${editId}`, { method: 'PATCH', body: form })
        showStatus('Item updated.')
      } else {
        await sbRequest('library_items', { method: 'POST', body: form, prefer: 'return=minimal' })
        showStatus('Item added to library.')
      }
      cancelEdit(); await load()
    } catch (e) { showStatus(e.message, 'error') }
    finally     { setLoading(false) }
  }

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return
    setLoading(true)
    try {
      await sbRequest(`library_items?id=eq.${id}`, { method: 'DELETE' })
      showStatus('Item deleted.'); await load()
    } catch (e) { showStatus(e.message, 'error') }
    finally     { setLoading(false) }
  }

  const inputCls = 'w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A3C2E]'

  return (
    <div>
      {status && (
        <div className={`mb-4 px-4 py-2 rounded-lg text-sm font-medium ${statusType === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : statusType === 'ok' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-gray-50 text-gray-600 border border-gray-200'}`}>{status}</div>
      )}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-6">
        <p className="text-sm font-bold text-gray-800 mb-4">{editId ? '✎ Editing item' : '＋ Add new library item'}</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1">Title *</label>
              <input className={inputCls} required value={form.title} onChange={(e) => setF('title', e.target.value)} placeholder="e.g. Introduction to Biology" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1">Author / Source</label>
              <input className={inputCls} value={form.author} onChange={(e) => setF('author', e.target.value)} placeholder="e.g. Rwanda Education Board" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1">Category *</label>
              <select className={inputCls} value={form.category} onChange={(e) => setF('category', e.target.value)}>
                {LIBRARY_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1">Visibility</label>
              <select className={inputCls} value={form.visibility} onChange={(e) => setF('visibility', e.target.value)}>
                <option>Public</option>
                <option>Members only</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1">PDF or External URL</label>
            <input className={inputCls} type="url" placeholder="https://example.com/file.pdf" value={form.url} onChange={(e) => setF('url', e.target.value)} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1">Description</label>
            <textarea className={`${inputCls} resize-none`} rows={3} value={form.description} onChange={(e) => setF('description', e.target.value)} placeholder="Short description…" />
          </div>
          <div className="flex gap-3">
            <button type="submit" disabled={loading} className="px-5 py-2 rounded-lg text-sm font-bold text-white bg-[#1A3C2E] hover:bg-[#163827] disabled:opacity-50 transition">
              {loading ? 'Saving…' : editId ? 'Update Item' : 'Add to Library'}
            </button>
            {editId && <button type="button" onClick={cancelEdit} className="px-5 py-2 rounded-lg text-sm font-bold border border-gray-300 text-gray-600 hover:bg-gray-50 transition">Cancel</button>}
          </div>
        </form>
      </div>

      <div className="overflow-auto border border-gray-200 rounded-xl">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-gray-50">
            <tr>{['Title', 'Author', 'Category', 'Visibility', 'URL', 'Actions'].map((h) => <th key={h} className="px-4 py-3 font-mono font-semibold text-xs text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>)}</tr>
          </thead>
          <tbody>
            {loading && !items.length ? (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-400">Loading…</td></tr>
            ) : !items.length ? (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-400">No library items yet.</td></tr>
            ) : items.map((item) => (
              <tr key={item.id} className={`border-t border-gray-100 hover:bg-gray-50 transition-colors ${editId === item.id ? 'bg-yellow-50' : ''}`}>
                <td className="px-4 py-3 font-medium text-gray-800 max-w-[200px] truncate" title={item.title}>{item.title}</td>
                <td className="px-4 py-3 text-gray-600 max-w-[140px] truncate">{item.author || '-'}</td>
                <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-gray-100 text-gray-600">{item.category}</span></td>
                <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold ${item.visibility === 'Public' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>{item.visibility}</span></td>
                <td className="px-4 py-3 max-w-[160px] truncate">
                  {item.url ? <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-[#1A3C2E] underline text-xs">{item.url.slice(0, 40)}{item.url.length > 40 ? '…' : ''}</a> : <span className="text-gray-400 text-xs">—</span>}
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button onClick={() => startEdit(item)} className="px-3 py-1 rounded-lg text-xs font-semibold border border-gray-200 text-gray-600 hover:bg-gray-100 transition">Edit</button>
                    <button onClick={() => handleDelete(item.id, item.title)} className="px-3 py-1 rounded-lg text-xs font-semibold border border-red-200 text-red-600 hover:bg-red-50 transition">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button onClick={load} disabled={loading} className="mt-3 text-xs font-mono text-[#1A3C2E] hover:underline disabled:opacity-50">{loading ? 'Refreshing…' : 'Refresh list'}</button>
    </div>
  )
}

// ── AccountSettings component ─────────────────────────────────────────────────
function AccountSettings({ adminEmail, onPhotoChange }) {
  const [photoUrl, setPhotoUrl] = useState('')
  const [phone, setPhone]       = useState('')
  const [status, setStatus]     = useState('')
  const [statusType, setStatusType] = useState('idle')
  const [loading, setLoading]   = useState(true)

  // Load existing admin record
  useEffect(() => {
    if (!adminEmail) return
    sbRequest(`admins?login_email=eq.${encodeURIComponent(adminEmail)}&select=photo_url,phone&limit=1`)
      .then((rows) => {
        if (rows && rows[0]) {
          setPhotoUrl(rows[0].photo_url || '')
          setPhone(rows[0].phone || '')
          if (rows[0].photo_url) onPhotoChange?.(rows[0].photo_url)
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [adminEmail])

  const handleSave = async () => {
    setStatus('Saving…'); setStatusType('idle')
    try {
      await sbRequest(
        `admins?login_email=eq.${encodeURIComponent(adminEmail)}`,
        { method: 'PATCH', body: { phone: phone.trim() || null }, prefer: 'return=minimal' }
      )
      setStatus('Saved!'); setStatusType('ok')
      setTimeout(() => setStatus(''), 2500)
    } catch (err) {
      setStatus(err.message || 'Save failed'); setStatusType('error')
    }
  }

  const handlePhotoChange = async (url) => {
    setPhotoUrl(url)
    onPhotoChange?.(url)
    try {
      await sbRequest(
        `admins?login_email=eq.${encodeURIComponent(adminEmail)}`,
        { method: 'PATCH', body: { photo_url: url }, prefer: 'return=minimal' }
      )
    } catch (err) {
      console.error('[AccountSettings] photo save error:', err)
    }
  }

  const inputCls = 'w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A3C2E]'

  if (loading) return <p className="text-sm text-gray-400">Loading…</p>

  return (
    <div className="max-w-lg">
      <h2 className="text-base font-bold text-gray-800 mb-6">Account Settings</h2>

      {/* Profile photo */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-4">
        <p className="text-sm font-semibold text-gray-700 mb-1">Profile Photo</p>
        <p className="text-xs text-gray-400 mb-3">Profile photo URL (paste a direct image link)</p>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-500 font-bold text-lg flex-shrink-0 select-none">
            {photoUrl
              ? <img src={photoUrl} alt="preview" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none' }} />
              : <span>{adminEmail ? adminEmail[0].toUpperCase() : '?'}</span>
            }
          </div>
          <input
            type="url"
            value={photoUrl}
            onChange={(e) => { setPhotoUrl(e.target.value); handlePhotoChange(e.target.value) }}
            placeholder="https://example.com/your-photo.jpg"
            className={inputCls}
          />
        </div>
      </div>

      {/* Phone for 2FA */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-4">
        <p className="text-sm font-semibold text-gray-700 mb-1">Phone number for 2FA verification</p>
        <p className="text-xs text-gray-400 mb-3">Format: +250XXXXXXXXX (Rwanda)</p>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+250XXXXXXXXX"
          className={inputCls}
        />
      </div>

      {status && (
        <div className={`mb-4 px-4 py-2 rounded-lg text-sm font-medium ${statusType === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : statusType === 'ok' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-gray-50 text-gray-600 border border-gray-200'}`}>
          {status}
        </div>
      )}

      <button
        onClick={handleSave}
        className="px-6 py-2.5 rounded-xl text-sm font-bold text-white transition"
        style={{ background: '#1A3C2E' }}
        onMouseEnter={(e) => e.currentTarget.style.background = '#143024'}
        onMouseLeave={(e) => e.currentTarget.style.background = '#1A3C2E'}
      >
        Save Settings
      </button>
    </div>
  )
}

// ── Sidebar nav items ─────────────────────────────────────────────────────────
const SIDEBAR_ITEMS = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'data',      label: 'Data' },
  { key: 'library',   label: 'Library' },
  { key: 'activity',  label: 'Activity Log' },
  { key: 'account',   label: 'Account' },
]

// ── Main Admin component ──────────────────────────────────────────────────────
const API = import.meta.env.VITE_API_URL || 'http://localhost:3001'

export default function Admin() {
  const { isAdmin, adminEmail, login, logout } = useAdmin()

  // Login form state
  const [step, setStep]           = useState('credentials') // 'credentials' | 'register' | 'otp'
  const [email, setEmail]         = useState('')
  const [password, setPassword]   = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [personalEmail, setPersonalEmail] = useState('')
  const [otp, setOtp]             = useState('')
  const [otpPhoneLast4, setOtpPhoneLast4] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)

  // Dashboard state
  const [sidebarSection, setSidebarSection] = useState('dashboard')
  const [hiddenTabs, setHiddenTabs]         = useState(() => {
    try { return JSON.parse(localStorage.getItem(HIDDEN_TABS_KEY) || '[]') } catch { return [] }
  })
  const [adminPhoto, setAdminPhoto] = useState('')

  // ── Step 1: send OTP (or prompt first-time registration) ─────────────────
  const handleCredentials = async (e) => {
    e.preventDefault()
    setLoginError(''); setLoginLoading(true)
    try {
      const res = await fetch(`${API}/api/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Invalid credentials')
      if (data.needsRegistration) {
        setStep('register')
      } else {
        setOtpPhoneLast4(data.phoneLast4 || '')
        setStep('otp')
      }
    } catch (err) {
      setLoginError(err.message || 'Network error. Is the backend server running?')
    } finally {
      setLoginLoading(false)
    }
  }

  // ── Step 1b: first-time registration ─────────────────────────────────────
  const handleRegister = async (e) => {
    e.preventDefault()
    setLoginError(''); setLoginLoading(true)
    try {
      const res = await fetch(`${API}/api/auth/register-contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, personalEmail }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Registration failed')
      setOtpPhoneLast4(data.phoneLast4 || '')
      setStep('otp')
    } catch (err) {
      setLoginError(err.message || 'Network error. Is the backend server running?')
    } finally {
      setLoginLoading(false)
    }
  }

  // ── Step 2: verify OTP ────────────────────────────────────────────────────
  const handleOtp = async (e) => {
    e.preventDefault()
    setLoginError(''); setLoginLoading(true)
    try {
      const res = await fetch(`${API}/api/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code: otp }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || data.error || 'Invalid OTP')
      const ok = await login(email, password)
      if (!ok) throw new Error('Session could not be created. Try again.')
    } catch (err) {
      setLoginError(err.message || 'Verification failed')
    } finally {
      setLoginLoading(false)
    }
  }

  // ── Login screens ─────────────────────────────────────────────────────────
  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F4EF] px-4 py-12">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 w-full max-w-md p-8">
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-[#1A3C2E] rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-lg">G</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
            <p className="text-sm text-gray-500 mt-1">The Guard Family Foundation</p>
          </div>

          {step === 'credentials' && (
            <form onSubmit={handleCredentials} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="theguardadmin@gmail.com" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A3C2E]" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A3C2E]"
                    style={{ paddingRight: '40px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: '#666' }}
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>
              {loginError && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{loginError}</p>}
              <button type="submit" disabled={loginLoading} className="w-full bg-[#1A3C2E] text-white py-2.5 rounded-lg font-semibold text-sm hover:bg-[#163827] disabled:opacity-60 transition">
                {loginLoading ? 'Sending code…' : 'Continue'}
              </button>
            </form>
          )}

          {step === 'register' && (
            <form onSubmit={handleRegister} className="space-y-4">
              <p className="text-sm text-gray-600 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                First login — enter a personal email to receive verification codes.
              </p>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Personal Email *</label>
                <input type="email" required value={personalEmail} onChange={(e) => setPersonalEmail(e.target.value)} placeholder="yourname@gmail.com" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A3C2E]" />
              </div>
              {loginError && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{loginError}</p>}
              <button type="submit" disabled={loginLoading} className="w-full bg-[#1A3C2E] text-white py-2.5 rounded-lg font-semibold text-sm hover:bg-[#163827] disabled:opacity-60 transition">
                {loginLoading ? 'Saving…' : 'Save & Send Code'}
              </button>
              <button type="button" onClick={() => { setStep('credentials'); setLoginError('') }} className="w-full text-sm text-gray-500 hover:text-gray-700 transition">← Back</button>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleOtp} className="space-y-4">
              <p className="text-sm text-gray-600 bg-blue-50 border border-blue-200 rounded-lg px-3 py-2">
                {otpPhoneLast4
                  ? <>A 6-digit code was sent to your email and phone number ending in <strong>{otpPhoneLast4}</strong>.</>
                  : 'A 6-digit code was sent to your registered email.'
                }
              </p>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">One-Time Code</label>
                <input type="text" required value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="123456" maxLength={6} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A3C2E] tracking-widest text-center text-lg" />
              </div>
              {loginError && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{loginError}</p>}
              <button type="submit" disabled={loginLoading} className="w-full bg-[#1A3C2E] text-white py-2.5 rounded-lg font-semibold text-sm hover:bg-[#163827] disabled:opacity-60 transition">
                {loginLoading ? 'Verifying…' : 'Verify & Login'}
              </button>
              <button type="button" onClick={() => { setStep('credentials'); setOtp(''); setLoginError('') }} className="w-full text-sm text-gray-500 hover:text-gray-700 transition">← Back</button>
            </form>
          )}
        </div>
      </div>
    )
  }

  // ── Dashboard layout ──────────────────────────────────────────────────────
  return (
    <div className="min-h-screen flex bg-[#F7F4EF]">
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 bg-[#1A3C2E] text-white flex flex-col min-h-screen">
        <div className="px-5 py-6 border-b border-white/10">
          <p className="text-xs font-mono text-white/50 uppercase tracking-widest mb-1">Admin Panel</p>
          <div className="flex items-center gap-2 mt-1">
            <div className="w-8 h-8 rounded-full overflow-hidden bg-white/20 flex items-center justify-center flex-shrink-0 text-xs font-bold text-white select-none">
              {adminPhoto
                ? <img src={adminPhoto} alt="avatar" className="w-full h-full object-cover" />
                : <span>{adminEmail ? adminEmail[0].toUpperCase() : '?'}</span>
              }
            </div>
            <p className="text-sm font-bold text-white truncate">{adminEmail}</p>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {SIDEBAR_ITEMS.map((item) => (
            <button key={item.key} onClick={() => setSidebarSection(item.key)} className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition ${sidebarSection === item.key ? 'bg-white/20 text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="px-3 pb-4 space-y-2">
          <a href="/" target="_blank" rel="noreferrer" className="block w-full text-center px-4 py-2 rounded-xl text-xs font-medium text-white/70 bg-white/10 hover:bg-white/20 transition">View Website ↗</a>
          <button onClick={logout} className="w-full px-4 py-2 rounded-xl text-xs font-medium text-red-300 bg-red-500/10 hover:bg-red-500/20 transition">Logout</button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <header className="bg-white border-b border-gray-100 px-8 py-4">
          <h1 className="text-lg font-bold text-gray-900 capitalize">
            {SIDEBAR_ITEMS.find((i) => i.key === sidebarSection)?.label || sidebarSection}
          </h1>
        </header>
        <div className="px-8 py-8">
          {sidebarSection === 'dashboard' && <Dashboard hiddenTabs={hiddenTabs} onHiddenTabsChange={setHiddenTabs} />}
          {sidebarSection === 'data'      && <DataManager hiddenTabs={hiddenTabs} />}
          {sidebarSection === 'library'   && <LibraryManager />}
          {sidebarSection === 'activity'  && <ActivityLog />}
          {sidebarSection === 'account'   && <AccountSettings adminEmail={adminEmail} onPhotoChange={setAdminPhoto} />}
        </div>
      </main>
    </div>
  )
}
