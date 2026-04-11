/**
 * activityLog — tiny localStorage activity logger shared between Admin and SuperAdmin panels.
 *
 * Used in:
 *  - CMSContent.jsx  → logs every CMS save (tab name + section)
 *  - Admin.jsx       → logs login attempts
 *  - SuperAdmin.jsx  → logs login attempts
 *
 * Stored in localStorage['gff_activity_log'] so both panels running in the same
 * browser session can read/write the same log.
 */

const STORAGE_KEY = 'gff_activity_log'
const MAX_ENTRIES = 1000

/**
 * Log a single activity entry.
 * @param {{ action: string, details: string, user?: string, status?: 'success'|'error' }} entry
 */
export function logActivity({ action, details, user = 'unknown', status = 'success' }) {
  try {
    const logs = getLogs()
    logs.unshift({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: new Date().toISOString(),
      action,
      details: details || '',
      user,
      status,
    })
    if (logs.length > MAX_ENTRIES) logs.length = MAX_ENTRIES
    localStorage.setItem(STORAGE_KEY, JSON.stringify(logs))
  } catch {
    // Never throw — logging must be fire-and-forget
  }
}

/** Return all stored log entries (newest first). */
export function getLogs() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  } catch {
    return []
  }
}

/** Remove all log entries. */
export function clearLogs() {
  localStorage.removeItem(STORAGE_KEY)
}
