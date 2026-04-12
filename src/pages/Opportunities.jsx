import React, { useState, useEffect, useMemo } from 'react'
import { ExternalLink } from 'lucide-react'
import { sanitize } from '../lib/sanitize'
import { useCMS } from '../hooks/useCMS'
import { useSEO } from '../hooks/useSEO'

// ── Filter tabs ────────────────────────────────────────────────────────────────

const FILTERS = [
  { label: 'All', value: 'All' },
  { label: 'Scholarships', value: 'Scholarship' },
  { label: 'Jobs', value: 'Job' },
  { label: 'Fellowships', value: 'Fellowship' },
  { label: 'Internships', value: 'Internship' },
]

// ── Type badge metadata ────────────────────────────────────────────────────────

const TYPE_META = {
  Scholarship: { badge: 'bg-blue-50 text-blue-700 border-blue-200' },
  Job:         { badge: 'bg-green-50 text-green-700 border-green-200' },
  Fellowship:  { badge: 'bg-amber-50 text-amber-700 border-amber-200' },
  Internship:  { badge: 'bg-gray-100 text-gray-600 border-gray-200' },
}

function typeBadgeCls(type) {
  return (TYPE_META[type] || { badge: 'bg-gray-100 text-gray-600 border-gray-200' }).badge
}

// ── Date helpers ───────────────────────────────────────────────────────────────

function todayMidnight() {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d
}

function deadlineDate(str) {
  if (!str) return null
  const d = new Date(str)
  d.setHours(0, 0, 0, 0)
  return d
}

function isExpired(deadline) {
  const d = deadlineDate(deadline)
  return d ? d < todayMidnight() : false
}

function daysLeft(deadline) {
  const d = deadlineDate(deadline)
  if (!d) return null
  return Math.ceil((d - todayMidnight()) / 86_400_000)
}

