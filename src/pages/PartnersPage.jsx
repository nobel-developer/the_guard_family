import { useState, useEffect, useContext } from 'react'
import { ExternalLink } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useSEO } from '../hooks/useSEO'
import { useCMS } from '../hooks/useCMS'
import { LanguageContext } from '../contexts/LanguageContext'

// ── Hardcoded fallback (shown only when Supabase returns 0 active partners) ────

const FALLBACK_PARTNERS = [
  {
    id: 'ntc',
    name: 'Nobel Tech Cafe',
    type: 'Technology',
    description: 'A technology hub and innovation centre supporting digital skills, entrepreneurship, and youth empowerment in Rwanda.',
    website_url: 'https://nobeltechcafe.com',
    logo_url: null,
    is_active: true,
  },
]

// ── Partner card ──────────────────────────────────────────────────────────────

function PartnerCard({ partner }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
      {/* Logo / placeholder */}
      <div
        className="flex items-center justify-center bg-gray-50 border-b border-gray-100"
        style={{ height: 120 }}
      >
        {partner.logo_url ? (
          <img
            src={partner.logo_url}
            alt={partner.name}
            className="max-h-20 max-w-[80%] object-contain"
          />
        ) : (
          <div className="flex flex-col items-center gap-1">
            <span className="text-3xl">🤝</span>
            <span className="text-xs text-gray-400 font-mono">{partner.type}</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <span className="text-[10px] font-mono tracking-wider text-sea-green uppercase mb-1">
          {partner.type}
        </span>
        <h3 className="text-sm font-bold text-gray-900 mb-2 line-clamp-2">{partner.name}</h3>
        {partner.description && (
          <p className="text-xs text-gray-600 line-clamp-3 flex-1">{partner.description}</p>
        )}
        {partner.website_url && (
          <a
            href={partner.website_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-sea-green hover:underline"
          >
            Visit Website
            <ExternalLink size={11} />
          </a>
        )}
      </div>
    </div>
  )
}

// ── Main page ─────────────────────────────────────────────────────────────────

export default function PartnersPage() {
  useSEO(
    'Partners | Guard Family Foundation',
    'Meet the organisations and partners working with the Guard Family Foundation to empower youth and communities in Rwanda.'
  )

  const { language } = useContext(LanguageContext)
  const { data: cms } = useCMS('partners')

  // CMS content with hardcoded fallbacks
  const isEN = language === 'EN'
  const c = (key, fallback) => (isEN ? cms?.[key] || fallback : fallback)

  const sectionEye  = c('section_eye',    'OUR PARTNERS')
  const pageTitle   = c('title',          'The organisations we work with')
  const description = c('description',    'We collaborate with a range of organisations committed to youth empowerment, education, and community development across Rwanda and beyond.')
  const ctaTitle    = c('cta_title',      'Become a Partner')
  const ctaDesc     = c('cta_description','Interested in partnering with the Guard Family Foundation? We welcome organisations that share our vision of empowering youth through education and innovation.')
  const ctaButton   = c('cta_button',     'Get in Touch')
  const bgColor     = cms?.bg_color || ''

  const [partners, setPartners] = useState([])
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState(null)

  useEffect(() => {
    async function load() {
      setFetchError(null)
      try {
        const { data, error } = await supabase
          .from('partners')
          .select('*')
          .eq('is_active', true)
          .order('created_at', { ascending: true })

        if (error) {
          // Log the full error so it's visible in the browser console
          console.error('[PartnersPage] Supabase fetch error:', error)
          setFetchError(error.message)
          // Still show fallback so the page isn't blank
          setPartners(FALLBACK_PARTNERS)
          return
        }

        if (data && data.length > 0) {
          // Supabase returned real data — use it
          setPartners(data)
        } else {
          // Query succeeded but no active partners yet — show fallback
          setPartners(FALLBACK_PARTNERS)
        }
      } catch (err) {
        console.error('[PartnersPage] Network error:', err)
        setFetchError(err.message)
        setPartners(FALLBACK_PARTNERS)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return (
    <div className="pt-16">
      <section
        className="py-20 px-5 relative overflow-hidden"
        aria-labelledby="partners-heading"
        style={bgColor ? { backgroundColor: bgColor } : {}}
      >
        <div className="max-w-7xl mx-auto relative z-10">

          {/* Page header */}
          <div className="mb-12">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-8 h-0.5 bg-sea-green" aria-hidden="true" />
              <span className="text-xs font-mono tracking-wider text-sea-green">{sectionEye}</span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
              <h1
                id="partners-heading"
                className="text-5xl font-bold"
                dangerouslySetInnerHTML={{ __html: pageTitle }}
              />
              <p
                className="text-lg text-gray-700"
                dangerouslySetInnerHTML={{ __html: description }}
              />
            </div>
          </div>

          {/* Partners grid */}
          {loading ? (
            <div className="text-center py-24">
              <p className="text-gray-400 font-mono text-sm">Loading partners…</p>
            </div>
          ) : partners.length === 0 ? (
            <div className="text-center py-24 rounded-xl border border-dashed border-gray-300 bg-thistle-100">
              <p className="text-2xl mb-3">🤝</p>
              <p className="text-gray-500 font-medium">No partners listed yet. Check back soon.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mb-16">
              {partners.map((p) => (
                <PartnerCard key={p.id} partner={p} />
              ))}
            </div>
          )}

          {/* Become a Partner CTA */}
          <div className="mt-12 rounded-2xl border border-sea-green/20 bg-sea-green/5 p-10 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">{ctaTitle}</h2>
            <p
              className="text-gray-600 max-w-xl mx-auto mb-6"
              dangerouslySetInnerHTML={{ __html: ctaDesc }}
            />
            <a href="/contact" className="btn-primary inline-block">
              {ctaButton}
            </a>
          </div>

        </div>
      </section>
    </div>
  )
}
