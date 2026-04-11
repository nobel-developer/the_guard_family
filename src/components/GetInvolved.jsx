import { useContext } from 'react'
import { Heart, Briefcase, Users, Megaphone, ArrowRight } from 'lucide-react'
import { LanguageContext } from '../contexts/LanguageContext'
import { GET_INVOLVED_TRANSLATIONS } from '../i18n/translations'
import { useCMS } from '../hooks/useCMS'

const ICONS = [Users, Heart, Briefcase, Megaphone]
const BUTTON_STYLES = [
  'bg-sea-green text-white hover:bg-sea-green-lt',
  'border-2 border-sea-green text-sea-green hover:bg-sea-green hover:text-white',
  'border-2 border-orchid text-orchid-dk hover:bg-orchid hover:text-white',
  'border-2 border-orchid text-orchid-dk hover:bg-orchid hover:text-white',
]
const HREFS = ['/contact', '/contact', '/contact', '/contact']

export default function GetInvolved() {
  const { language } = useContext(LanguageContext)
  const t = GET_INVOLVED_TRANSLATIONS[language] || GET_INVOLVED_TRANSLATIONS.EN
  // CMS section for this component is 'volunteer' (matches the CMS editor section)
  const { data: cms } = useCMS('volunteer')

  const isEN = language === 'EN'
  const c = (key, tFallback) => isEN ? (cms?.[key] || tFallback) : tFallback

  const sectionEye = c('section_eye', t.sectionEye)
  const title1     = c('title1',      t.title1)
  const title2     = c('title2',      t.title2)

  const bgColor   = cms?.bg_color || ''
  const bgImage   = cms?.bg_image || ''
  const bgOpacity = parseFloat(cms?.bg_overlay_opacity || '0.4') || 0.4

  return (
    <section
      id="get-involved"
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
        <div className="mb-16 opacity-0 animate-[slideIn_0.8s_ease-out_0.2s_forwards]">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-8 h-0.5 bg-sea-green"></div>
            <span className="text-xs font-mono tracking-wider text-sea-green">{sectionEye}</span>
          </div>
          <h2 className="text-5xl font-bold">
            {title1} <em className="italic text-orchid-dk font-light">{title2}</em>
          </h2>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.actions.map((action, idx) => {
            const Icon = ICONS[idx]
            const isPrimary = idx === 0
            return (
              <div
                key={idx}
                className={`p-8 rounded-lg border transition opacity-0 animate-[slideIn_0.8s_ease-out_forwards] ${
                  isPrimary
                    ? 'bg-sea-green text-white border-sea-green'
                    : 'bg-thistle-100 text-gray-900 border-gray-300 hover:border-orchid-lt'
                }`}
                style={{ animationDelay: `${0.3 + idx * 0.08}s` }}
              >
                <Icon className={`w-8 h-8 mb-4 ${isPrimary ? 'text-white' : 'text-sea-green'}`} />
                <h3 className="text-xl font-bold mb-3">{action.title}</h3>
                <p className={`mb-6 leading-relaxed ${isPrimary ? 'text-white/90' : 'text-gray-700'}`}>
                  {action.description}
                </p>
                <a
                  href={HREFS[idx]}
                  className={`inline-flex items-center gap-2 px-6 py-2 rounded-full font-bold text-sm transition ${BUTTON_STYLES[idx]}`}
                >
                  {action.buttonText}
                  <ArrowRight size={16} />
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
