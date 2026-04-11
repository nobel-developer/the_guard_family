import { useContext } from 'react'
import { LanguageContext } from '../contexts/LanguageContext'
import { TEAM_TRANSLATIONS } from '../i18n/translations'
import { useCMS } from '../hooks/useCMS'

export default function Team() {
  const { language } = useContext(LanguageContext)
  const t = TEAM_TRANSLATIONS[language] || TEAM_TRANSLATIONS.EN
  const { data: cms } = useCMS('team')

  const isEN = language === 'EN'
  const c = (key, tFallback) => isEN ? (cms?.[key] || tFallback) : tFallback

  const sectionEye = c('section_eye', t.sectionEye)
  const title1     = c('title1',      t.title1)
  const title2     = c('title2',      t.title2)
  const comingSoon = c('coming_soon', t.comingSoon)

  // Parse team members from CMS (EN only), fallback to translation team array
  let members = t.team
  if (isEN && cms?.members) {
    try { members = JSON.parse(cms.members) } catch {}
  }

  const bgColor   = cms?.bg_color || ''
  const bgImage   = cms?.bg_image || ''
  const bgOpacity = parseFloat(cms?.bg_overlay_opacity || '0.4') || 0.4

  return (
    <section
      id="team"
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
        {/* Header */}
        <div className="mb-16 opacity-0 animate-[slideIn_0.8s_ease-out_0.2s_forwards]">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-8 h-0.5 bg-sea-green"></div>
            <span className="text-xs font-mono tracking-wider text-sea-green">{sectionEye}</span>
          </div>
          <h2 className="text-5xl font-bold mb-3">
            {title1} <em className="italic text-orchid-dk font-light">{title2}</em>
          </h2>
          <p className="text-gray-600 italic">{comingSoon}</p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {members.map((member, idx) => (
            <div
              key={idx}
              className="opacity-0 animate-[slideIn_0.8s_ease-out_forwards]"
              style={{ animationDelay: `${0.3 + idx * 0.08}s` }}
            >
              {/* Avatar */}
              <div className="relative mb-4 aspect-square bg-thistle-300 rounded-lg flex items-center justify-center font-bold text-4xl text-gray-900 border border-gray-300 group cursor-default">
                {member.avatar_url ? (
                  <img
                    src={member.avatar_url}
                    alt={member.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                ) : (
                  <span>{member.initials}</span>
                )}
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-white/95 rounded-lg flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition p-4 text-center">
                  <div className="text-sm text-gray-700 leading-relaxed prose max-w-none" dangerouslySetInnerHTML={{ __html: member.bio }} />
                </div>
              </div>

              {/* Info */}
              <h3 className="font-bold text-gray-900">{member.name}</h3>
              <p className="text-xs font-mono tracking-wider text-sea-green mt-1">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
