import React, { useState, useEffect, useContext } from 'react'
import { ArrowRight, Briefcase, BookOpen, Award, ExternalLink } from 'lucide-react'
import { sanitize } from '../lib/sanitize'
import { LanguageContext } from '../contexts/LanguageContext'
import { SCHOLARSHIPS_TRANSLATIONS } from '../i18n/translations'
import { useCMS } from '../hooks/useCMS'
import { useSEO } from '../hooks/useSEO'
import { supabase } from '../lib/supabase'

const ICONS_MAP = { Scholarship: Award, Internship: Briefcase, Job: Briefcase, Program: BookOpen }
const TYPE_COLORS = {
  Scholarship: 'bg-purple-100 text-purple-700',
  Internship: 'bg-green-100 text-green-700',
  Job: 'bg-yellow-100 text-yellow-700',
  Program: 'bg-blue-100 text-blue-700',
}
const ALL_TYPES = ['All', 'Scholarship', 'Internship', 'Job', 'Program']

export default function Scholarships() {
  useSEO('Scholarships | Guard Family Foundation', 'Discover scholarship and internship opportunities offered by the Guard Family Foundation for displaced youth in Rwanda.')
  const { language } = useContext(LanguageContext)
  const t = SCHOLARSHIPS_TRANSLATIONS[language] || SCHOLARSHIPS_TRANSLATIONS.EN
  const { data: cms } = useCMS('scholarship')

  const isEN = language === 'EN'
  const c = (key, fallback) => isEN ? (cms?.[key] || fallback) : fallback

  const sectionEye      = c('section_eye',      t.sectionEye)
  const title1          = c('title1',            t.title1)
  const title2          = c('title2',            t.title2)
  const description     = c('description',       t.description)
  const deadlineLabel   = c('deadline_label',    t.deadlineLabel || 'Deadline:')
  const eligibilityLabel= c('eligibility_label', t.eligibilityLabel || 'Eligibility:')
  const getSupportBtn   = c('get_support_btn',   t.getSupportBtn || 'Get Support')
  const ctaTitle1       = c('cta_title1',        t.ctaTitle1)
  const ctaTitle2       = c('cta_title2',        t.ctaTitle2)
  const ctaDesc         = c('cta_desc',          t.ctaDesc)
  const ctaBtn          = c('cta_btn',           t.ctaBtn || 'Contact Us')
  const ctaBtnLink      = c('cta_btn_link',      '/contact')
  const ctaBgColor      = cms?.cta_bg_color || ''
  const bgColor         = cms?.bg_color || ''
  const bgImage         = cms?.bg_image || ''

  // Listings: fetch from Supabase, fall back to translation data
  const [items, setItems] = useState([])
  const [loadingItems, setLoadingItems] = useState(true)

  useEffect(() => {
    supabase
      .from('opportunities')
      .select('*')
      .eq('is_active', true)
      .order('deadline', { ascending: true })
      .then(({ data, error }) => {
        if (!error && data && data.length > 0) {
          setItems(data)
        } else {
          // Fall back to hardcoded translation data
          setItems(t.opportunities || [])
        }
      })
      .catch(() => setItems(t.opportunities || []))
      .finally(() => setLoadingItems(false))
  }, []) // eslint-disable-line

  // Build filter tabs from unique types in items
  const usedTypes = [...new Set(items.map(i => i.type).filter(Boolean))]
  const filterTabs = ['All', ...usedTypes.filter(u => ALL_TYPES.includes(u))]

  const [activeFilter, setActiveFilter] = useState('All')
  const filtered = activeFilter === 'All' ? items : items.filter(i => i.type === activeFilter)

  return (
    <div className="pt-16">
      {/* Header */}
      <section
        className="py-20 px-5 relative overflow-hidden"
        style={bgColor ? { backgroundColor: bgColor } : { backgroundColor: 'var(--thistle-lt)' }}
      >
        {bgImage && (
          <div
            className="absolute inset-0 bg-cover bg-center pointer-events-none opacity-20"
            style={{ backgroundImage: `url(${bgImage})` }}
          />
        )}
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-16">
            <div>
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="w-8 h-0.5 bg-sea-green" />
                <span className="text-xs font-mono tracking-wider text-sea-green">{sectionEye}</span>
              </div>
              <h1 className="text-5xl font-bold">
                {title1} <em className="italic text-orchid-dk font-light">{title2}</em>
              </h1>
            </div>
            <p className="text-lg text-gray-700 prose max-w-none" dangerouslySetInnerHTML={{ __html: sanitize(description) }} />
          </div>

          {/* Filter tabs */}
          {filterTabs.length > 1 && (
            <div className="flex gap-2 flex-wrap mb-10">
              {filterTabs.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider transition ${
                    activeFilter === f
                      ? 'bg-sea-green text-white'
                      : 'bg-white border border-gray-300 text-gray-600 hover:border-sea-green hover:text-sea-green'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          )}

          {/* Listings */}
          <div className="grid grid-cols-1 gap-5">
            {loadingItems ? (
              <p className="text-gray-400 italic text-center py-12">Loading opportunities…</p>
            ) : filtered.length === 0 ? (
              <p className="text-gray-500 italic text-center py-12">No listings yet — add some from the SuperAdmin CMS.</p>
            ) : (
              filtered.map((opp, idx) => {
                const type = opp.type || 'Scholarship'
                const Icon = ICONS_MAP[type] || Award
                const colorClass = TYPE_COLORS[type] || TYPE_COLORS.Scholarship
                return (
                  <div key={opp.id || idx} className="p-6 bg-white rounded-lg border border-gray-300 hover:border-orchid-lt hover:shadow-md transition">
                    <div className="flex flex-col md:flex-row md:items-start gap-5">
                      <div className="w-12 h-12 bg-thistle-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-sea-green" />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <span className={`text-xs font-mono tracking-wider px-2 py-0.5 rounded-full ${colorClass}`}>
                            {type}
                          </span>
                          {(opp.deadline_display || opp.deadline) && (
                            <span className="text-xs text-gray-500">
                              {deadlineLabel} {opp.deadline_display || opp.deadline}
                            </span>
                          )}
                        </div>
                        <h3 className="font-bold text-xl text-gray-900 mb-1">{opp.title}</h3>
                        {opp.organization && <p className="text-sm text-sea-green italic mb-3">{opp.organization}</p>}
                        {opp.description && <p className="text-gray-700 text-sm mb-3 leading-relaxed prose max-w-none" dangerouslySetInnerHTML={{ __html: sanitize(opp.description) }} />}
                        {opp.eligibility && (
                          <p className="text-xs text-gray-500">
                            <span className="font-semibold">{eligibilityLabel}</span> {opp.eligibility}
                          </p>
                        )}
                      </div>
                      <div className="flex-shrink-0 flex flex-col gap-2">
                        {/* Get Support — internal link */}
                        <a
                          href={opp.support_url || '/contact'}
                          className="inline-flex items-center gap-2 px-5 py-2 bg-sea-green text-white rounded-full text-xs font-bold hover:bg-sea-green-lt transition whitespace-nowrap"
                        >
                          {getSupportBtn} <ArrowRight size={14} />
                        </a>
                        {/* Apply Now — external link if set, disabled state if not */}
                        {opp.apply_link ? (
                          <a
                            href={opp.apply_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2 border border-sea-green text-sea-green rounded-full text-xs font-bold hover:bg-sea-green hover:text-white transition whitespace-nowrap"
                          >
                            Apply Now <ExternalLink size={13} />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-2 px-5 py-2 border border-gray-200 text-gray-400 rounded-full text-xs font-bold cursor-not-allowed whitespace-nowrap select-none">
                            Apply — Link Coming Soon
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section
        className="py-16 px-5"
        style={ctaBgColor ? { backgroundColor: ctaBgColor } : {}}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            {ctaTitle1} <em className="italic text-orchid-dk font-light">{ctaTitle2}</em>
          </h2>
          {ctaDesc && <p className="text-gray-700 mb-8 prose max-w-none" dangerouslySetInnerHTML={{ __html: sanitize(ctaDesc) }} />}
          <a
            href={ctaBtnLink}
            className="inline-flex items-center gap-2 px-8 py-3 bg-sea-green text-white rounded-full font-bold text-sm hover:bg-sea-green-lt transition"
          >
            {ctaBtn} <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </div>
  )
}
