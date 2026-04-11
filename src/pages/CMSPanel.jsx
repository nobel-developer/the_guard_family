import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Settings, ChevronRight, ExternalLink, LogOut, RefreshCw } from 'lucide-react'
import { useAdmin } from '../contexts/AdminContext'
import CMSContent, { CMS_TABS } from '../components/admin/CMSContent'

// ── Standalone CMS page at /admin/cms ────────────────────────────────────────
// Auth: requires isSuperAdmin from AdminContext (iguynobel@gmail.com).
// Wraps the shared CMSContent component with its own sidebar + login screen.

export default function CMSPanel() {
  const { isSuperAdmin, adminEmail, logout, login } = useAdmin()
  const navigate = useNavigate()

  const [loginForm, setLoginForm]   = useState({ email: '', password: '' })
  const [loginError, setLoginError] = useState('')
  const [activeTab, setActiveTab]   = useState('site')

  const handleLogin = (e) => {
    e.preventDefault()
    const ok = login(loginForm.email, loginForm.password)
    if (!ok) setLoginError('Invalid credentials. Only the Super Admin can access the CMS.')
  }

  // ── Login screen ─────────────────────────────────────────────────────────
  if (!isSuperAdmin) {
    return (
      <div className="min-h-screen bg-[#F7F4EF] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 w-full max-w-md p-8">
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-[#1A3C2E] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Settings className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Super Admin CMS</h1>
            <p className="text-sm text-gray-500 mt-1">The Guard Family Foundation</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
              <input
                type="email" required
                value={loginForm.email}
                onChange={(e) => setLoginForm((p) => ({ ...p, email: e.target.value }))}
                placeholder="iguynobel@gmail.com"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A3C2E]"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
              <input
                type="password" required
                value={loginForm.password}
                onChange={(e) => setLoginForm((p) => ({ ...p, password: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A3C2E]"
              />
            </div>
            {loginError && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {loginError}
              </p>
            )}
            <button
              type="submit"
              className="w-full bg-[#1A3C2E] text-white py-2.5 rounded-lg font-semibold text-sm hover:bg-[#163827] transition"
            >
              Access CMS
            </button>
          </form>

          <p className="text-center text-xs text-gray-400 mt-6">
            <Link to="/admin" className="underline hover:text-gray-600">← Back to Admin Panel</Link>
          </p>
        </div>
      </div>
    )
  }

  // ── Dashboard ─────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#F7F4EF] flex">
      {/* Sidebar */}
      <aside className="w-60 bg-[#0A1628] text-white flex-shrink-0 flex flex-col fixed left-0 top-0 bottom-0 z-40 overflow-y-auto">
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-7 h-7 bg-[#1A3C2E] rounded-lg flex items-center justify-center">
              <Settings size={14} className="text-white" />
            </div>
            <span className="font-bold text-sm">CMS Panel</span>
          </div>
          <p className="text-xs text-gray-400 truncate">{adminEmail}</p>
        </div>

        <nav className="flex-1 p-3 space-y-0.5">
          {CMS_TABS.map(({ key, icon: Icon, label }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition text-left ${
                activeTab === key
                  ? 'bg-[#1A3C2E] text-white'
                  : 'text-gray-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon size={15} />
              {label}
              {activeTab === key && <ChevronRight size={13} className="ml-auto" />}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-1.5">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="w-full flex items-center gap-2 px-3 py-2 text-xs text-gray-300 bg-white/10 rounded-lg hover:bg-white/20 transition"
          >
            <ExternalLink size={12} /> View Website
          </a>
          <button
            onClick={() => { logout(); navigate('/') }}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-300 bg-red-500/10 rounded-lg hover:bg-red-500/20 transition"
          >
            <LogOut size={12} /> Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="ml-60 flex-1 p-6">
        <div className="mb-4">
          <h1 className="text-lg font-bold text-gray-900">
            {CMS_TABS.find((t) => t.key === activeTab)?.label}
          </h1>
        </div>

        <CMSContent activeTab={activeTab} onTabChange={setActiveTab} />
      </main>
    </div>
  )
}
