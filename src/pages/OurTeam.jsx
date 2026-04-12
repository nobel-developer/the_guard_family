import React, { useContext } from 'react'
import Team from '../components/Team'
import { LanguageContext } from '../contexts/LanguageContext'
import { OUR_TEAM_TRANSLATIONS } from '../i18n/translations'
import { useSEO } from '../hooks/useSEO'

export default function OurTeam() {
  useSEO('Our Team | Guard Family Foundation', 'Meet the dedicated team behind the Guard Family Foundation working to empower displaced youth in Rwanda.')
  const { language } = useContext(LanguageContext)
  const t = OUR_TEAM_TRANSLATIONS[language] || OUR_TEAM_TRANSLATIONS.EN

  return (
    <div className="pt-16">
      <Team />

      {/* Join the team CTA */}
      <section className="py-20 px-5 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 mb-6 justify-center">
            <div className="w-8 h-0.5 bg-sea-green"></div>
            <span className="text-xs font-mono tracking-wider text-sea-green">{t.sectionEye}</span>
            <div className="w-8 h-0.5 bg-sea-green"></div>
          </div>
          <h2 className="text-4xl font-bold mb-6">
            {t.title1} <em className="italic text-orchid-dk font-light">{t.title2}</em>
          </h2>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">{t.description}</p>
          <a
            href="/volunteer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-sea-green text-white rounded-full font-bold text-sm hover:bg-sea-green-lt transition"
          >
            {t.cta}
          </a>
        </div>
      </section>
    </div>
  )
}
