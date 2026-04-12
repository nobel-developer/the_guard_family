import React from 'react'
import About from '../components/About'
import Programs from '../components/Programs'
import NobelTechCafe from '../components/NobelTechCafe'
import { useLanguage } from '../contexts/LanguageContext'
import { useSEO } from '../hooks/useSEO'

export default function OurOrganisation() {
  useSEO('Our Organisation | Guard Family Foundation', 'Learn about the Guard Family Foundation — our mission, vision, programs, and community work empowering displaced youth in Rwanda.')
  const { language } = useLanguage()

  return (
    <div className="pt-16" lang={language.toLowerCase()}>
      <About />
      <Programs />
      <NobelTechCafe />
    </div>
  )
}
