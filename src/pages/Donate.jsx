import { useState, useContext } from 'react'
import { Heart, Globe } from 'lucide-react'
import { sanitize } from '../lib/sanitize'
import { useSEO } from '../hooks/useSEO'
import { LanguageContext } from '../contexts/LanguageContext'
import { DONATE_TRANSLATIONS } from '../i18n/translations'
import { useCMS } from '../hooks/useCMS'
import { useFeatureFlags } from '../hooks/useFeatureFlags'


export default function Donate() {
  useSEO('Donate | Guard Family Foundation', 'Support displaced youth in Rwanda. Donate to the Guard Family Foundation via MTN MoMo or international bank transfer.')
  const { language } = useContext(LanguageContext)
  const t = DONATE_TRANSLATIONS[language] || DONATE_TRANSLATIONS.EN
  const { data: cms } = useCMS('donate')
  const { isEnabled } = useFeatureFlags()

  if (!isEnabled('donations_page')) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center bg-thistle-100 px-4">
        <div className="text-center max-w-md">
          <div className="text-5xl mb-4">💝</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Donations Temporarily Paused</h2>
          <p className="text-gray-600">Online donations are currently unavailable. Please contact us directly to support our work.</p>
          <p className="font-semibold text-sea-green mt-4">theguardfamilyf@gmail.com</p>
        </div>
      </div>
    )
  }

  const isEN = language === 'EN'
  const c = (key, tFallback) => isEN ? (cms?.[key] || tFallback) : tFallback

  const sectionEye  = c('section_eye',  t.sectionEye)
  const title1      = c('title1',       t.title1)
  const title2      = c('title2',       t.title2)
  const title3      = t.title3 || ''
  const description = c('description',  t.description)

  const bgColor   = cms?.bg_color   || ''
  const bgImage   = cms?.bg_image   || ''
  const bgOpacity = parseFloat(cms?.bg_overlay_opacity || '0.4') || 0.4

  // Impact stats
  let impactStats = t.impactStats || []
  if (isEN && cms?.impact_stats) {
    try { impactStats = JSON.parse(cms.impact_stats) } catch {}
  }

  // Preset amounts
  const presetAmounts = (() => {
    const raw = c('preset_amounts', '5000,10000,20000,50000')
    return raw.split(',').map(s => Number(s.trim())).filter(n => n > 0)
  })()

  // Section text
  const chooseLevelTitle1 = c('choose_level_title1', t.chooseLevelTitle1 || 'Choose Your')
  const chooseLevelTitle2 = c('choose_level_title2', t.chooseLevelTitle2 || 'Impact Level')
  const intlHeading       = c('intl_heading',        'International Donors')
  const intlDescription   = c('intl_description',    'Let us know how you would like to donate and we will reach out to you within 24 hours.')
  const intlBgColor       = cms?.intl_bg_color || ''
  const quote             = c('quote',               t.quote)
  const quoteAttribution  = c('quote_attribution',   t.quoteAttribution)
  const quoteBgColor      = cms?.quote_bg_color || '#111827'

  const [amount, setAmount] = useState('')

  return (
    <div className="pt-16">
      {/* Hero */}
      <section
        className="py-20 px-5 relative overflow-hidden"
        style={bgColor ? { backgroundColor: bgColor } : {}}
      >
        {bgImage && (
          <div
            className="absolute inset-0 bg-cover bg-center pointer-events-none"
            style={{ backgroundImage: `url(${bgImage})`, opacity: bgOpacity }}
          />
        )}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-thistle-100 to-transparent opacity-40 hidden lg:block" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-2xl mb-16">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-8 h-0.5 bg-sea-green"></div>
              <span className="text-xs font-mono tracking-wider text-sea-green">{sectionEye}</span>
            </div>
            <h1 className="text-5xl font-bold mb-6">
              {title1} <em className="italic text-orchid-dk font-light">{title2}</em> {title3}
            </h1>
            <div className="text-lg text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: description }} />
          </div>

          {/* Impact stats */}
          {impactStats.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 border border-gray-300 rounded-lg overflow-hidden">
              {impactStats.map((stat, idx) => (
                <div key={idx} className="p-6 bg-thistle-100 text-center">
                  <div className="text-3xl font-bold text-sea-green mb-2">{stat.value || stat.number}</div>
                  <p className="text-xs text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>
          )}

          {/* Donation tiers */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-4">
              {chooseLevelTitle1} <em className="italic text-orchid-dk font-light">{chooseLevelTitle2}</em>
            </h2>
            <div className="flex flex-wrap gap-2 mb-2">
              {presetAmounts.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setAmount(value.toString())}
                  className={`px-4 py-2 rounded-full font-bold border transition ${
                    Number(amount) === value
                      ? 'bg-sea-green text-white border-sea-green'
                      : 'bg-white text-[#1A1A1A] border-gray-300 hover:bg-sea-green hover:text-white'
                  }`}
                >
                  {value.toLocaleString()} RWF
                </button>
              ))}
              <button
                type="button"
                onClick={() => setAmount('')}
                className="px-4 py-2 rounded-full font-bold border border-gray-300 text-[#1A1A1A] bg-white hover:bg-gray-100"
              >
                Custom
              </button>
            </div>
          </div>

          {/* ── MoMo instruction section ── */}
          <div className="bg-thistle-100 border border-gray-300 rounded-lg p-8 max-w-lg">
            <div className="flex items-center gap-3 mb-6">
              <Heart className="w-5 h-5 text-sea-green" />
              <h3 className="font-bold text-gray-900 text-lg">Donate via MTN MoMo</h3>
            </div>

            <p className="text-sm text-gray-600 mb-6">
              Send your donation directly to our MTN MoMo number below. Once sent, please WhatsApp us with your name and the amount so we can acknowledge your gift.
            </p>

            <div className="bg-white border border-gray-200 rounded-lg px-5 py-4 mb-6 space-y-3">
              <div>
                <p className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-0.5">MTN MoMo Number</p>
                <p className="text-lg font-bold text-sea-green">+250 792 048 080</p>
              </div>
              <div className="h-px bg-gray-100" />
              <div>
                <p className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-0.5">Account Name</p>
                <p className="text-base font-semibold text-gray-900">Guy Nobel Irakoze</p>
              </div>
            </div>

            <a
              href="https://wa.me/250792048080?text=Hello%2C%20I%20just%20made%20a%20MoMo%20donation%20to%20the%20Guard%20Family%20Foundation"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full rounded-full py-3 px-6 font-bold text-sm uppercase tracking-wider text-white transition"
              style={{ backgroundColor: '#25D366' }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Confirm Your Donation on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* International Donors — Google Form */}
      <section
        className="py-20 px-5"
        style={intlBgColor ? { backgroundColor: intlBgColor } : {}}
      >
        <div className="max-w-7xl mx-auto">

          {/* Divider + heading */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-gray-300" />
            <div className="flex items-center gap-2 shrink-0">
              <Globe className="w-5 h-5 text-[#C9974A]" />
              <h2 className="text-2xl font-bold text-[#0F1F3D]">{intlHeading}</h2>
            </div>
            <div className="flex-1 h-px bg-gray-300" />
          </div>
          <p className="text-center text-gray-600 mb-10 max-w-xl mx-auto prose max-w-none" dangerouslySetInnerHTML={{ __html: sanitize(intlDescription) }} />

          {/* Card */}
          <div
            className="mx-auto rounded-2xl overflow-hidden shadow-lg"
            style={{
              maxWidth: 700,
              border: '2px solid #C9974A',
              background: 'linear-gradient(160deg, #0F1F3D 0%, #1a3355 100%)',
            }}
          >
            {/* Card header strip */}
            <div
              className="flex items-center gap-3 px-6 py-4"
              style={{ borderBottom: '1px solid rgba(201,151,74,0.35)' }}
            >
              <Globe className="w-5 h-5 shrink-0" style={{ color: '#C9974A' }} />
              <div>
                <p className="font-bold text-white text-sm">International Donation Form</p>
                <p className="text-xs" style={{ color: '#C9974A' }}>Guard Family Foundation</p>
              </div>
            </div>

            {/* Iframe */}
            <div className="w-full" style={{ height: 1708 }}>
              <iframe
                src="https://docs.google.com/forms/d/e/1FAIpQLSfAQ6XqSdgwPpKL5r7UkWjHxjDaPfl0zwjnZYPIQxiMaBTXxA/viewform?embedded=true"
                width="100%"
                height="1708"
                frameBorder="0"
                marginHeight="0"
                marginWidth="0"
                title="International Donation Form"
                style={{ display: 'block' }}
              >
                Loading…
              </iframe>
            </div>
          </div>

        </div>
      </section>

      {/* Quote */}
      {quote && (
        <section className="py-16 px-5 text-white" style={{ backgroundColor: quoteBgColor }}>
          <div className="max-w-3xl mx-auto text-center">
            <blockquote className="text-2xl italic text-white/90 mb-6 prose max-w-none" dangerouslySetInnerHTML={{ __html: sanitize(quote) }} />
            <footer className="text-xs font-mono tracking-wider text-sea-green-lt">
              {quoteAttribution}
            </footer>
          </div>
        </section>
      )}
    </div>
  )
}
