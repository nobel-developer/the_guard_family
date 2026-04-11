import React from 'react'
import About from '../components/About'
import Programs from '../components/Programs'
import NobelTechCafe from '../components/NobelTechCafe'
import { useLanguage } from '../contexts/LanguageContext'

export default function OurOrganisation() {
  const { language } = useLanguage()

  return (
    <div className="pt-16" lang={language.toLowerCase()}>
      <About />
      <Programs />
      <NobelTechCafe />
    </div>
  )
}
