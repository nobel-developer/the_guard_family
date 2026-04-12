import { useState, useContext } from 'react'
import { sanitize } from '../lib/sanitize'
import GetInvolved from '../components/GetInvolved'
import { CheckCircle, Send } from 'lucide-react'
import { LanguageContext } from '../contexts/LanguageContext'
import { VOLUNTEER_TRANSLATIONS } from '../i18n/translations'
import AvatarUpload from '../components/AvatarUpload'
import { useCMS } from '../hooks/useCMS'
import { useFeatureFlags } from '../hooks/useFeatureFlags'
import { useSEO } from '../hooks/useSEO'


export default function Volunteer() {
  useSEO('Volunteer | Guard Family Foundation', 'Volunteer with the Guard Family Foundation in Rwanda. Apply to support displaced youth through mentorship, teaching, and community work.')
  const { language } = useContext(LanguageContext)
  const t = VOLUNTEER_TRANSLATIONS[language] || VOLUNTEER_TRANSLATIONS.EN
  const { data: cms } = useCMS('volunteer')
  const { isEnabled } = useFeatureFlags()

  if (!isEnabled('volunteer_applications')) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center bg-thistle-100 px-4">
        <div className="text-center max-w-md">
          <div className="text-5xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Volunteer Applications Closed</h2>
          <p className="text-gray-600">We are not accepting volunteer applications at this time. Please check back later.</p>
        </div>
      </div>
    )
  }

  const isEN = language === 'EN'
  const c = (key, fallback) => isEN ? (cms?.[key] || fallback) : fallback

  // Roles section labels
  const rolesSectionEye = c('roles_section_eye', t.rolesSectionEye)
  const rolesTitle1     = c('roles_title1',      t.rolesTitle1)
  const rolesTitle2     = c('roles_title2',      t.rolesTitle2)
  const rolesDesc       = c('roles_desc',         t.rolesDesc)
  const rolesBgColor    = cms?.roles_bg_color || ''

  // Apply section labels
  const applySectionEye = c('apply_section_eye', t.applySectionEye)
  const applyTitle1     = c('apply_title1',      t.applyTitle1)
  const applyTitle2     = c('apply_title2',      t.applyTitle2)
  const applyDesc       = c('apply_desc',        t.applyDesc)

  // CMS volunteer roles (EN only), fallback to translation roles
  let roles = t.roles || []
  if (isEN && cms?.roles) {
    try { roles = JSON.parse(cms.roles) } catch {}
  }

  const [formData, setFormData] = useState({
    name: '', email: '', role: '', availability: '', motivation: '', profile_picture_url: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const url = `https://formspree.io/f/${import.meta.env.VITE_FORMSPREE_VOLUNTEER}`
    console.log('[Volunteer] Submitting to:', url)
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      console.log('[Volunteer] Formspree response:', res.status, data)
      if (res.ok) {
        setSubmitted(true)
        setFormData({ name: '', email: '', role: '', availability: '', motivation: '', profile_picture_url: '' })
        setTimeout(() => setSubmitted(false), 7000)
      } else {
        setError(data.errors?.[0]?.message || data.error || t.errorGeneral)
      }
    } catch (err) {
      console.error('[Volunteer] Fetch error:', err)
      setError(t.errorNetwork)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="pt-16">
      <GetInvolved />

      {/* Volunteer Roles */}
      <section
        className="py-20 px-5"
        style={rolesBgColor ? { backgroundColor: rolesBgColor } : { backgroundColor: 'var(--thistle-lt)' }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-8 h-0.5 bg-sea-green"></div>
              <span className="text-xs font-mono tracking-wider text-sea-green">{rolesSectionEye}</span>
            </div>
            <h2 className="text-4xl font-bold mb-4">
              {rolesTitle1} <em className="italic text-orchid-dk font-light">{rolesTitle2}</em>
            </h2>
            <p className="text-gray-700 max-w-2xl prose max-w-none" dangerouslySetInnerHTML={{ __html: sanitize(rolesDesc) }} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {roles.map((role, idx) => (
              <div
                key={idx}
                className="p-6 bg-white rounded-lg border border-gray-300 hover:border-orchid-lt hover:shadow-md transition"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-gray-900">{role.title}</h3>
                  <span className="text-xs font-mono tracking-wider text-sea-green bg-sea-green/10 px-2 py-0.5 rounded-full whitespace-nowrap">
                    {role.commitment}
                  </span>
                </div>
                <div className="text-sm text-gray-600 leading-relaxed mb-4 prose max-w-none"
                  dangerouslySetInnerHTML={{ __html: role.description }} />
                {Array.isArray(role.skills) && role.skills.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {role.skills.map((skill, i) => (
                      <span key={i} className="inline-flex items-center gap-1 text-xs text-gray-600">
                        <CheckCircle size={11} className="text-sea-green flex-shrink-0" />
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
                {typeof role.skills === 'string' && role.skills && (
                  <p className="text-xs text-sea-green font-mono">{role.skills}</p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12">
            <div className="max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="w-8 h-0.5 bg-sea-green"></div>
                <span className="text-xs font-mono tracking-wider text-sea-green">{applySectionEye}</span>
              </div>
              <h3 className="text-3xl font-bold mb-3">
                {applyTitle1} <em className="italic text-orchid-dk font-light">{applyTitle2}</em>
              </h3>
              <p className="text-gray-700 mb-8 prose max-w-none" dangerouslySetInnerHTML={{ __html: sanitize(applyDesc) }} />

              <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg border border-gray-300">

                {/* Profile picture */}
                <div className="flex justify-center mb-6">
                  <AvatarUpload
                    bucket="profile-pictures"
                    path="volunteers/"
                    value={formData.profile_picture_url}
                    onChange={(url) => setFormData((p) => ({ ...p, profile_picture_url: url }))}
                    label="Profile Picture (optional)"
                    size={88}
                    initials={formData.name ? formData.name.charAt(0).toUpperCase() : '?'}
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-xs font-mono tracking-wider text-gray-600 mb-2">{t.nameLabel}</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.namePlaceholder}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-sea-green bg-thistle-100 text-[#1A3C2E]"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-xs font-mono tracking-wider text-gray-600 mb-2">{t.emailLabel}</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t.emailPlaceholder}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-sea-green bg-thistle-100 text-[#1A3C2E]"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-xs font-mono tracking-wider text-gray-600 mb-2">{t.roleLabel}</label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-sea-green bg-thistle-100 text-[#1A3C2E]"
                  >
                    <option value="">{t.roleDefault}</option>
                    {t.roles.map((r) => (
                      <option key={r.title} value={r.title}>{r.title}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-4">
                  <label className="block text-xs font-mono tracking-wider text-gray-600 mb-2">{t.availabilityLabel}</label>
                  <input
                    type="text"
                    name="availability"
                    value={formData.availability}
                    onChange={handleChange}
                    placeholder={t.availabilityPlaceholder}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-sea-green bg-thistle-100 text-[#1A3C2E]"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-xs font-mono tracking-wider text-gray-600 mb-2">
                    {t.motivationLabel} <span className="text-gray-400 normal-case font-sans">{t.motivationOptional}</span>
                  </label>
                  <textarea
                    name="motivation"
                    value={formData.motivation}
                    onChange={handleChange}
                    placeholder={t.motivationPlaceholder}
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-sea-green bg-thistle-100 text-[#1A3C2E]"
                  />
                </div>

                {error && (
                  <div className="mb-4 p-4 bg-red-600 text-white rounded text-sm">{error}</div>
                )}

                {submitted && (
                  <div className="mb-4 p-4 rounded text-sm text-white" style={{ background: 'var(--sea-green)' }}>
                    {t.successMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-sea-green text-white rounded-full font-bold hover:bg-sea-green-lt transition disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <Send size={16} />
                  {loading ? t.sendingBtn : t.submitBtn}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
