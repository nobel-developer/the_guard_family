import { useContext } from 'react'
import { Code, Globe, Rocket, BookOpen } from 'lucide-react'
import { sanitize } from '../lib/sanitize'
import { LanguageContext } from '../contexts/LanguageContext'
import { NOBEL_TECH_CAFE_TRANSLATIONS } from '../i18n/translations'
import { useFadeIn } from '../hooks/useFadeIn'
import { useCMS } from '../hooks/useCMS'

const FEATURE_ICONS = [Code, Globe, Rocket, BookOpen]

export default function NobelTechCafe() {
  const { language } = useContext(LanguageContext)
  const t = NOBEL_TECH_CAFE_TRANSLATIONS[language] || NOBEL_TECH_CAFE_TRANSLATIONS.EN
  const { data: cms } = useCMS('nobel_tech')

  const [headerRef, headerVisible] = useFadeIn(0.3)
  const [contentRef, contentVisible] = useFadeIn(0.3)
  const [cardRef, cardVisible] = useFadeIn(0.3)

  const isEN = language === 'EN'
  const c = (key, tFallback) => isEN ? (cms?.[key] || tFallback) : tFallback

  const sectionEye  = c('section_eye',  t.sectionEye)
  const title       = c('title',        t.title)
  const badge       = c('badge',        t.badge)
  const tagline     = c('tagline',      t.tagline)
  const description1 = c('description1', t.description1)
  const description2 = c('description2', t.description2)
  const description3 = c('description3', t.description3)
  const byLabel     = c('by',           t.by)

  return (
    <section id="nobel-tech" className="py-20 px-5 bg-thistle-100 border-y border-gray-300">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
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
          <h2 className="text-5xl font-bold">
            {title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Content */}
          <div
            ref={contentRef}
            className={`transition-all duration-1000 delay-200 ${
              contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-sea-green/10 border border-sea-green/25 rounded-full mb-6">
              <div className="w-2 h-2 bg-sea-green rounded-full animate-pulse"></div>
              <span className="text-xs font-mono tracking-wider text-sea-green">{badge}</span>
            </div>

            {/* Title */}
            <h3 className="text-5xl font-bold mb-2">
              <span className="text-sea-green">Nobel Tech Cafe</span>
            </h3>
            <p className="text-xl italic text-orchid-dk mb-6">
              {tagline}
            </p>

            {/* Description */}
            <div className="space-y-4 mb-8">
              <p className="text-gray-700 leading-relaxed prose max-w-none" dangerouslySetInnerHTML={{ __html: sanitize(description1) }} />
              <p className="text-gray-700 leading-relaxed prose max-w-none" dangerouslySetInnerHTML={{ __html: sanitize(description2) }} />
              <p className="text-gray-700 leading-relaxed prose max-w-none" dangerouslySetInnerHTML={{ __html: sanitize(description3) }} />
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-3">
              {t.features.map((feat, idx) => {
                const Icon = FEATURE_ICONS[idx]
                return (
                  <div key={idx} className="p-4 bg-white border border-gray-300 rounded-lg hover:border-orchid-lt transition">
                    <Icon className="w-5 h-5 text-sea-green mb-2" />
                    <h4 className="font-bold text-sm text-gray-900 mb-1">{feat.title}</h4>
                    <p className="text-xs text-gray-600">{feat.description}</p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right Card */}
          <div
            ref={cardRef}
            className={`transition-all duration-1000 delay-400 ${
              cardVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="border border-gray-300 rounded-lg overflow-hidden shadow-lg">
              {/* Card Header */}
              <div className="bg-gradient-to-r from-thistle-100 to-thistle-200 p-8 flex flex-col items-center border-b border-gray-300">
                <div className="w-20 h-20 bg-sea-green rounded-full flex items-center justify-center text-white font-bold text-3xl mb-6">
                  N
                </div>
                <h4 className="text-2xl font-bold text-gray-900 text-center">Nobel Tech Cafe</h4>
                <p className="text-sm italic text-sea-green text-center mt-2">
                  {byLabel}
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 divide-x divide-y divide-gray-300">
                {t.stats.map((stat, idx) => (
                  <div key={idx} className="p-6 text-center hover:bg-thistle-100 transition">
                    <div className="font-bold text-sea-green text-lg">{stat.label}</div>
                    <div className="text-xs text-gray-600 mt-2 uppercase tracking-wider">{stat.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
