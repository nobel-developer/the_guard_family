import { useState, useEffect, useContext, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Globe, ChevronDown, Settings } from 'lucide-react'
import { LanguageContext } from '../contexts/LanguageContext'
import { SUPPORTED_LANGUAGES, NAV_TRANSLATIONS } from '../i18n/translations'
import { useCMS } from '../hooks/useCMS'
import { useFeatureFlags } from '../hooks/useFeatureFlags'
import logo from '../assets/logo.jpg'

const languageOptions = {
  EN: 'English',
  FR: 'Français',
  SW: 'Kiswahili',
  ES: 'Español',
  AR: 'العربية',
  PT: 'Português',
}

// Group labels per language
const GROUP_LABELS = {
  EN: { about: 'About Us',      programs: 'Programs',    getInvolved: 'Get Involved', more: 'More' },
  FR: { about: 'À Propos',      programs: 'Programmes',  getInvolved: 'S\'impliquer', more: 'Plus' },
  SW: { about: 'Kuhusu Sisi',   programs: 'Programu',    getInvolved: 'Shiriki',      more: 'Zaidi' },
  ES: { about: 'Acerca de',     programs: 'Programas',   getInvolved: 'Participar',   more: 'Más' },
  AR: { about: 'من نحن',        programs: 'البرامج',     getInvolved: 'شارك',         more: 'المزيد' },
  PT: { about: 'Sobre Nós',     programs: 'Programas',   getInvolved: 'Participar',   more: 'Mais' },
}

// Extra labels not in NAV_TRANSLATIONS
const EXTRA_LABELS = {
  EN: { library: 'Free Library', joinUs: 'Join Us', opportunities: 'Opportunities', suggest: 'Suggest to Us', partners: 'Partners' },
  FR: { library: 'Bibliothèque', joinUs: 'Rejoignez-nous', opportunities: 'Opportunités', suggest: 'Suggérer', partners: 'Partenaires' },
  SW: { library: 'Maktaba', joinUs: 'Jiunge Nasi', opportunities: 'Fursa', suggest: 'Pendekeza', partners: 'Washirika' },
  ES: { library: 'Biblioteca', joinUs: 'Únete', opportunities: 'Oportunidades', suggest: 'Sugerir', partners: 'Socios' },
  AR: { library: 'المكتبة', joinUs: 'انضم إلينا', opportunities: 'الفرص', suggest: 'اقترح', partners: 'الشركاء' },
  PT: { library: 'Biblioteca', joinUs: 'Junte-se', opportunities: 'Oportunidades', suggest: 'Sugerir', partners: 'Parceiros' },
}

function buildMenuData(t, e, isEnabled) {
  const programs = [
    { label: t.projects, to: '/projects' },
    { label: t.gallery,  to: '/gallery' },
  ]
  if (isEnabled('newsletter_signups'))  programs.splice(1, 0, { label: t.newsletter, to: '/newsletter' })
  if (isEnabled('public_library'))      programs.push({ label: e.library, to: '/library' })

  const getInvolved = []
  if (isEnabled('volunteer_applications')) getInvolved.push({ label: t.volunteer, to: '/volunteer' })
  if (isEnabled('donations_page'))         getInvolved.push({ label: t.donate,    to: '/donate' })
  getInvolved.push({ label: e.joinUs, to: '/join' })
  if (isEnabled('opportunities_page'))     getInvolved.push({ label: e.opportunities, to: '/opportunities' })
  getInvolved.push({ label: e.partners, to: '/partners' })

  return {
    about: [
      { label: t.organisation, to: '/our-organisation' },
      { label: t.team,         to: '/team' },
      { label: t.impact,       to: '/impact-stories' },
      { label: 'FAQ',          to: '/faq' },
    ],
    programs,
    getInvolved,
    more: [
      { label: t.contact,  to: '/contact' },
      { label: e.suggest,  to: '/suggest' },
    ],
  }
}

