/**
 * useCMS(section)
 *
 * Returns the CMS data for a given section from SiteContentContext.
 * The context fetches all rows on mount, polls every 30s, and refreshes
 * on tab focus and on 'cms-updated' events — so every component using
 * this hook automatically sees live CMS data without extra network calls.
 *
 * Returns { data, loading, error } where data is a flat { key: value } object.
 *
 * Usage:
 *   const { data: cms, loading } = useCMS('hero')
 *   const title = cms?.title1 || 'Fallback'
 */
import { useSiteContent } from '../contexts/SiteContentContext'

export function useCMS(section) {
  const { content, loading, loaded } = useSiteContent()
  return {
    data: section ? (content[section] || null) : null,
    loading,
    loaded,
    error: null,
  }
}
