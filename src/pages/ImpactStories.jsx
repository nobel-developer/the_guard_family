import React, { useContext } from 'react'
import { LanguageContext } from '../contexts/LanguageContext'
import { IMPACT_STORIES_TRANSLATIONS } from '../i18n/translations'
import Impact from '../components/Impact'
import { useCMS } from '../hooks/useCMS'
import { useSEO } from '../hooks/useSEO'

export default function ImpactStories() {
  useSEO('Impact Stories | Guard Family Foundation', 'Read real stories of transformation from displaced youth supported by the Guard Family Foundation in Rwanda.')
  const { language } = useContext(LanguageContext)
  const t = IMPACT_STORIES_TRANSLATIONS[language] || IMPACT_STORIES_TRANSLATIONS.EN
  const { data: cms } = useCMS('impact')

  const isEN = language === 'EN'

  // Stories: same data the Impact component shows, plus this extended grid
  let stories = t.stories || []
  if (isEN && cms?.stories) {
    try { const parsed = JSON.parse(cms.stories); if (parsed.length) stories = parsed } catch {}
  }

  const sectionEye = isEN ? (cms?.stories_eye || t.sectionEye) : t.sectionEye
  const title      = isEN ? (cms?.stories_title || t.title)    : t.title

  return (
    <div className="pt-16">
      <Impact />

      {/* Extended stories grid — uses same impact.stories CMS data */}
      <section className="py-20 px-5 bg-thistle-100">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-8 h-0.5 bg-sea-green"></div>
              <span className="text-xs font-mono tracking-wider text-sea-green">{sectionEye}</span>
            </div>
            <h2 className="text-4xl font-bold">{title}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {stories.map((story, idx) => (
              <div
                key={idx}
                className="p-8 bg-white rounded-lg border border-gray-300 hover:border-orchid-lt hover:shadow-md transition"
              >
                <div className="text-3xl mb-3">{story.icon || '🌱'}</div>
                <div className="text-xs font-mono tracking-wider text-sea-green mb-2">{story.type}</div>
                <h3 className="font-bold text-lg text-gray-900 mb-3">{story.title}</h3>
                <div className="text-gray-700 leading-relaxed prose max-w-none"
                  dangerouslySetInnerHTML={{ __html: story.description }} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