export default function Navigation() {
  const [isOpen, setIsOpen]               = useState(false)
  const [isScrolled, setIsScrolled]       = useState(false)
  const [isLangOpen, setIsLangOpen]       = useState(false)
  const [mobileSection, setMobileSection] = useState(null)
  const langRef  = useRef(null)
  const location = useLocation()

  const { language, setLanguage } = useContext(LanguageContext)

  const { data: navCms }          = useCMS('navbar')
  const { isEnabled }             = useFeatureFlags()

  const t        = NAV_TRANSLATIONS[language]     || NAV_TRANSLATIONS.EN
  const e        = EXTRA_LABELS[language]         || EXTRA_LABELS.EN
  const groups   = GROUP_LABELS[language]         || GROUP_LABELS.EN
  const menuData = buildMenuData(t, e, isEnabled)

  // Dynamic values with fallbacks
  // Guard: never let the top-right CTA (or mobile CTA) become a Join Us button —
  // that link lives in the Get Involved dropdown only.
  const brandName    = navCms?.brand_name    || 'THE GUARD FAMILY'
  const brandTagline = navCms?.brand_tagline || 'Protecting Futures'
  const _rawCtaLink  = navCms?.cta_link || '/donate'
  const _rawCtaText  = navCms?.cta_text || ''
  const _isJoin      = _rawCtaLink === '/join'
                    || /^\/join/i.test(_rawCtaLink)
                    || /join\s*us/i.test(_rawCtaText)
  const ctaLink      = _isJoin ? '/donate' : _rawCtaLink
  const ctaText      = _isJoin ? (t.donate || 'Donate') : (_rawCtaText || t.donate)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
    setMobileSection(null)
  }, [location.pathname])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setIsLangOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const isActive = (to) => location.pathname === to

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-all bg-white ${
        isScrolled ? 'shadow-sm border-gray-200' : 'border-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-5 py-3 gap-3">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 flex-shrink-0">
          <img src={navCms?.logo_url || logo} alt="The Guard Family logo" className="h-14 w-auto" />
          <div className="hidden lg:block">
            <p className="text-sm font-bold tracking-wider text-[#1A3C2E]">{brandName}</p>
            <p className="text-xs text-gray-600">{brandTagline}</p>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden xl:flex items-center gap-2">
          <Link
            to="/"
            className={`px-3 py-2 text-sm font-medium rounded transition ${
              isActive('/') ? 'bg-sea-green text-white' : 'text-[#1A1A1A] hover:bg-gray-100 hover:text-[#1A3C2E]'
            }`}
          >
            {t.home}
          </Link>
          <DesktopGroup title={groups.about}      items={menuData.about}       location={location} directTo="/our-organisation" />
          <DesktopGroup title={groups.programs}   items={menuData.programs}    location={location} />
          <DesktopGroup title={groups.getInvolved}items={menuData.getInvolved} location={location} />
          <DesktopGroup title={groups.more}       items={menuData.more}        location={location} />
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* Language switcher */}
          <div ref={langRef} className="relative">
            <button
              onClick={() => setIsLangOpen((s) => !s)}
              className="flex items-center gap-1.5 px-3 py-2 border border-sea-green text-sea-green rounded-lg text-sm font-semibold hover:bg-gray-50 transition"
            >
              <Globe size={16} />
              {language} — {languageOptions[language]}
            </button>
            {isLangOpen && (
              <div className="absolute right-0 top-full mt-1 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                {SUPPORTED_LANGUAGES.map(({ code, label }) => {
                  const selected = language === code
                  return (
                    <button
                      key={code}
                      onClick={() => { setLanguage(code); setIsLangOpen(false) }}
                      className={`w-full px-4 py-2 text-sm font-medium rounded-lg text-left flex items-center gap-2 transition ${
                        selected
                          ? 'bg-sea-green text-white'
                          : 'bg-white text-gray-800 hover:bg-sea-green/10 hover:text-sea-green'
                      }`}
                    >
                      <span className={`${selected ? 'text-white' : 'text-[#1A3C2E]'} font-bold`}>{code}</span>
                      <span>{label}</span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Admin panel links — small, discrete, always accessible */}
          <Link
            to="/admin"
            className="px-3 py-2 text-xs font-semibold text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition"
            title="Admin Panel"
          >
            Admin
          </Link>
          <Link
            to="/superadmin"
            className="px-3 py-2 text-xs font-semibold text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition"
            title="Super Admin Panel"
          >
            Super Admin
          </Link>

          {/* Donate / CTA */}
          <Link
            to={ctaLink}
            className={`px-4 py-2 text-sm font-bold rounded-lg text-white transition ${
              isActive(ctaLink) ? 'bg-sea-green shadow' : 'bg-sea-green hover:bg-[#163827]'
            }`}
          >
            {ctaText}
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen((s) => !s)}
            className="xl:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100 transition"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="xl:hidden border-t border-gray-200 bg-white">
          <MobileMenu
            location={location}
            mobileSection={mobileSection}
            setMobileSection={setMobileSection}
            setIsOpen={setIsOpen}
            ctaText={ctaText}
            ctaLink={ctaLink}
            menuData={menuData}
            groups={groups}
            t={t}
          />
        </div>
      )}
    </nav>
  )
}

