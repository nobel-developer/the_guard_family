import React from 'react'
import { Outlet } from 'react-router-dom'

/**
 * SuperAdminLayout — completely isolated shell for /superadmin/* routes.
 * No public nav, footer, AI widget, language switcher, or any public component.
 * Auth state is handled entirely inside SuperAdmin.jsx (login screen vs. dashboard).
 */
export default function SuperAdminLayout() {
  return (
    <div className="min-h-screen">
      <Outlet />
    </div>
  )
}