function fmtDate(str) {
  if (!str) return '—'
  return new Date(str).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

// ── Fallback data ──────────────────────────────────────────────────────────────

const FALLBACK = [
  {
    id: 'fb-1',
    title: 'MINEDUC Higher Education Scholarship 2026',
    type: 'Scholarship',
    organization: 'Ministry of Education, Rwanda',
    deadline: '2026-06-30',
    description:
      'Full scholarships for high-achieving Rwandan students pursuing undergraduate and postgraduate studies at accredited institutions locally and abroad. All disciplines eligible.',
    apply_link: 'https://www.mineduc.gov.rw',
  },
  {
    id: 'fb-2',
    title: 'Youth Programme Officer',
    type: 'Job',
    organization: 'The Guard Family Foundation',
    deadline: '2026-05-31',
    description:
      'Coordinate youth empowerment activities, liaise with schools and community partners, and support programme delivery across Kigali. Degree in social sciences or education preferred.',
    apply_link: null,
  },
]

// ── Skeleton card ──────────────────────────────────────────────────────────────

function SkeletonCard() {
  return (
    <div
      className="animate-pulse rounded-xl border border-gray-100 bg-white p-5 space-y-3"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between">
        <div className="h-5 bg-gray-200 rounded-full w-24" />
        <div className="h-4 bg-gray-100 rounded-full w-16" />
      </div>
      <div className="h-6 bg-gray-200 rounded w-4/5" />
      <div className="h-3 bg-gray-100 rounded w-1/3" />
      <div className="h-3 bg-gray-100 rounded w-1/2" />
      <div className="space-y-1.5 pt-1">
        <div className="h-3 bg-gray-100 rounded" />
        <div className="h-3 bg-gray-100 rounded w-5/6" />
      </div>
      <div className="h-9 bg-gray-200 rounded-full w-28 pt-1" />
    </div>
  )
}

// ── Opportunity card ───────────────────────────────────────────────────────────

function OpportunityCard({ item }) {
  const days = daysLeft(item.deadline)
  const urgent = days !== null && days <= 7

  return (
    <article className="bg-white rounded-xl border border-gray-200 p-5 flex flex-col hover:shadow-md hover:border-[#C9974A]/50 transition-all duration-200 group">

      {/* Type badge + urgency pill */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <span
          className={`inline-block px-2.5 py-0.5 text-[10px] font-mono tracking-wider rounded-full font-semibold border ${typeBadgeCls(item.type)}`}
        >
          {item.type}
        </span>

        {urgent && (
          <span className="flex-shrink-0 flex items-center gap-1 text-[10px] font-mono font-semibold text-red-600 bg-red-50 border border-red-100 px-2 py-0.5 rounded-full">
            ⏰ {days === 0 ? 'Closes today' : `${days}d left`}
          </span>
        )}
      </div>

      {/* Title */}
      <h2 className="font-bold text-gray-900 text-base leading-snug mb-1 group-hover:text-sea-green transition-colors">
        {item.title}
      </h2>

      {/* Organization */}
      {item.organization && (
        <p className="text-xs font-mono text-gray-400 mb-2">{item.organization}</p>
      )}

      {/* Deadline */}
      <p className={`text-xs font-mono mb-4 ${urgent ? 'text-red-600 font-semibold' : 'text-gray-500'}`}>
        {urgent ? `⏰ Closes ${fmtDate(item.deadline)}` : `Closes ${fmtDate(item.deadline)}`}
      </p>

      {/* Description — max 2 lines */}
      <p className="text-sm text-gray-600 leading-relaxed flex-1 mb-5 line-clamp-2 prose max-w-none"
        dangerouslySetInnerHTML={{ __html: sanitize(item.description) }} />

      {/* Apply button */}
      {item.apply_link ? (
        <a
          href={item.apply_link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Apply now for ${item.title} (opens in new tab)`}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono tracking-wider font-bold text-white self-start transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-sea-green focus:ring-offset-1"
          style={{ backgroundColor: '#1A3C2E' }}
        >
          Apply Now
          <ExternalLink size={11} aria-hidden="true" />
        </a>
      ) : (
        <a
          href="/contact?reason=Opportunity+Application"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono tracking-wider font-bold border border-sea-green text-sea-green hover:bg-sea-green hover:text-white transition-colors self-start focus:outline-none focus:ring-2 focus:ring-sea-green focus:ring-offset-1"
        >
          Enquire to Apply
        </a>
      )}
    </article>
  )
}

// ── Main page ──────────────────────────────────────────────────────────────────

export default function Opportunities() {
  useSEO('Opportunities | Guard Family Foundation', 'Browse scholarships, jobs, fellowships, and internship opportunities posted by the Guard Family Foundation.')
  const { data: cms } = useCMS('opportunities')
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeFilter, setActiveFilter] = useState('All')

  const pageTitle   = cms?.title       || 'Opportunities'
  const pageSubtitle = cms?.subtitle   || 'Scholarships, jobs, fellowships — curated for youth in Rwanda and beyond.'
  const emptyMsg    = cms?.empty_message || 'No opportunities listed right now'
  const submitCTA   = cms?.submit_cta  || 'Submit an Opportunity'
  const bgColor     = cms?.bg_color    || ''
  const bgImage     = cms?.bg_image    || ''

  useEffect(() => {
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
    const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

    if (!supabaseUrl || !supabaseKey) {
      setItems(FALLBACK)
      setLoading(false)
      return
    }

    fetch(`${supabaseUrl}/rest/v1/opportunities?select=*`, {
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        Accept: 'application/json',
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data) => {
        // Drop expired, sort soonest-deadline first
        const active = (data || [])
          .filter((item) => !isExpired(item.deadline))
          .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))

        setItems(active.length > 0 ? active : FALLBACK)
      })
      .catch(() => setItems(FALLBACK))
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return items
    return items.filter((item) => item.type === activeFilter)
  }, [items, activeFilter])

  return (
    <div className="pt-16">
      <section
        className="py-20 px-5 min-h-[80vh] relative overflow-hidden"
        aria-labelledby="opp-heading"
        style={bgColor ? { backgroundColor: bgColor } : {}}
      >
        {bgImage && (
          <div className="absolute inset-0 bg-cover bg-center pointer-events-none opacity-20"
            style={{ backgroundImage: `url(${bgImage})` }} />
        )}
        <div className="max-w-7xl mx-auto relative z-10">

          {/* ── Header ─────────────────────────────────────────────────────── */}
          <div className="mb-12">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-8 h-0.5 bg-sea-green" aria-hidden="true" />
              <span className="text-xs font-mono tracking-wider text-sea-green">
                {cms?.section_eye || 'OPPORTUNITIES'}
              </span>
            </div>
            <h1
              id="opp-heading"
              className="text-5xl font-bold text-gray-900 mb-4"
            >
              {pageTitle}
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl">
              {pageSubtitle}
            </p>
          </div>

          {/* ── Filter bar ─────────────────────────────────────────────────── */}
          <div
            className="flex flex-wrap gap-2 mb-8"
            role="group"
            aria-label="Filter opportunities by type"
          >
            {FILTERS.map(({ label, value }) => (
              <button
                key={value}
                type="button"
                onClick={() => setActiveFilter(value)}
                aria-pressed={activeFilter === value}
                className={`px-4 py-1.5 rounded-full text-xs font-mono tracking-wider transition focus:outline-none focus:ring-2 focus:ring-sea-green focus:ring-offset-1 ${
                  activeFilter === value
                    ? 'bg-sea-green text-white'
                    : 'border border-gray-300 text-gray-600 bg-[#fafafa] hover:border-sea-green hover:text-sea-green'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* ── Content ────────────────────────────────────────────────────── */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <SkeletonCard key={n} />
              ))}
            </div>
          ) : filtered.length > 0 ? (
            <>
              <p
                className="text-xs font-mono tracking-wider text-gray-400 mb-6"
                aria-live="polite"
                aria-atomic="true"
              >
                {filtered.length} opportunit{filtered.length !== 1 ? 'ies' : 'y'}
                {activeFilter !== 'All' && ` · ${activeFilter}`}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((item) => (
                  <OpportunityCard key={item.id} item={item} />
                ))}
              </div>
            </>
          ) : (
            /* Empty state */
            <div
              className="text-center py-20 border border-dashed border-gray-200 rounded-xl bg-[#fafafa]"
              role="status"
              aria-live="polite"
            >
              <p className="text-gray-600 font-medium mb-1">
                {emptyMsg}
              </p>
              <p className="text-sm text-gray-400 mb-4">
                Check back soon — new opportunities are added regularly.
              </p>
              {activeFilter !== 'All' && (
                <button
                  type="button"
                  onClick={() => setActiveFilter('All')}
                  className="text-sm font-mono tracking-wider text-sea-green hover:underline focus:outline-none"
                >
                  Show all types
                </button>
              )}
            </div>
          )}

          {/* ── Submit prompt ───────────────────────────────────────────────── */}
          {!loading && (
            <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-gray-500">
                Know of an opportunity that belongs here?
              </p>
              <a
                href="/contact?reason=Opportunity+Submission"
                className="inline-flex items-center gap-1.5 text-sm font-mono tracking-wider font-semibold text-sea-green hover:underline focus:outline-none"
              >
                {submitCTA} →
              </a>
            </div>
          )}

        </div>
      </section>
    </div>
  )
}