function DesktopGroup({ title, items, location, directTo }) {
  const active = items.some((item) => location.pathname === item.to) ||
                 (directTo && location.pathname === directTo)

  const trigger = directTo ? (
    <Link
      to={directTo}
      className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded transition ${
        active ? 'bg-sea-green text-white' : 'text-[#1A1A1A] hover:bg-gray-100 hover:text-[#1A3C2E]'
      }`}
    >
      {title}
      <ChevronDown className="w-3 h-3 transition-transform duration-300 group-hover:rotate-180" />
    </Link>
  ) : (
    <button
      className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded transition ${
        active ? 'bg-sea-green text-white' : 'text-[#1A1A1A] hover:bg-gray-100 hover:text-[#1A3C2E]'
      }`}
      type="button"
    >
      {title}
      <ChevronDown className="w-3 h-3 transition-transform duration-300 group-hover:rotate-180" />
    </button>
  )

  return (
    <div className="relative group">
      {trigger}
      <div className="absolute left-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-1 group-hover:translate-y-0 transition-all duration-200 z-50">
        {items.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            className={`block px-4 py-2 text-sm rounded transition ${
              location.pathname === to ? 'bg-sea-green text-white' : 'text-gray-700 hover:bg-[#D9CEBC] hover:text-[#1A3C2E]'
            }`}
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
  )
}

function MobileMenu({ location, mobileSection, setMobileSection, setIsOpen, ctaText, ctaLink, menuData, groups, t }) {
  const menus = [
    { name: groups.about,       key: 'about',       items: menuData.about },
    { name: groups.programs,    key: 'programs',    items: menuData.programs },
    { name: groups.getInvolved, key: 'getInvolved', items: menuData.getInvolved },
    { name: groups.more,        key: 'more',        items: menuData.more },
  ]

  return (
    <div className="px-4 py-4 space-y-2">
      <Link
        to="/"
        onClick={() => setIsOpen(false)}
        className={`block px-3 py-2 rounded text-base font-medium ${
          location.pathname === '/' ? 'bg-sea-green text-white' : 'text-gray-800 hover:bg-gray-100'
        }`}
      >
        {t.home}
      </Link>

      {menus.map((menu) => {
        const expanded = mobileSection === menu.key
        return (
          <div key={menu.key} className="border border-gray-200 rounded-lg">
            <button
              onClick={() => setMobileSection(expanded ? null : menu.key)}
              className="w-full flex justify-between items-center px-3 py-2 font-semibold text-gray-800 hover:bg-gray-100 transition"
            >
              {menu.name}
              <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
            </button>
            {expanded && (
              <div className="bg-white">
                {menu.items.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-2 text-sm ${
                      location.pathname === item.to ? 'text-sea-green font-semibold' : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        )
      })}

      <Link
        to={ctaLink}
        onClick={() => setIsOpen(false)}
        className="block px-4 py-2 mt-2 text-center text-sm font-bold text-white bg-sea-green rounded-lg"
      >
        {ctaText}
      </Link>

      {/* Admin access links */}
      <div className="flex gap-2 pt-1">
        <Link
          to="/admin"
          onClick={() => setIsOpen(false)}
          className="flex-1 px-3 py-2 text-xs font-semibold text-center text-gray-500 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
        >
          Admin Panel
        </Link>
        <Link
          to="/superadmin"
          onClick={() => setIsOpen(false)}
          className="flex-1 px-3 py-2 text-xs font-semibold text-center text-gray-500 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
        >
          Super Admin
        </Link>
      </div>
    </div>
  )
}
