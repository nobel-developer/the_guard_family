import React from 'react'
import { Outlet } from 'react-router-dom'

/**
 * AdminLayout — completely isolated shell for /admin/* routes.
 * No public nav, footer, AI widget, language switcher, or any public component.
 * Auth state is handled entirely inside Admin.jsx (login screen vs. dashboard).
 */
export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Outlet />
    </div>
  )
}
