import React, { useState, useEffect, useMemo, useId } from 'react'
import { sanitize } from '../lib/sanitize'
import { BookOpen, FileText, Lightbulb, Microscope, Scroll, Landmark, Download, ExternalLink, Search, X } from 'lucide-react'
import { useFeatureFlags } from '../hooks/useFeatureFlags'
import { useCMS } from '../hooks/useCMS'
import { useSEO } from '../hooks/useSEO'

// ── Categories ────────────────────────────────────────────────────────────────

const FILTERS = [
  { label: 'All', value: 'All' },
  { label: 'Academic Books', value: 'Academic' },
  { label: 'Science', value: 'Science' },
  { label: 'History', value: 'History' },
  { label: 'Political Books', value: 'Political' },
  { label: 'National Exam Papers', value: 'Exam Papers' },
  { label: 'Other Resources', value: 'Other' },
]

const CAT_META = {
  Academic: {
    bar: 'bg-blue-500',
    badge: 'bg-blue-50 text-blue-700',
    Icon: BookOpen,
    badgeLabel: 'Academic Books',
  },
  Science: {
    bar: 'bg-purple-500',
    badge: 'bg-purple-50 text-purple-700',
    Icon: Microscope,
    badgeLabel: 'Science',
  },
  History: {
    bar: 'bg-yellow-600',
    badge: 'bg-yellow-50 text-yellow-700',
    Icon: Scroll,
    badgeLabel: 'History',
  },
  Political: {
    bar: 'bg-rose-500',
    badge: 'bg-rose-50 text-rose-700',
    Icon: Landmark,
    badgeLabel: 'Political Books',
  },
  'Exam Papers': {
    bar: 'bg-sea-green',
    badge: 'bg-sea-green/10 text-sea-green',
    Icon: FileText,
    badgeLabel: 'Exam Papers',
  },
  Other: {
    bar: 'bg-[#C9974A]',
    badge: 'bg-amber-50 text-amber-700',
    Icon: Lightbulb,
    badgeLabel: 'Other Resources',
  },
}

function getCatMeta(category) {
  return (
    CAT_META[category] || {
      bar: 'bg-gray-400',
      badge: 'bg-gray-100 text-gray-600',
      Icon: FileText,
      badgeLabel: category || 'Resource',
    }
  )
}

// ── Fallback data (shown when Supabase returns empty) ─────────────────────────

const FALLBACK_ITEMS = [
  {
    id: 'fallback-1',
    title: 'Rwanda National Exam 2023 — Mathematics S6',
    author: 'Rwanda Education Board',
    category: 'Exam Papers',
    description:
      'Official 2023 national examination paper for Senior 6 Mathematics. Essential for S6 students revising for national exams and teachers preparing learners.',
    url: 'https://reb.rw/',
    visibility: 'Public',
  },
  {
    id: 'fallback-2',
    title: 'Introduction to Computer Science',
    author: 'Harvard University (CS50)',
    category: 'Academic',
    description:
      "A beginner-friendly introduction to programming and computational thinking, covering algorithms, web development, databases, and more. Harvard's most popular course — free for everyone.",
    url: 'https://cs50.harvard.edu/x/',
    visibility: 'Public',
  },
  {
    id: 'fallback-3',
    title: 'Youth Empowerment Toolkit',
    author: 'The Guard Family Foundation',
    category: 'Other',
    description:
      'Practical tools, frameworks, and exercises to help young people build confidence, set goals, and take ownership of their futures. Developed for Rwandan youth contexts.',
    url: null,
    visibility: 'Public',
  },
]

// ── Skeleton card ─────────────────────────────────────────────────────────────

function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-xl border border-gray-100 overflow-hidden" aria-hidden="true">
      <div className="h-1 bg-gray-200" />
      <div className="p-6 space-y-3">
        <div className="flex items-center justify-between">
          <div className="h-5 bg-gray-200 rounded-full w-28" />
          <div className="h-4 w-4 bg-gray-100 rounded" />
        </div>
        <div className="h-5 bg-gray-200 rounded w-4/5" />
        <div className="h-3 bg-gray-100 rounded w-2/5 mt-1" />
        <div className="space-y-2 pt-1">
          <div className="h-3 bg-gray-100 rounded" />
          <div className="h-3 bg-gray-100 rounded" />
          <div className="h-3 bg-gray-100 rounded w-4/5" />
        </div>
        <div className="h-9 bg-gray-200 rounded-full w-36 mt-4" />
      </div>
    </div>
  )
}

// ── Resource card ─────────────────────────────────────────────────────────────

