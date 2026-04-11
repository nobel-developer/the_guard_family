import { useContext } from 'react'
import { LanguageContext } from '../contexts/LanguageContext'
import { IMPACT_TRANSLATIONS } from '../i18n/translations'
import { useCMS } from '../hooks/useCMS'

export default function Impact() {
  const { language } = useContext(LanguageContext)
  const t = IMPACT_TRANSLATIONS[language] || IMPACT_TRANSLATIONS.EN
  const { data: cms } = useCMS('impact')

  const isEN = language === 'EN'
  const c = (key, tFallback) => isEN ? (cms?.[key] || tFallback) : tFallback

  const sectionEye  = c('section_eye',  t.sectionEye)
  const title1      = c('title1',       t.title1)
  const title2      = c('title2',       t.title2)
  const quote       = c('quote',        t.quote)
  const quoteAttrib = c('quote_author', t.quoteAttribution)

  // Stats: CMS keys stat1_value / stat1_label etc., fallback to translation stats array
  const stats = isEN
    ? t.stats.map((s, i) => ({
        number: cms?.[`stat${i + 1}_value`] || s.number,
        label:  cms?.[`stat${i + 1}_label`] || s.label,
      }))
    : t.stats

  // Stories: parse JSON from CMS (EN only), fallback to translation stories
  let stories = t.stories
  if (isEN && cms?.stories) {
    try { const parsed = JSON.parse(cms.stories); if (parsed.length) stories = parsed } catch {}
  }

  const bgColor   = cms?.bg_color || ''
  const bgImage   = cms?.bg_image || ''
  const bgOpacity = parseFloat(cms?.bg_overlay_opacity || '0.4') || 0.4

  return (
    <section
      id="impact"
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
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
          <div className="opacity-0 animate-[slideIn_0.8s_ease-out_0.2s_forwards]">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-8 h-0.5 bg-sea-green"></div>
              <span className="text-xs font-mono tracking-wider text-sea-green">{sectionEye}</span>
            </div>
            <h2 className="text-5xl font-bold">
              {title1} <em className="italic text-orchid-dk font-light">{title2}</em>
            </h2>
          </div>
          <blockquote className="text-2xl italic text-gray-700 border-l-4 border-orchid pl-6 opacity-0 animate-[slideIn_0.8s_ease-out_0.3s_forwards]">
            <div className="mb-4 prose max-w-none" dangerouslySetInnerHTML={{ __html: quote }} />
            <footer className="text-xs font-mono tracking-wider text-orchid-dk mt-2">
              {quoteAttrib}
            </footer>
          </blockquote>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16 border border-gray-300 rounded-lg overflow-hidden">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-8 bg-thistle-100 text-center hover:bg-thistle-200 transition opacity-0 animate-[slideIn_0.8s_ease-out_forwards]"
              style={{ animationDelay: `${0.35 + idx * 0.05}s` }}
            >
              <div className="text-4xl font-bold text-sea-green mb-3">{stat.number}</div>
              <p className="text-sm text-gray-700">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Story Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stories.map((story, idx) => (
            <div
              key={idx}
              className={`p-8 rounded-lg opacity-0 animate-[slideIn_0.8s_ease-out_forwards] ${
                idx === 0
                  ? 'bg-gradient-to-br from-thistle-100 to-thistle-200 md:col-span-2'
                  : 'border border-gray-300'
              }`}
              style={{ animationDelay: `${0.45 + idx * 0.1}s` }}
            >
              <div className="text-3xl mb-3">{story.icon}</div>
              <div className="text-xs font-mono tracking-wider text-sea-green mb-2">{story.type}</div>
              <h3 className="font-bold text-lg text-gray-900 mb-3">{story.title}</h3>
              <div className="text-gray-700 prose max-w-none" dangerouslySetInnerHTML={{ __html: story.description }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
