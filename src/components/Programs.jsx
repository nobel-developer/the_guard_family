import { useContext } from 'react'
import { sanitize } from '../lib/sanitize'
import { LanguageContext } from '../contexts/LanguageContext'
import { PROGRAMS_TRANSLATIONS } from '../i18n/translations'
import { useFadeIn } from '../hooks/useFadeIn'
import { useCMS } from '../hooks/useCMS'

export default function Programs() {
  const { language } = useContext(LanguageContext)
  const t = PROGRAMS_TRANSLATIONS[language] || PROGRAMS_TRANSLATIONS.EN
  const { data: cms } = useCMS('programs')

  const [headerRef, headerVisible] = useFadeIn(0.3)
  const [gridRef, gridVisible] = useFadeIn(0.3)

  const isEN = language === 'EN'
  const c = (key, tFallback) => isEN ? (cms?.[key] || tFallback) : tFallback

  const sectionEye  = c('section_eye', t.sectionEye)
  const title1      = c('title1',      t.title1)
  const title2      = c('title2',      t.title2)
  const description = isEN ? (cms?.description || t.description) : t.description

  // Parse CMS programs cards (EN only), fallback to translation programs
  let programs = t.programs
  if (isEN && cms?.cards) {
    try { programs = JSON.parse(cms.cards) } catch {}
  }

  const bgColor   = cms?.bg_color || ''
  const bgImage   = cms?.bg_image || ''
  const bgOpacity = parseFloat(cms?.bg_overlay_opacity || '0.4') || 0.4

  return (
    <section
      id="programs"
      className={`py-20 px-5 relative overflow-hidden ${!bgColor ? 'bg-white' : ''}`}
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
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-end transition-all duration-1000 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div>
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-8 h-0.5 bg-sea-green"></div>
              <span className="text-xs font-mono tracking-wider text-sea-green">{sectionEye}</span>
            </div>
            <h2 className="text-5xl font-bold">
              {title1} <em className="italic text-orchid-dk font-light">{title2}</em>
            </h2>
          </div>
          <p className="text-gray-700 text-lg prose max-w-none" dangerouslySetInnerHTML={{ __html: sanitize(description) }} />
        </div>

        {/* Programs Grid */}
        <div
          ref={gridRef}
          className={`grid grid-cols-1 md:grid-cols-3 gap-6 border border-gray-300 rounded-lg overflow-hidden transition-all duration-1000 delay-200 ${
            gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {programs.map((program, idx) => (
            <div
              key={idx}
              className="p-8 border-r border-b border-gray-300 last:border-r-0 md:last:border-r-0 hover:bg-thistle-100 transition"
            >
              <div className="text-xs font-mono text-orchid mb-4 tracking-wider">{program.number}</div>
              <div className="text-4xl mb-4">{program.icon}</div>
              <h3 className="font-bold text-lg text-gray-900 mb-3">{program.title}</h3>
              <div className="text-sm text-gray-600 leading-relaxed prose max-w-none" dangerouslySetInnerHTML={{ __html: program.description }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
