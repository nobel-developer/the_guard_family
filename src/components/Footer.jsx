import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Facebook, Instagram, Twitter, Linkedin, Youtube, ArrowUp } from 'lucide-react'
import { LanguageContext } from '../contexts/LanguageContext'
import { FOOTER_TRANSLATIONS } from '../i18n/translations'
import { useCMS } from '../hooks/useCMS'
import logo from '../assets/logo.jpg'

export default function Footer() {
  const { language } = useContext(LanguageContext)
  const t = FOOTER_TRANSLATIONS[language] || FOOTER_TRANSLATIONS.EN
  const { data: footerCms } = useCMS('footer')
  const { data: contactCms } = useCMS('contact')
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 320)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleBackToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  const tagline      = footerCms?.tagline       || 'A Rwanda-based NGO fostering fair access to education, youth empowerment, and community resilience through mentorship, scholarships, and sustainable projects.'
  const copyright    = footerCms?.copyright     || 'The Guard Family Foundation. All rights reserved.'
  const madeWith     = footerCms?.made_with     || 'Made with purpose for youth impact and community growth.'
  const facebookUrl  = footerCms?.facebook_url  || 'https://facebook.com'
  const instagramUrl = footerCms?.instagram_url || 'https://instagram.com'
  const twitterUrl   = footerCms?.twitter_url   || 'https://twitter.com'
  const linkedinUrl  = footerCms?.linkedin_url  || 'https://linkedin.com'
  const youtubeUrl   = footerCms?.youtube_url   || ''
  const tiktokUrl    = footerCms?.tiktok_url    || ''

  const email   = contactCms?.email   || 'theguardfamilyf@gmail.com'
  const phone   = contactCms?.phone   || '+250 792 048 080'
  const address = contactCms?.address || 'Kigali, Rwanda'

  const quickLinks = [
    { label: t.ourOrganisation || 'Our Organisation', to: '/our-organisation' },
    { label: t.ourTeam        || 'Our Team',          to: '/team' },
    { label: t.impactStories  || 'Story of Impacts',  to: '/impact-stories' },
    { label: t.ourProjects    || 'Projects',           to: '/projects' },
  ]

  return (
    <footer className="bg-[#0A1628] border-t border-[#15304b] text-[#CBD5E1] py-16">
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <img src={logo} alt="The Guard Family logo" style={{ height: '50px', width: 'auto' }} />
              <p className="font-bold text-lg text-white">The Guard Family</p>
            </div>
            <div className="text-sm text-[#CBD5E1] leading-relaxed prose prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: tagline }} />
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-3">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <Link to={link.to} className="text-sm text-[#CBD5E1] hover:text-white transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programmes */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-3">Programmes</h4>
            <ul className="space-y-2">
              <li><Link to="/volunteer"    className="text-sm text-[#CBD5E1] hover:text-white transition">Volunteer</Link></li>
              <li><Link to="/newsletter"   className="text-sm text-[#CBD5E1] hover:text-white transition">Newsletter</Link></li>
              <li><Link to="/scholarships" className="text-sm text-[#CBD5E1] hover:text-white transition">Scholarships</Link></li>
              <li><Link to="/donate"       className="text-sm text-[#CBD5E1] hover:text-white transition">Donate</Link></li>
            </ul>
          </div>

          {/* Contact + Social */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-3">Contact</h4>
            <p className="text-sm text-[#CBD5E1]">Email: {email}</p>
            <p className="text-sm text-[#CBD5E1]">Phone: {phone}</p>
            <p className="text-sm text-[#CBD5E1] mt-2">Address: {address}</p>
            <div className="flex items-center gap-3 mt-4 flex-wrap">
              {facebookUrl  && <a href={facebookUrl}  target="_blank" rel="noreferrer" aria-label="Facebook"  className="text-white hover:text-[#CBD5E1]"><Facebook  size={20} /></a>}
              {instagramUrl && <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram" className="text-white hover:text-[#CBD5E1]"><Instagram size={20} /></a>}
              {twitterUrl   && <a href={twitterUrl}   target="_blank" rel="noreferrer" aria-label="Twitter"   className="text-white hover:text-[#CBD5E1]"><Twitter   size={20} /></a>}
              {linkedinUrl  && <a href={linkedinUrl}  target="_blank" rel="noreferrer" aria-label="LinkedIn"  className="text-white hover:text-[#CBD5E1]"><Linkedin  size={20} /></a>}
              {youtubeUrl   && <a href={youtubeUrl}   target="_blank" rel="noreferrer" aria-label="YouTube"   className="text-white hover:text-[#CBD5E1]"><Youtube   size={20} /></a>}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#15304b] pt-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 text-xs text-[#CBD5E1]">
          <p>© {new Date().getFullYear()} {copyright}</p>
          <p>{madeWith}</p>
        </div>
      </div>

      <button
        className={`back-to-top ${showTop ? 'visible' : ''}`}
        aria-label="Back to top"
        onClick={handleBackToTop}
      >
        <ArrowUp size={18} />
      </button>
    </footer>
  )
}
