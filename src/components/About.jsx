import { useContext } from 'react'
import { Shield, Sprout, Users, ArrowRight } from 'lucide-react'
import { sanitize } from '../lib/sanitize'
import { LanguageContext } from '../contexts/LanguageContext'
import { ABOUT_TRANSLATIONS } from '../i18n/translations'
import { useFadeIn } from '../hooks/useFadeIn'
import { useCMS } from '../hooks/useCMS'

export default function About() {
  const { language } = useContext(LanguageContext)
  const t = ABOUT_TRANSLATIONS[language] || ABOUT_TRANSLATIONS.EN
  const { data: cms } = useCMS('about')

  const [headerRef, headerVisible] = useFadeIn(0.3)
  const [contentRef, contentVisible] = useFadeIn(0.3)
  const [valuesRef, valuesVisible] = useFadeIn(0.3)

  const isEN = language === 'EN'
  const c = (key, tFallback) => isEN ? (cms?.[key] || tFallback) : tFallback

  const sectionEye  = c('section_eye', t.sectionEye)
  const title1      = c('title1',      t.title1)
  const title2      = c('title2',      t.title2)
  const description = c('description', t.description)
  const paragraph2  = c('paragraph2',  t.paragraph2)
  const timeline    = c('timeline',    t.timeline)
  const launch      = c('launch',      t.launch)

  const values = [
    {
      icon: Shield,
      title: c('value1_title', t.protectionTitle),
      description: c('value1_desc', t.protectionDesc),
    },
    {
      icon: Sprout,
      title: c('value2_title', t.rootTitle),
      description: c('value2_desc', t.rootDesc),
    },
    {
      icon: Users,
      title: c('value3_title', t.noLeftBehindTitle),
      description: c('value3_desc', t.noLeftBehindDesc),
    },
  ]

  // Stats
  const stats = [1,2,3,4].map(n => ({
    value: c(`stat${n}_value`, ''),
    label: c(`stat${n}_label`, ''),
  })).filter(s => s.value)

  // Timeline items
  let timelineItems = []
  if (isEN && cms?.timeline_items) {
    try { timelineItems = JSON.parse(cms.timeline_items) || [] } catch {}
  }

  // CTA
  const ctaTitle    = c('cta_title',    '')
  const ctaDesc     = c('cta_desc',     '')
  const ctaBtn1Text = c('cta_btn1_text','')
  const ctaBtn1Link = c('cta_btn1_link','/volunteer')
  const ctaBtn2Text = c('cta_btn2_text','')
  const ctaBtn2Link = c('cta_btn2_link','/contact')
  const ctaBgColor  = cms?.cta_bg_color || ''

  const bgColor   = cms?.bg_color || ''
  const bgImage   = cms?.bg_image || ''
  const bgOpacity = parseFloat(cms?.bg_overlay_opacity || '0.4') || 0.4

  return (
    <>
    <section
      id="about"
      className={`py-20 px-5 relative overflow-hidden ${!bgColor ? 'bg-thistle-100' : ''}`}
      style={bgColor ? { backgroundColor: bgColor } : {}}
    >
      {bgImage && (
        <div
          className="absolute inset-0 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: `url(${bgImage})`, opacity: bgOpacity }}
        />
      )}
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`mb-16 transition-all duration-1000 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-8 h-0.5 bg-sea-green"></div>
            <span className="text-xs font-mono tracking-wider text-sea-green">{sectionEye}</span>
          </div>
          <h2 className="text-5xl font-bold mb-4">
            {title1} <em className="italic text-orchid-dk font-light">{title2}</em>
          </h2>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left - Text Content */}
          <div
            ref={contentRef}
            className={`transition-all duration-1000 delay-200 ${
              contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="text-lg text-gray-700 mb-6 leading-relaxed prose max-w-none"
              dangerouslySetInnerHTML={{ __html: description }} />
            <div className="text-lg text-gray-700 mb-8 leading-relaxed prose max-w-none"
              dangerouslySetInnerHTML={{ __html: paragraph2 }} />

            {/* Founding Info */}
            <div className="bg-sea-green text-white p-6 rounded-lg inline-block">
              <div className="text-3xl font-bold">{timeline}</div>
              <div className="text-sm mt-2 opacity-90">{launch}</div>
            </div>
          </div>

          {/* Right - Values */}
          <div
            ref={valuesRef}
            className={`space-y-4 transition-all duration-1000 delay-400 ${
              valuesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {values.map((value, idx) => {
              const Icon = value.icon
              return (
                <div
                  key={idx}
                  className="p-6 border border-gray-300 rounded-lg bg-white hover:border-orchid-lt hover:shadow-lg transition cursor-default"
                >
                  <div className="flex items-start gap-4">
                    <Icon className="w-6 h-6 text-sea-green flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">{value.title}</h4>
                      <div className="text-sm text-gray-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: value.description }} />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Stats */}
        {stats.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
            {stats.map((s, i) => (
              <div key={i} className="text-center p-5 bg-sea-green text-white rounded-xl">
                <div className="text-3xl font-bold">{s.value}</div>
                <div className="text-xs mt-1 opacity-80">{s.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Timeline */}
        {timelineItems.length > 0 && (
          <div className="mt-16">
            <div className="inline-flex items-center gap-3 mb-8">
              <div className="w-8 h-0.5 bg-sea-green" />
              <span className="text-xs font-mono tracking-wider text-sea-green">OUR HISTORY</span>
            </div>
            <div className="relative border-l-2 border-sea-green/20 pl-8 space-y-8 ml-4">
              {timelineItems.map((item, i) => (
                <div key={i} className="relative">
                  <div className="absolute -left-[2.65rem] top-1 w-4 h-4 rounded-full bg-sea-green border-4 border-white shadow" />
                  <span className="text-xs font-mono tracking-wider text-sea-green mb-1 block">{item.year}</span>
                  <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                  {item.description && <p className="text-sm text-gray-600 leading-relaxed prose max-w-none" dangerouslySetInnerHTML={{ __html: sanitize(item.description) }} />}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>

    {/* CTA */}
    {ctaTitle && (
      <section
        className="py-16 px-5"
        style={ctaBgColor ? { backgroundColor: ctaBgColor } : { backgroundColor: 'var(--thistle-lt)' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">{ctaTitle}</h2>
          {ctaDesc && <p className="text-gray-700 mb-8 prose max-w-none" dangerouslySetInnerHTML={{ __html: sanitize(ctaDesc) }} />}
          <div className="flex gap-4 justify-center flex-wrap">
            {ctaBtn1Text && (
              <a href={ctaBtn1Link} className="inline-flex items-center gap-2 px-7 py-3 bg-sea-green text-white rounded-full font-bold text-sm hover:bg-sea-green-lt transition">
                {ctaBtn1Text} <ArrowRight size={16} />
              </a>
            )}
            {ctaBtn2Text && (
              <a href={ctaBtn2Link} className="inline-flex items-center gap-2 px-7 py-3 border-2 border-orchid text-orchid-dk rounded-full font-bold text-sm hover:bg-orchid hover:text-white transition">
                {ctaBtn2Text}
              </a>
            )}
          </div>
        </div>
      </section>
    )}
    </>
  )
}
