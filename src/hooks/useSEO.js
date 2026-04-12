import { useEffect } from 'react'

/**
 * Sets document.title and the meta description for the current page.
 * Call this at the top of any page component.
 */
export function useSEO(title, description) {
  useEffect(() => {
    document.title = title
    let meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', description)
  }, [title, description])
}