function ResourceCard({ item }) {
  const { bar, badge, Icon, badgeLabel } = getCatMeta(item.category)
  const isPdf = Boolean(item.url?.toLowerCase().endsWith('.pdf'))
  const hasUrl = Boolean(item.url)

  return (
    <li className="flex flex-col rounded-xl border border-gray-200 bg-white overflow-hidden hover:border-[#C9974A]/60 hover:shadow-lg transition-all duration-200 group">
      {/* Category colour bar */}
      <div className={`h-1 flex-shrink-0 ${bar}`} aria-hidden="true" />

      <div className="p-6 flex flex-col flex-1">
        {/* Badge + icon */}
        <div className="flex items-center justify-between mb-3">
          <span
            className={`inline-block px-2.5 py-0.5 text-[10px] font-mono tracking-wider rounded-full font-semibold ${badge}`}
          >
            {badgeLabel}
          </span>
          <Icon size={14} className="text-gray-300 flex-shrink-0" aria-hidden="true" />
        </div>

        {/* Title */}
        <h2 className="font-bold text-gray-900 text-base leading-snug mb-1 group-hover:text-sea-green transition-colors">
          {item.title}
        </h2>

        {/* Author */}
        <p className="text-xs font-mono text-gray-400 mb-3">{item.author || 'Unknown'}</p>

        {/* Description */}
        <p className="text-sm text-gray-600 leading-relaxed flex-1 mb-5">
          {item.description || ''}
        </p>

        {/* Action button */}
        {hasUrl ? (
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${isPdf ? 'Download PDF' : 'View resource'}: ${item.title} (opens in new tab)`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono tracking-wider font-bold text-white transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#C9974A] self-start"
            style={{ backgroundColor: '#C9974A' }}
          >
            {isPdf ? (
              <Download size={12} aria-hidden="true" />
            ) : (
              <ExternalLink size={12} aria-hidden="true" />
            )}
            {isPdf ? 'Download PDF' : 'View Resource'}
          </a>
        ) : (
          <span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono tracking-wider font-bold border border-gray-200 text-gray-400 self-start cursor-default"
            aria-label="Resource coming soon"
          >
            Coming Soon
          </span>
        )}
      </div>
    </li>
  )
}

// ── Main page ─────────────────────────────────────────────────────────────────

export default function Library() {
  useSEO('Free Library | Guard Family Foundation', 'Access free educational books, guides, and resources curated by the Guard Family Foundation for youth in Rwanda.')
  const { isEnabled } = useFeatureFlags()
  const { data: cms } = useCMS('library')
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [hasSupabase, setHasSupabase] = useState(true)
  const [activeFilter, setActiveFilter] = useState('All')
  const [search, setSearch] = useState('')
  const searchId = useId()

  useEffect(() => {
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
    const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

    if (!supabaseUrl || !supabaseKey) {
      setHasSupabase(false)
      setLoading(false)
      setItems(FALLBACK_ITEMS)
      return
    }

    setHasSupabase(true)
    fetch(
      `${supabaseUrl}/rest/v1/library_items?select=*&visibility=eq.Public&order=created_at.desc`,
      {
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Accept: 'application/json',
        },
      }
    )
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data) => {
        setItems(data.length > 0 ? data : FALLBACK_ITEMS)
      })
      .catch(() => {
        setItems(FALLBACK_ITEMS)
      })
      .finally(() => setLoading(false))
  }, [])

  const libraryItems = useMemo(() => {
    if (!hasSupabase) return FALLBACK_ITEMS
    return items
  }, [items, hasSupabase])

  const filtered = useMemo(() => {
    let result = libraryItems
    if (activeFilter !== 'All') {
      result = result.filter((item) => item.category === activeFilter)
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        (item) =>
          item.title?.toLowerCase().includes(q) ||
          item.author?.toLowerCase().includes(q)
      )
    }
    return result
  }, [libraryItems, activeFilter, search])

  const hasActiveFilter = activeFilter !== 'All' || search.trim() !== ''

  const bgColor = cms?.bg_color || ''
  const bgImage = cms?.bg_image || ''
  const sectionEye = cms?.section_eye || 'FREE LIBRARY'
  const pageTitle = cms?.title || 'Free Library'
  const pageDesc = cms?.description || 'Academic resources for every student — freely shared.'
  const searchPlaceholder = cms?.search_placeholder || 'Search by title or author…'
  const footerNote = cms?.footer_note || 'All resources link to publicly available materials.'

  return (
    <div className="pt-16">
      <section
        className="py-20 px-5 min-h-[80vh] relative overflow-hidden"
        aria-labelledby="library-heading"
        style={bgColor ? { backgroundColor: bgColor } : {}}
      >
        {bgImage && (
          <div className="absolute inset-0 bg-cover bg-center pointer-events-none opacity-20"
            style={{ backgroundImage: `url(${bgImage})` }} />
        )}
        <div className="max-w-7xl mx-auto relative z-10">

          {/* ── Page header ─────────────────────────────────────────────────── */}
          <div className="mb-12">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-8 h-0.5 bg-sea-green" aria-hidden="true" />
              <span className="text-xs font-mono tracking-wider text-sea-green">{sectionEye}</span>
            </div>
            <h1 id="library-heading" className="text-5xl font-bold text-gray-900 mb-4">{pageTitle}</h1>
            <p className="text-lg text-gray-600 max-w-2xl prose max-w-none" dangerouslySetInnerHTML={{ __html: sanitize(pageDesc) }} />
          </div>

          {/* ── Search + filters ─────────────────────────────────────────────── */}
          <div className="mb-8 space-y-4">
            {/* Search bar */}
            <div className="relative max-w-md" role="search">
              <label htmlFor={searchId} className="sr-only">
                Search by title or author
              </label>
              <Search
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id={searchId}
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full pl-11 pr-10 py-3 border border-gray-300 rounded-full text-sm focus:outline-none focus:border-sea-green focus:ring-1 focus:ring-sea-green bg-[#fafafa]"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Category filter pills */}
            <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
              {FILTERS.map(({ label, value }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setActiveFilter(value)}
                  aria-pressed={activeFilter === value}
                  className={`px-4 py-1.5 rounded-full text-xs font-mono tracking-wider transition focus:outline-none focus:ring-2 focus:ring-sea-green focus:ring-offset-1 ${
                    activeFilter === value
                      ? 'bg-sea-green text-white'
                      : 'border border-gray-300 text-gray-600 hover:border-sea-green hover:text-sea-green bg-[#fafafa]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* ── Content area ─────────────────────────────────────────────────── */}

          {loading ? (
            /* Skeleton loading grid */
            <div>
              <div className="h-4 bg-gray-100 rounded w-28 mb-6 animate-pulse" />
              <ul
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                aria-label="Loading library resources"
                aria-busy="true"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <li key={n}>
                    <SkeletonCard />
                  </li>
                ))}
              </ul>
            </div>
          ) : filtered.length > 0 ? (
            /* Resource grid */
            <div>
              <p
                className="text-xs font-mono tracking-wider text-gray-400 mb-6"
                aria-live="polite"
                aria-atomic="true"
              >
                {filtered.length} resource{filtered.length !== 1 ? 's' : ''}
                {activeFilter !== 'All' && ` · ${FILTERS.find((f) => f.value === activeFilter)?.label}`}
                {search.trim() && ` · "${search.trim()}"`}
              </p>
              <ul
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                aria-label="Library resources"
              >
                {filtered.map((item) => (
                  <ResourceCard key={item.id} item={item} />
                ))}
              </ul>
            </div>
          ) : (
            /* Empty state */
            <div className="text-center py-20" role="status" aria-live="polite">
              <BookOpen
                size={48}
                className="mx-auto mb-4 text-gray-200"
                aria-hidden="true"
              />
              {hasActiveFilter ? (
                <>
                  <p className="text-gray-600 font-medium mb-1">No resources found</p>
                  <p className="text-sm text-gray-400 mb-5">
                    Try adjusting your search term or selecting a different category.
                  </p>
                  <button
                    type="button"
                    onClick={() => { setSearch(''); setActiveFilter('All') }}
                    className="text-sm font-mono tracking-wider text-sea-green hover:underline focus:outline-none"
                  >
                    Clear all filters
                  </button>
                </>
              ) : (
                <>
                  <p className="text-gray-700 font-medium mb-2">
                    Our library is growing — check back soon, or contact us to suggest resources.
                  </p>
                  <a
                    href="/contact"
                    className="text-sm font-mono tracking-wider text-sea-green hover:underline focus:outline-none"
                  >
                    Contact us →
                  </a>
                </>
              )}
            </div>
          )}

          {/* ── Footer note ──────────────────────────────────────────────────── */}
          {!loading && filtered.length > 0 && (
            <p className="mt-14 text-xs text-gray-400 text-center font-mono">
              {footerNote}{' '}
              <a href="/contact" className="underline hover:text-gray-600 transition">
                Let us know.
              </a>
            </p>
          )}

        </div>
      </section>
    </div>
  )
}
