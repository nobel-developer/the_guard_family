import React, { useState, useEffect } from 'react'
import { Users, Shield, Activity, Clock, Plus, Edit3, Trash2, Mail, ToggleRight, Download, Filter, X, Eye, EyeOff, ChevronDown, ChevronUp } from 'lucide-react'
import AvatarUpload from '../components/AvatarUpload'

// ── API helpers ───────────────────────────────────────────────────────────────
const API = import.meta.env.VITE_API_URL || 'http://localhost:3001'
const SUPER_ADMIN_EMAIL = 'iguynobel@gmail.com'

async function apiCall(endpoint, opts = {}) {
  const { method = 'GET', body } = opts
  const res = await fetch(`${API}/api/superadmin${endpoint}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      'x-admin-email': SUPER_ADMIN_EMAIL,
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error || `HTTP ${res.status}`)
  }
  return res.json()
}

// ── Temp password generator ───────────────────────────────────────────────────
function generateTempPassword() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789'
  let pw = ''
  for (let i = 0; i < 12; i++) pw += chars[Math.floor(Math.random() * chars.length)]
  return pw
}

// ── Status Badge ──────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const colors = {
    active: 'bg-green-100 text-green-800 border-green-200',
    suspended: 'bg-red-100 text-red-800 border-red-200'
  }
  const cfg = colors[status] || 'bg-gray-100 text-gray-800 border-gray-200'
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold border ${cfg}`}>
      {status}
    </span>
  )
}

