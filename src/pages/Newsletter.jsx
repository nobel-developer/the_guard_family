import React, { useState, useContext } from 'react'
import { Mail, ArrowRight } from 'lucide-react'
import { LanguageContext } from '../contexts/LanguageContext'
import { NEWSLETTER_TRANSLATIONS } from '../i18n/translations'
import { useFeatureFlags } from '../hooks/useFeatureFlags'
import { useCMS } from '../hooks/useCMS'
import { useSEO } from '../hooks/useSEO'

export default function Newsletter() {
  useSEO('Newsletter | Guard Family Foundation', 'Subscribe to the Guard Family Foundation newsletter for updates on our work, impact stories, and opportunities to help.')
  const { language } = useContext(LanguageContext)
  const t = NEWSLETTER_TRANSLATIONS[language] || NEWSLETTER_TRANSLATIONS.EN
  const { isEnabled } = useFeatureFlags()
  const { data: cms } = useCMS('newsletter')

  const isEN = language === 'EN'
  const c = (key, fallback) => isEN ? (cms?.[key] || fallback) : fallback

  // Issues: try CMS JSON first (EN only), fall back to translation past issues
  let pastIssues = t.pastIssues || []
  if (isEN && cms?.issues) {
    try {
      const parsed = JSON.parse(cms.issues)
      if (Array.isArray(parsed) && parsed.length) pastIssues = parsed
    } catch {}
  }

  const formHeading  = c('form_heading',    t.formHeading    || 'Stay in the Loop')
  const nameLabel    = c('name_label',      t.nameLabel      || 'Name')
  const namePlaceholder = c('name_placeholder', t.namePlaceholder || 'Your name (optional)')
  const emailLabel   = c('email_label',     t.emailLabel     || 'Email Address')
  const emailPlaceholder = c('email_placeholder', t.emailPlaceholder || 'your.email@example.com')
  const subscribeBtn = c('subscribe_btn',   t.subscribeBtn   || 'Subscribe Now')
  const privacyNote  = c('privacy_note',    t.privacyNote    || 'We respect your privacy. Unsubscribe at any time.')
  const pastIssuesBg = cms?.past_issues_bg_color || ''
  const heroBg    = cms?.bg_color || ''
  const heroImage = cms?.bg_image || ''

  if (!isEnabled('newsletter_signups')) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center bg-thistle-100 px-4">
        <div className="text-center max-w-md">
          <div className="text-5xl mb-4">📭</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Newsletter Temporarily Unavailable</h2>
          <p className="text-gray-600">Newsletter subscriptions are paused. Please check back soon.</p>
        </div>
      </div>
    )
  }

  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [alreadySubscribed, setAlreadySubscribed] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    // Fallback to localStorage since backend is offline
    try {
      const subscriptions = JSON.parse(localStorage.getItem('newsletter_subscriptions') || '[]')
      const existing = subscriptions.find(sub => sub.email === email)

      if (existing) {
        setAlreadySubscribed(true)
      } else {
        subscriptions.push({
          name: name || '',
          email,
          subscribedAt: new Date().toISOString()
        })
        localStorage.setItem('newsletter_subscriptions', JSON.stringify(subscriptions))
      }

      setSubmitted(true)
      setEmail('')
      setName('')
    } catch (err) {
      setError('Unable to save subscription. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="pt-16">
      {/* Hero */}
      <section
        className="py-20 px-5 relative overflow-hidden"
        style={heroBg ? { backgroundColor: heroBg } : {}}
      >
        {heroImage && (
          <div className="absolute inset-0 bg-cover bg-center pointer-events-none opacity-30"
            style={{ backgroundImage: `url(${heroImage})` }} />
        )}
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="w-8 h-0.5 bg-sea-green"></div>
                <span className="text-xs font-mono tracking-wider text-sea-green">
                  {c('section_eye', t.sectionEye)}
                </span>
              </div>
              <h1 className="text-5xl font-bold mb-6">
                {c('title1', t.title1)} <em className="italic text-orchid-dk font-light">{c('title2', t.title2)}</em>
              </h1>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">{c('description1', t.description1)}</p>
              <p className="text-gray-600">{c('description2', t.description2)}</p>
            </div>

            {/* Signup form */}
            <div className="bg-thistle-100 p-8 rounded-lg border border-gray-300">
              <div className="flex items-center gap-3 mb-6">
                <Mail className="w-6 h-6 text-sea-green" />
                <h3 className="font-bold text-gray-900">{formHeading}</h3>
              </div>

              {submitted ? (
                <div className="p-4 bg-sea-green text-white rounded text-sm text-center">
                  Thank you for subscribing! We will be in touch soon.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono tracking-wider text-gray-600 mb-2">{nameLabel}</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={namePlaceholder}
                      className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-sea-green bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono tracking-wider text-gray-600 mb-2">{emailLabel}</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={emailPlaceholder}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-sea-green bg-white"
                    />
                  </div>
                  {error && (
                    <div className="p-4 bg-red-600 text-white rounded text-sm">{error}</div>
                  )}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-sea-green text-white rounded-full font-bold text-sm hover:bg-sea-green-lt transition disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? (t.subscribingBtn || 'Subscribing…') : <><span>{subscribeBtn}</span> <ArrowRight size={16} /></>}
                  </button>
                  <p className="text-xs text-gray-500 text-center">{privacyNote}</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Past Issues */}
      <section
        className="py-20 px-5"
        style={pastIssuesBg ? { backgroundColor: pastIssuesBg } : { backgroundColor: 'var(--thistle-lt)' }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-8 h-0.5 bg-sea-green"></div>
              <span className="text-xs font-mono tracking-wider text-sea-green">
                {c('past_issues_eye', t.pastIssuesSectionEye)}
              </span>
            </div>
            <h2 className="text-4xl font-bold">
              {c('past_issues_title1', t.pastIssuesTitle1)}{' '}
              <em className="italic text-orchid-dk font-light">
                {c('past_issues_title2', t.pastIssuesTitle2)}
              </em>
            </h2>
          </div>

          {pastIssues.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pastIssues.map((issue, idx) => (
                <div
                  key={idx}
                  className="p-8 bg-white rounded-lg border border-gray-300 hover:border-orchid-lt hover:shadow-md transition flex flex-col"
                >
                  {issue.cover_image && (
                    <img src={issue.cover_image} alt={issue.title} className="w-full h-40 object-cover rounded-lg mb-4" />
                  )}
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-mono tracking-wider text-orchid">{issue.vol}</span>
                    <span className="text-xs text-gray-400">{issue.date}</span>
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-3 flex-1">{issue.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">{issue.summary}</p>
                  {issue.link ? (
                    <a href={issue.link} target="_blank" rel="noopener noreferrer"
                      className="text-xs font-mono tracking-wider text-sea-green hover:underline">
                      Read Issue →
                    </a>
                  ) : (
                    <span className="text-xs font-mono tracking-wider text-gray-400 cursor-default">
                      {t.archiveSoon}
                    </span>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No issues added yet. Use the CMS Newsletter tab to add issues.</p>
          )}
        </div>
      </section>
    </div>
  )
}
