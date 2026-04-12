import { useState, useContext } from 'react'
import { sanitize } from '../lib/sanitize'
import { Users, Heart, Briefcase, Star, Send } from 'lucide-react'
import { LanguageContext } from '../contexts/LanguageContext'
import { JOINUS_TRANSLATIONS } from '../i18n/translations'
import AvatarUpload from '../components/AvatarUpload'
import { useCMS } from '../hooks/useCMS'
import { useSEO } from '../hooks/useSEO'

const ICON_MAP = { Users, Heart, Briefcase, Star }

export default function JoinUs() {
  useSEO('Join Us | Guard Family Foundation', 'Join the Guard Family Foundation as a volunteer, donor, partner, or board member and help empower displaced youth in Rwanda.')
  const { language } = useContext(LanguageContext)
  const t = JOINUS_TRANSLATIONS[language] || JOINUS_TRANSLATIONS.EN
  const { data: cms } = useCMS('joinus')

  const isEN = language === 'EN'
  const c = (key, fallback) => isEN ? (cms?.[key] || fallback) : fallback

  const bgColor = cms?.bg_color || ''
  const bgImage = cms?.bg_image || ''

  // Default hardcoded roles
  const DEFAULT_ROLES = [
    {
      value: 'Volunteer',
      icon: 'Users',
      emoji: '🙋',
      label: t.volunteer,
      description: t.volunteerDesc || 'Give your time and skills to directly support our youth programmes.',
    },
    {
      value: 'Donor',
      icon: 'Heart',
      emoji: '💝',
      label: t.donor,
      description: t.donorDesc || 'Fund the work that keeps young people in school and on track.',
    },
    {
      value: 'Partner',
      icon: 'Briefcase',
      emoji: '🤝',
      label: t.partner,
      description: t.partnerDesc || 'Bring your organisation alongside ours for shared impact.',
    },
    {
      value: 'Board Member',
      icon: 'Star',
      emoji: '⭐',
      label: t.boardMember,
      description: t.boardMemberDesc || 'Help govern and grow the Foundation at a strategic level.',
    },
  ]

  // Roles from CMS (EN only), fall back to defaults
  let ROLES = DEFAULT_ROLES
  if (isEN && cms?.roles) {
    try {
      const parsed = JSON.parse(cms.roles)
      if (Array.isArray(parsed) && parsed.length) {
        ROLES = parsed.map((r) => ({
          value: r.value || r.label?.toLowerCase().replace(/\s/g, '_') || 'role',
          icon: r.icon || 'Star',
          emoji: r.emoji || '🌟',
          label: r.label || '',
          description: r.description || '',
        }))
      }
    } catch {}
  }

  // Page text from CMS
  const sectionEye   = c('section_eye',   t.sectionEye)
  const pageTitle    = c('title',         t.title || 'Be part of something')
  const pageDesc     = c('description',   t.description)
  const formHeading  = c('form_heading',  t.formHeading || 'Tell us about yourself')
  const submitText   = c('submit_text',   t.submitBtn || 'Submit Application')
  const successHead  = c('success_heading', t.successHeading)
  const successMsg   = c('success_message', t.successMessage)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: '',
    message: '',
    profile_picture_url: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001'
      const res = await fetch(`${API_BASE}/api/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setSubmitted(true)
        setFormData({ name: '', email: '', phone: '', role: '', message: '', profile_picture_url: '' })
      } else {
        setError(data.error || t.errorGeneral)
      }
    } catch {
      setError(t.errorNetwork)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="pt-16">
      <section
        className="py-20 px-5 relative overflow-hidden"
        aria-labelledby="join-heading"
        style={bgColor ? { backgroundColor: bgColor } : {}}
      >
        {bgImage && (
          <div className="absolute inset-0 bg-cover bg-center pointer-events-none opacity-30"
            style={{ backgroundImage: `url(${bgImage})` }} />
        )}
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* ── Left: intro ───────────────────────────────────────────── */}
            <div>
              <div className="inline-flex items-center gap-3 mb-6 opacity-0 animate-[slideIn_0.7s_ease-out_0.2s_forwards]">
                <div className="w-8 h-0.5 bg-sea-green" aria-hidden="true"></div>
                <span className="text-xs font-mono tracking-wider text-sea-green">{sectionEye}</span>
              </div>

              <h1
                id="join-heading"
                className="text-5xl font-bold mb-6 opacity-0 animate-[slideIn_0.8s_ease-out_0.35s_forwards]"
              >
                {pageTitle.split('something').map((part, idx) => (
                  <span key={idx}>
                    {part}
                    {idx === 0 && <em className="italic text-orchid-dk font-light">something</em>}
                  </span>
                ))}
              </h1>

              <p className="text-lg text-gray-700 mb-10 leading-relaxed opacity-0 animate-[slideIn_0.8s_ease-out_0.5s_forwards] prose max-w-none"
                dangerouslySetInnerHTML={{ __html: sanitize(pageDesc) }} />

              {/* Role cards */}
              <ul
                className="space-y-4 opacity-0 animate-[slideIn_0.8s_ease-out_0.6s_forwards]"
                aria-label="Ways to get involved"
              >
                {ROLES.map((role) => {
                  const IconComp = ICON_MAP[role.icon] || Star
                  return (
                    <li
                      key={role.value}
                      className="flex items-start gap-4 p-5 border border-gray-300 rounded-lg bg-white hover:border-orchid-lt transition cursor-default"
                    >
                      {role.emoji
                        ? <span className="text-xl flex-shrink-0 mt-0.5">{role.emoji}</span>
                        : <IconComp className="w-5 h-5 text-sea-green flex-shrink-0 mt-0.5" aria-hidden="true" />
                      }
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{role.label}</p>
                        <p className="text-sm text-gray-600 mt-0.5 prose max-w-none" dangerouslySetInnerHTML={{ __html: sanitize(role.description) }} />
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* ── Right: form ───────────────────────────────────────────── */}
            <div
              className="bg-thistle-100 p-8 rounded-lg border border-gray-300 opacity-0 animate-[slideIn_0.8s_ease-out_0.4s_forwards]"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                {formHeading}
              </h2>

              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-6 rounded-lg text-white text-center"
                  style={{ background: 'var(--sea-green)' }}
                >
                  <p className="font-bold text-lg mb-1">{successHead}</p>
                  <p className="text-sm opacity-90">
                    {successMsg}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate aria-label="Join Us form">

                  {/* Profile picture */}
                  <div className="flex justify-center mb-6">
                    <AvatarUpload
                      bucket="profile-pictures"
                      path="join/"
                      value={formData.profile_picture_url}
                      onChange={(url) => setFormData((p) => ({ ...p, profile_picture_url: url }))}
                      label="Profile Picture (optional)"
                      size={88}
                      initials={formData.name ? formData.name.charAt(0).toUpperCase() : '?'}
                    />
                  </div>

                  {/* Full Name */}
                  <div className="mb-4">
                    <label
                      htmlFor="join-name"
                      className="block text-xs font-mono tracking-wider text-gray-600 mb-2"
                    >
                      {t.fullNameLabel} <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="join-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={t.fullNamePlaceholder}
                      required
                      aria-required="true"
                      autoComplete="name"
                      className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-sea-green focus:ring-1 focus:ring-sea-green bg-white"
                    />
                  </div>

                  {/* Email */}
                  <div className="mb-4">
                    <label
                      htmlFor="join-email"
                      className="block text-xs font-mono tracking-wider text-gray-600 mb-2"
                    >
                      {t.emailLabel} <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="join-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={t.emailPlaceholder}
                      required
                      aria-required="true"
                      autoComplete="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-sea-green focus:ring-1 focus:ring-sea-green bg-white"
                    />
                  </div>

                  {/* Phone */}
                  <div className="mb-4">
                    <label
                      htmlFor="join-phone"
                      className="block text-xs font-mono tracking-wider text-gray-600 mb-2"
                    >
                      {t.phoneLabel} <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="join-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder={t.phonePlaceholder}
                      required
                      aria-required="true"
                      aria-describedby="join-phone-hint"
                      autoComplete="tel"
                      className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-sea-green focus:ring-1 focus:ring-sea-green bg-white"
                    />
                    <p id="join-phone-hint" className="text-xs text-gray-500 mt-1">
                      {t.phoneHint}
                    </p>
                  </div>

                  {/* Role interest */}
                  <div className="mb-4">
                    <label
                      htmlFor="join-role"
                      className="block text-xs font-mono tracking-wider text-gray-600 mb-2"
                    >
                      {t.roleLabel} <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="join-role"
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      required
                      aria-required="true"
                      className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-sea-green focus:ring-1 focus:ring-sea-green bg-white text-gray-900"
                    >
                      <option value="">{t.selectRolePlaceholder}</option>
                      {ROLES.map(({ value, label }) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div className="mb-6">
                    <label
                      htmlFor="join-message"
                      className="block text-xs font-mono tracking-wider text-gray-600 mb-2"
                    >
                      {t.messageLabel}{' '}
                      <span className="text-gray-400 normal-case font-sans tracking-normal">
                        ({t.optional})
                      </span>
                    </label>
                    <textarea
                      id="join-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={t.messagePlaceholder}
                      rows="4"
                      aria-describedby="join-message-hint"
                      className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-sea-green focus:ring-1 focus:ring-sea-green bg-white resize-none"
                    />
                    <p id="join-message-hint" className="sr-only">
                      {t.messageHint}
                    </p>
                  </div>

                  {/* Error */}
                  {error && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="mb-4 p-4 bg-red-600 text-white rounded text-sm"
                    >
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    aria-busy={loading}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-sea-green text-white rounded-full font-bold hover:bg-sea-green-lt transition disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-sea-green focus:ring-offset-2"
                  >
                    {loading ? (
                      <>
                        <span
                          className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
                          aria-hidden="true"
                        />
                        {t.sendingBtn}
                      </>
                    ) : (
                      <>
                        <Send size={16} aria-hidden="true" />
                        {t.submitBtn}
                      </>
                    )}
                  </button>

                  <p className="text-xs text-gray-500 text-center mt-4">
                    {t.privacyNote}
                  </p>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