// ── Role Badge ────────────────────────────────────────────────────────────────
function RoleBadge({ role }) {
  const cfg = role === 'superadmin' 
    ? 'bg-purple-100 text-purple-800 border-purple-200' 
    : 'bg-blue-100 text-blue-800 border-blue-200'
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold border ${cfg}`}>
      {role.replace('superadmin','SuperAdmin')}
    </span>
  )
}

// ── AdminCard with expandable permissions ──────────────────────────────────────
function AdminCard({ admin, index, onEdit, onSuspend, onDelete, onSavePermissions, isSelf, expandedId, setExpandedId }) {
  const isExpanded = expandedId === index
  const [localPerms, setLocalPerms] = React.useState(admin.permissions || {})
  const [savingPerms, setSavingPerms] = React.useState(false)
  const permissions = localPerms
  const pagePerms = Object.keys(permissions).filter(k => !k.startsWith('can_') && k !== '*').length
  const actionPerms = Object.keys(permissions).filter(k => k.startsWith('can_')).length

  const PAGE_PERMS = [
    'home', 'about', 'organisation', 'team', 'programs', 'projects', 'scholarship', 'newsletter', 
    'gallery', 'library', 'opportunities', 'volunteer', 'joinus', 'donate', 'contact', 'impact', 
    'faq', 'footer'
  ]
  const ACTION_PERMS = [
    'can_add_items', 'can_delete_items', 'can_reorder_items', 'can_upload_images', 
    'can_edit_hero', 'can_publish_content', 'can_view_logs', 'can_export_data'
  ]

  const toggleExpanded = () => setExpandedId(isExpanded ? null : index)
  const togglePerm = (key) => {
    setLocalPerms(prev => ({ ...prev, [key]: !(prev[key] ?? false) }))
  }
  const handleSavePerms = async () => {
    setSavingPerms(true)
    try {
      await onSavePermissions(admin, localPerms)
    } finally {
      setSavingPerms(false)
    }
  }

  return (
    <div className="group bg-white border border-gray-200 hover:border-gray-300 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
      {/* Header */}
      <div className="flex items-start gap-4 mb-4">
        <AvatarUpload 
          bucket="admin-avatars" 
          path={`${admin.login_email.replace('@','_at_')}/`}
          size={56}
          initials={(admin.full_name || admin.login_email || 'AD').slice(0,2).toUpperCase()}
          className="flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <h4 className="text-lg font-bold text-gray-900 truncate">{admin.full_name || admin.login_email}</h4>
          <p className="text-sm text-gray-500 truncate">{admin.login_email}</p>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <RoleBadge role={admin.role} />
            <StatusBadge status={admin.status || 'active'} />
            {admin.last_login && (
              <span className="text-xs text-gray-400">
                <Clock size={12} className="inline mr-0.5" />
                {new Date(admin.last_login).toLocaleDateString()}
              </span>
            )}
            <span className="text-xs text-gray-400">#{index + 1}</span>
          </div>
        </div>
        <div className="flex items-center gap-1 ml-auto flex-shrink-0">
          <button 
            onClick={() => onEdit(admin)} 
            className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-sea-green transition group-hover:opacity-100 opacity-70"
            title="Edit profile"
          >
            <Edit3 size={16} />
          </button>
          <button 
            onClick={() => onSuspend(admin)} 
            className="p-1.5 rounded-lg text-amber-600 hover:bg-amber-50 transition group-hover:opacity-100 opacity-70"
            title={admin.status === 'active' ? 'Suspend' : 'Reactivate'}
          >
            <ToggleRight size={16} />
          </button>
          {!isSelf && (
            <button 
              onClick={() => onDelete(admin)} 
              className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition group-hover:opacity-100 opacity-70"
              title="Delete admin"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Permissions Summary */}
      <div className="mb-4 p-3 bg-gray-50 rounded-xl border border-gray-100">
        <button 
          onClick={toggleExpanded}
          className="w-full text-left flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 transition"
        >
          <div className="flex items-center gap-4">
            <Shield size={18} className="text-gray-500 flex-shrink-0" />
            <span className="font-semibold text-gray-900">Permissions</span>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">
              {pagePerms} pages · {actionPerms} actions
            </span>
          </div>
          {isExpanded ? <ChevronUp size={20} className="text-gray-500" /> : <ChevronDown size={20} className="text-gray-500" />}
        </button>

        {isExpanded && (
          <div className="mt-3 p-3 bg-white border border-gray-100 rounded-xl">
            {admin.role === 'superadmin' ? (
              <p className="text-sm text-purple-700 bg-purple-50 px-3 py-2 rounded-lg">SuperAdmin has full access to all sections.</p>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {/* Page Permissions */}
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 px-1">Page Permissions</p>
                    {PAGE_PERMS.map((key) => (
                      <PermissionToggle
                        key={key}
                        checked={permissions[key] ?? false}
                        onChange={() => togglePerm(key)}
                        label={key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' ')}
                      />
                    ))}
                  </div>
                  {/* Action Permissions */}
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 px-1">Action Permissions</p>
                    {ACTION_PERMS.map((key) => (
                      <PermissionToggle
                        key={key}
                        checked={permissions[key] ?? false}
                        onChange={() => togglePerm(key)}
                        label={key.replace('can_', '').replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      />
                    ))}
                  </div>
                </div>
                <div className="mt-3 flex justify-end gap-2 border-t border-gray-100 pt-3">
                  <button
                    onClick={() => setLocalPerms(admin.permissions || {})}
                    className="px-3 py-1.5 text-xs border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition"
                  >
                    Reset
                  </button>
                  <button
                    onClick={handleSavePerms}
                    disabled={savingPerms}
                    className="px-4 py-1.5 text-xs bg-sea-green text-white rounded-lg hover:bg-sea-green-dark transition font-semibold disabled:opacity-60"
                  >
                    {savingPerms ? 'Saving…' : 'Save Permissions'}
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3 text-xs bg-gray-50 p-3 rounded-xl border border-gray-100">
        <div className="flex items-center gap-1">
          <Activity size={14} className="text-gray-400" />
          <span>Actions this week:</span> <span className="font-semibold text-gray-900 ml-auto">23</span>
        </div>
        <div className="flex items-center gap-1">
          <Mail size={14} className="text-gray-400" />
          <span>Last login:</span> <span className="font-semibold text-gray-900 ml-auto">{admin.last_login ? new Date(admin.last_login).toLocaleDateString() : 'Never'}</span>
        </div>
      </div>
    </div>
  )
}

// ── Permission Toggle Component ────────────────────────────────────────────────
function PermissionToggle({ checked, onChange, label }) {
  return (
    <label className="flex items-center gap-3 p-2 -m-2 rounded-lg cursor-pointer hover:bg-gray-50 transition group">
      <div className="relative flex-shrink-0">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="w-4 h-4 rounded border-2 border-gray-300 text-sea-green focus:ring-sea-green focus:ring-1"
        />
        <div className="absolute -inset-1 pointer-events-none rounded-md" aria-hidden="true" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium text-gray-900 truncate">{label}</div>
      </div>
    </label>
  )
}

// ── SECTION 1: Admin Accounts ─────────────────────────────────────────────────
function AdminAccounts() {
  const [admins, setAdmins] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingAdmin, setEditingAdmin] = useState(null)
  const [expandedId, setExpandedId] = useState(null)

  useEffect(() => {
    loadAdmins()
  }, [])

  const loadAdmins = async () => {
    setLoading(true)
    try {
      const { data } = await apiCall('/admins')
      setAdmins(data || [])
    } catch (err) {
      console.error('Load admins failed:', err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleAddAdmin = async (formData) => {
    try {
      await apiCall('/admins', {
        method: 'POST',
        body: {
          full_name: formData.name,
          email: formData.email,
          password: formData.tempPassword,
          role: formData.role,
          send_invite: false,
        },
      })
      setShowAddModal(false)
      loadAdmins()
    } catch (err) {
      alert(`Failed to create admin: ${err.message}`)
      console.error('Add admin failed:', err.message)
    }
  }

  const handleSuspendToggle = async (admin) => {
    const newStatus = admin.status === 'active' ? 'suspended' : 'active'
    try {
      await apiCall(`/admins/${admin.id}`, {
        method: 'PATCH',
        body: { status: newStatus },
      })
      loadAdmins()
    } catch (err) {
      alert(`Failed to update status: ${err.message}`)
      console.error('Status toggle failed:', err.message)
    }
  }

  const handleDelete = async (admin) => {
    if (!confirm(`Delete ${admin.full_name || admin.login_email}? This cannot be undone.`)) return
    try {
      await apiCall(`/admins/${admin.id}`, { method: 'DELETE' })
      loadAdmins()
    } catch (err) {
      alert(`Failed to delete admin: ${err.message}`)
      console.error('Delete failed:', err.message)
    }
  }

  const handleSavePermissions = async (admin, permissions) => {
    try {
      await apiCall(`/admins/${admin.id}`, {
        method: 'PATCH',
        body: { permissions },
      })
      loadAdmins()
    } catch (err) {
      alert(`Failed to save permissions: ${err.message}`)
      console.error('Save permissions failed:', err.message)
    }
  }

  const currentSuperAdminEmail = 'iguynobel@gmail.com'

  if (loading) {
    return <div className="flex items-center justify-center py-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sea-green"></div></div>
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Users size={32} className="text-sea-green" />
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Admin Accounts</h2>
            <p className="text-sm text-gray-500">{admins.length} admin{admins.length !== 1 ? 's' : ''}</p>
          </div>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-sea-green hover:bg-sea-green-dark text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
        >
          <Plus size={18} />
          Add New Admin
        </button>
      </div>

      {admins.length === 0 ? (
        <div className="border-2 border-dashed border-gray-200 rounded-3xl p-12 text-center">
          <Users size={64} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">No admins yet</h3>
          <p className="text-gray-500 mb-6 max-w-md mx-auto">Create your first admin account to manage the system.</p>
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-sea-green hover:bg-sea-green-dark text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all"
          >
            Create First Admin
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {admins.map((admin, index) => (
            <AdminCard
              key={admin.id || admin.login_email}
              admin={admin}
              index={index}
              onEdit={setEditingAdmin}
              onSuspend={handleSuspendToggle}
              onDelete={handleDelete}
              onSavePermissions={handleSavePermissions}
              isSelf={admin.login_email === currentSuperAdminEmail}
              expandedId={expandedId}
              setExpandedId={setExpandedId}
            />
          ))}
        </div>
      )}

      {/* Modals */}
      {showAddModal && (
        <AdminFormModal
          admin={null}
          onSave={handleAddAdmin}
          onClose={() => setShowAddModal(false)}
        />
      )}
      {editingAdmin && (
        <AdminFormModal
          admin={editingAdmin}
          tempPassword={''}
          onSave={async (data) => {
            try {
              await apiCall(`/admins/${editingAdmin.id}`, {
                method: 'PATCH',
                body: { full_name: data.name, role: data.role },
              })
              setEditingAdmin(null)
              loadAdmins()
            } catch (err) {
              alert(`Failed to update admin: ${err.message}`)
            }
          }}
          onClose={() => setEditingAdmin(null)}
        />
      )}
    </div>
  )
}

// ── Admin Form Modal ──────────────────────────────────────────────────────────
function AdminFormModal({ admin, tempPassword: initialTempPw, onSave, onClose }) {
  const [formData, setFormData] = useState({
    name: admin?.full_name || '',
    email: admin?.login_email || '',
    role: admin?.role || 'admin',
  })
  const [tempPassword, setTempPassword] = useState(initialTempPw || generateTempPassword())

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({ ...formData, tempPassword })
  }

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-900">
            {admin ? 'Edit Admin' : 'New Admin'}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1 transition">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sea-green focus:border-transparent"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sea-green focus:border-transparent"
              placeholder="admin@example.com"
            />
          </div>

          {!admin && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Temporary Password *</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tempPassword}
                  readOnly
                  className="flex-1 px-3 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-sm font-mono tracking-widest"
                />
                <button
                  type="button"
                  onClick={() => setTempPassword(generateTempPassword())}
                  className="px-3 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition font-mono text-xs"
                >
                  Regen
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-1">User must change password on first login</p>
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Role *</label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({...formData, role: e.target.value})}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sea-green focus:border-transparent"
            >
              <option value="admin">General Admin</option>
              <option value="superadmin">SuperAdmin</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 border border-gray-300 rounded-xl text-gray-700 font-semibold hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 bg-sea-green text-white rounded-xl font-semibold hover:bg-sea-green-dark transition shadow-sm hover:shadow-md"
            >
              {admin ? 'Update Admin' : 'Create Admin'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ── SECTION 2: Permissions (placeholder for now) ──────────────────────────────
function PermissionsControl() {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
      <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
        <Shield size={24} className="text-gray-400" />
        Permissions Control
      </h2>
      <p className="text-sm text-gray-500 mb-6">Click "Edit" on any admin card above to manage their specific page and action permissions.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
        <div>
          <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wide">Page Permissions</h3>
          <ul className="text-xs space-y-1 text-gray-600">
            {[
              'Home', 'About', 'Team', 'Programs', 'Scholarships', 'Library',
              'Volunteer', 'Donate', 'Contact', 'Impact', 'FAQ'
            ].map((page) => (
              <li key={page} className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-gray-300 rounded flex-shrink-0" />
                <span>{page} Page</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wide">Action Permissions</h3>
          <ul className="text-xs space-y-1 text-gray-600">
            {[
              'Add Items', 'Delete Items', 'Reorder Items', 'Upload Images',
              'Edit Hero Sections', 'Publish Content', 'View Logs', 'Export Data'
            ].map((action) => (
              <li key={action} className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-gray-300 rounded flex-shrink-0" />
                <span>{action}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

// ── SECTION 3: Activity Log ───────────────────────────────────────────────────
function ActivityLogSection() {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [filterEmail, setFilterEmail] = useState('')
  const [filterAction, setFilterAction] = useState('')
  const [clearing, setClearing] = useState(false)

  const loadLogs = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (filterEmail) params.set('admin_email', filterEmail)
      if (filterAction) params.set('action', filterAction)
      const { data } = await apiCall(`/activity?${params.toString()}`)
      setLogs(data || [])
    } catch (err) {
      console.error('Load activity failed:', err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadLogs() }, [filterEmail, filterAction])

  const handleClearOld = async () => {
    if (!confirm('Clear all activity logs older than 90 days?')) return
    setClearing(true)
    try {
      await apiCall('/activity', { method: 'DELETE' })
      loadLogs()
    } catch (err) {
      alert(`Failed to clear logs: ${err.message}`)
    } finally {
      setClearing(false)
    }
  }

  const exportCSV = () => {
    if (!logs.length) return
    const headers = ['timestamp', 'admin_email', 'action', 'section', 'status']
    const rows = logs.map(l => headers.map(h => JSON.stringify(l[h] ?? '')).join(','))
    const csv = [headers.join(','), ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'activity_log.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  const ACTION_COLORS = {
    cms_save: 'bg-blue-100 text-blue-800',
    cms_bulk_save: 'bg-blue-100 text-blue-800',
    cms_delete: 'bg-red-100 text-red-800',
    login: 'bg-green-100 text-green-800',
    logout: 'bg-gray-100 text-gray-700',
    admin_create: 'bg-purple-100 text-purple-800',
    admin_delete: 'bg-red-100 text-red-800',
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-3">
          <Activity size={24} className="text-gray-400" />
          Activity Log
        </h2>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={handleClearOld}
            disabled={clearing}
            className="px-3 py-1.5 bg-red-50 text-red-700 border border-red-200 rounded-lg text-xs font-semibold hover:bg-red-100 transition disabled:opacity-60"
          >
            {clearing ? 'Clearing…' : 'Clear Old (>90d)'}
          </button>
          <button
            onClick={exportCSV}
            disabled={!logs.length}
            className="px-3 py-1.5 border border-gray-300 text-gray-700 rounded-lg text-xs font-semibold hover:bg-gray-50 transition disabled:opacity-40"
          >
            <Download size={13} className="inline mr-1" />Export CSV
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-4 flex-wrap">
        <input
          type="text"
          placeholder="Filter by email…"
          value={filterEmail}
          onChange={e => setFilterEmail(e.target.value)}
          className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-sea-green"
        />
        <select
          value={filterAction}
          onChange={e => setFilterAction(e.target.value)}
          className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-sea-green"
        >
          <option value="">All actions</option>
          <option value="cms_save">cms_save</option>
          <option value="cms_bulk_save">cms_bulk_save</option>
          <option value="cms_delete">cms_delete</option>
          <option value="login">login</option>
          <option value="logout">logout</option>
          <option value="admin_create">admin_create</option>
          <option value="admin_delete">admin_delete</option>
        </select>
      </div>

      {loading ? (
        <div className="flex justify-center py-8"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sea-green"></div></div>
      ) : logs.length === 0 ? (
        <div className="border-2 border-dashed border-gray-200 rounded-2xl p-10 text-center bg-gray-50">
          <Activity size={40} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-500 text-sm">No activity logs found.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Time</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Admin</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Action</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Section</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {logs.map((log, i) => (
                <tr key={log.id || i} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-3 text-xs text-gray-500 whitespace-nowrap">
                    {new Date(log.timestamp).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-700 truncate max-w-[160px]">{log.admin_email}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${ACTION_COLORS[log.action] || 'bg-gray-100 text-gray-700'}`}>
                      {log.action}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-600">{log.section || '—'}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${log.status === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {log.status || 'unknown'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

