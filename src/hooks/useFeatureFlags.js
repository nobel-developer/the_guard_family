/**
 * useFeatureFlags — fetches feature flags from Supabase and exposes isEnabled(key).
 *
 * Defaults to true (enabled) while loading so the site doesn't flash hidden content.
 * Refreshes automatically every 30 seconds so admin changes propagate without a page reload.
 */

import { useState, useEffect, useCallback } from 'react'

const SUPABASE_URL  = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_ANON = import.meta.env.VITE_SUPABASE_ANON_KEY

export function useFeatureFlags() {
  const [flags,  setFlags]  = useState({})
  const [loaded, setLoaded] = useState(false)

  const fetchFlags = useCallback(async () => {
    if (!SUPABASE_URL || !SUPABASE_ANON) {
      setLoaded(true)
      return
    }
    try {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/feature_flags?select=feature_key,enabled`,
        {
          headers: {
            apikey: SUPABASE_ANON,
            Authorization: `Bearer ${SUPABASE_ANON}`,
          },
        }
      )
      if (res.ok) {
        const data = await res.json()
        const map  = {}
        data.forEach((row) => { map[row.feature_key] = row.enabled })
        setFlags(map)
      }
    } catch {
      // Silently fail — defaults to all enabled
    }
    setLoaded(true)
  }, [])

  useEffect(() => {
    fetchFlags()
    const interval = setInterval(fetchFlags, 30_000)
    return () => clearInterval(interval)
  }, [fetchFlags])

  /**
   * isEnabled(key) — returns true if the flag is on or not yet loaded.
   * Defaults to true for unknown keys (fail open = show content).
   */
  const isEnabled = useCallback(
    (key) => {
      if (!loaded) return true          // show content while fetching
      if (!(key in flags)) return true  // unknown key → default on
      return flags[key] === true
    },
    [flags, loaded]
  )

  return { isEnabled, flags, loaded, refresh: fetchFlags }
}
