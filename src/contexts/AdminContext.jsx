import { createContext, useContext, useState, useEffect } from 'react'

const AdminContext = createContext()

// ── Credentials ──────────────────────────────────────────────────────────────
const ADMIN_CREDENTIALS = {
  email: 'theguardadmin@gmail.com',
  password: 'Theguardadmin2023@',
}

// Super admin has full CMS access
const SUPER_ADMIN_CREDENTIALS = {
  email: 'iguynobel@gmail.com',
  password: 'Superadmin2003%',
}

const ADMIN_STORAGE_KEY     = 'gff_admin_session'
const CMS_TOKEN_STORAGE_KEY = 'gff_cms_token'

// This token must match CMS_ADMIN_TOKEN in backend/.env
export const CMS_ADMIN_TOKEN = 'gff-cms-secure-2024'

// ── Provider ─────────────────────────────────────────────────────────────────
export function AdminProvider({ children }) {
  const [isAdmin, setIsAdmin]           = useState(false)
  const [isSuperAdmin, setIsSuperAdmin] = useState(false)
  const [adminEmail, setAdminEmail]     = useState(null)
  const [permissions, setPermissions]   = useState({})

  useEffect(() => {
    try {
      const stored = localStorage.getItem(ADMIN_STORAGE_KEY)
      if (stored) {
        const session = JSON.parse(stored)
        if (session?.role === 'admin' || session?.role === 'superadmin') {
          setIsAdmin(true)
          setIsSuperAdmin(session.role === 'superadmin')
          setAdminEmail(session.email)
          setPermissions(session.permissions || {})
        }
      }
    } catch {
      // ignore malformed session
    }
  }, [])

const login = async (email, password) => {
  const API = import.meta.env.VITE_API_URL || 'http://localhost:3001'

  const isSuper        = email === SUPER_ADMIN_CREDENTIALS.email && password === SUPER_ADMIN_CREDENTIALS.password
  const isRegularAdmin = email === ADMIN_CREDENTIALS.email        && password === ADMIN_CREDENTIALS.password

  if (!isSuper && !isRegularAdmin) return false

  const role = isSuper ? 'superadmin' : 'admin'

  // Try to load permissions from the DB; fall back to full access if the
  // admins table isn't set up yet or the CORS/network request fails.
  let permissions = { '*': true }
  try {
    const res = await fetch(`${API}/api/cms/profile`, {
      headers: {
        'x-cms-token':    CMS_ADMIN_TOKEN,
        'x-admin-email':  email,
      },
    })
    if (res.ok) {
      const profile = await res.json()
      if (profile?.permissions) permissions = profile.permissions
    }
  } catch (err) {
    console.warn('[ADMIN] Could not fetch permissions, using defaults:', err.message)
  }

  const session = { role, email, permissions, fetchedAt: Date.now() }
  localStorage.setItem(ADMIN_STORAGE_KEY,     JSON.stringify(session))
  localStorage.setItem(CMS_TOKEN_STORAGE_KEY, CMS_ADMIN_TOKEN)

  setIsAdmin(true)
  setIsSuperAdmin(role === 'superadmin')
  setAdminEmail(email)
  setPermissions(permissions)
  return true
}

  const logout = () => {
    setIsAdmin(false)
    setIsSuperAdmin(false)
    setAdminEmail(null)
    localStorage.removeItem(ADMIN_STORAGE_KEY)
    localStorage.removeItem(CMS_TOKEN_STORAGE_KEY)
  }

  return (
    <AdminContext.Provider value={{ isAdmin, isSuperAdmin, adminEmail, permissions, login, logout }}>
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const context = useContext(AdminContext)
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider')
  }
  return context
}