// ── SECTION 4: Session Control ────────────────────────────────────────────────
function SessionControlSection() {
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(true)
  const [signingOut, setSigningOut] = useState(null)
  const [timeout, setTimeout_] = useState(24)
  const [maxFailed, setMaxFailed] = useState(3)
  const [savingSettings, setSavingSettings] = useState(false)

  const loadSessions = async () => {
    setLoading(true)
    try {
      const { data } = await apiCall('/sessions')
      setSessions(data || [])
    } catch (err) {
      // sessions table may be empty or not yet set up — not fatal
      setSessions([])
      console.warn('Load sessions:', err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadSessions() }, [])

  const handleForceLogout = async (session) => {
    if (!confirm(`Force logout session for ${session.admin_email}?`)) return
    setSigningOut(session.id)
    try {
      await apiCall(`/sessions/${encodeURIComponent(session.admin_email)}/${session.id}/signout`, { method: 'POST' })
      loadSessions()
    } catch (err) {
      alert(`Failed: ${err.message}`)
    } finally {
      setSigningOut(null)
    }
  }

  const handleSaveSettings = async () => {
    setSavingSettings(true)
    try {
      await apiCall('/settings', {
        method: 'PATCH',
        body: { session_timeout_hours: timeout, max_failed_attempts: maxFailed, lockout_minutes: 30 },
      })
      alert('Settings saved.')
    } catch (err) {
      alert(`Failed to save settings: ${err.message}`)
    } finally {
      setSavingSettings(false)
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-3">
          <Clock size={24} className="text-gray-400" />
          Session Control
        </h2>
        <button
          onClick={loadSessions}
          className="px-3 py-1.5 border border-gray-300 text-gray-600 rounded-lg text-xs hover:bg-gray-50 transition"
        >
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-8"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sea-green"></div></div>
      ) : sessions.length === 0 ? (
        <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center bg-gray-50 mb-6">
          <Clock size={40} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-500 text-sm">No tracked sessions found. Sessions are populated after admin logins are recorded in the <code className="text-xs bg-gray-100 px-1 rounded">admins.sessions</code> column.</p>
        </div>
      ) : (
        <div className="space-y-2 mb-6">
          {sessions.map((session, i) => (
            <div key={session.id || i} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-xl">
              <div>
                <div className="font-semibold text-gray-900 text-sm">{session.admin_email}</div>
                <div className="text-xs text-gray-500">
                  {session.ip ? `IP: ${session.ip} · ` : ''}
                  Login: {session.loginAt ? new Date(session.loginAt).toLocaleString() : 'unknown'}
                </div>
              </div>
              <button
                onClick={() => handleForceLogout(session)}
                disabled={signingOut === session.id}
                className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold hover:bg-red-200 transition disabled:opacity-60"
              >
                {signingOut === session.id ? 'Logging out…' : 'Force Logout'}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Global Settings */}
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
        <h4 className="text-sm font-bold text-blue-900 mb-3">Global Auth Settings</h4>
        <div className="grid grid-cols-2 gap-4 mb-3">
          <div>
            <label className="block text-xs font-semibold text-blue-800 mb-1">Session Timeout (hours)</label>
            <select
              value={timeout}
              onChange={e => setTimeout_(Number(e.target.value))}
              className="w-full px-2 py-1.5 border border-blue-300 rounded-lg text-sm bg-white"
            >
              <option value={6}>6 hours</option>
              <option value={12}>12 hours</option>
              <option value={24}>24 hours</option>
              <option value={48}>48 hours</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-blue-800 mb-1">Max Failed Logins</label>
            <input
              type="number"
              min={1} max={10}
              value={maxFailed}
              onChange={e => setMaxFailed(Number(e.target.value))}
              className="w-full px-2 py-1.5 border border-blue-300 rounded-lg text-sm bg-white"
            />
          </div>
        </div>
        <button
          onClick={handleSaveSettings}
          disabled={savingSettings}
          className="px-4 py-2 bg-blue-700 text-white rounded-lg text-xs font-semibold hover:bg-blue-800 transition disabled:opacity-60"
        >
          {savingSettings ? 'Saving…' : 'Save Settings'}
        </button>
      </div>
    </div>
  )
}

// ── MAIN COMPONENT ────────────────────────────────────────────────────────────
export default function AdminManagement() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Users size={40} className="text-sea-green" />
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Management</h1>
          <p className="text-lg text-gray-600">Manage accounts, permissions, activity, and sessions</p>
        </div>
      </div>

      {/* Section 1: Admin Accounts */}
      <section className="bg-white border border-gray-200 rounded-3xl shadow-sm overflow-hidden">
        <AdminAccounts />
      </section>

      {/* Section 2: Permissions */}
      <section>
        <PermissionsControl />
      </section>

      {/* Section 3: Activity Log */}
      <section>
        <ActivityLogSection />
      </section>

      {/* Section 4: Session Control */}
      <section>
        <SessionControlSection />
      </section>
    </div>
  )
}

