import { useState, useContext } from 'react'
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react'
import { LanguageContext } from '../contexts/LanguageContext'
import { CONTACT_TRANSLATIONS } from '../i18n/translations'
import { useCMS } from '../hooks/useCMS'

export default function Contact() {
  const { language } = useContext(LanguageContext)
  const t = CONTACT_TRANSLATIONS[language] || CONTACT_TRANSLATIONS.EN
  const { data: cms } = useCMS('contact')

  const isEN = language === 'EN'
  const cv = (key, tFallback) => isEN ? (cms?.[key] || tFallback) : tFallback

  const phone        = cv('phone',         t.phone        || '+250 792 048 080')
  const email        = cv('email',         t.email        || 'theguardfamilyf@gmail.com')
  const address      = cv('address',       t.address      || 'Kigali, Rwanda')
  const whatsappRaw  = cms?.whatsapp || '250792048080'
  const responseTime = cv('response_time', t.responseDesc || 'Within 48 hours')

  const bgColor   = cms?.bg_color || ''
  const bgImage   = cms?.bg_image || ''
  const bgOpacity = parseFloat(cms?.bg_overlay_opacity || '0.4') || 0.4

  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', reason: '', message: '',
  })
  const [submitted,  setSubmitted]  = useState(false)
  const [formLoading, setFormLoading] = useState(false)
  const [error,      setError]      = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormLoading(true)
    setError(null)
    const url = `https://formspree.io/f/${import.meta.env.VITE_FORMSPREE_CONTACT}`
    console.log('[Contact] Submitting to:', url)
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await response.json()
      console.log('[Contact] Formspree response:', response.status, data)
      if (response.ok) {
        setSubmitted(true)
        setFormData({ firstName: '', lastName: '', email: '', reason: '', message: '' })
        setTimeout(() => setSubmitted(false), 5000)
      } else {
        setError(data.errors?.[0]?.message || data.error || 'Something went wrong. Please try again.')
      }
    } catch (err) {
      console.error('[Contact] Fetch error:', err)
      setError('Could not reach the server. Please check your connection.')
    } finally {
      setFormLoading(false)
    }
  }

  const contactInfo = [
    { icon: MapPin,  title: t.whereWeOperate, content: address       },
    { icon: Phone,   title: t.callOrWhatsApp, content: phone         },
    { icon: Mail,    title: t.emailUs,         content: email         },
    { icon: Clock,   title: t.responseTime,    content: responseTime  },
  ]

  return (
    <section
      id="contact"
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
            <span className="text-xs font-mono tracking-wider text-sea-green">{t.sectionEye}</span>
          </div>
          <h2 className="text-5xl font-bold mb-4">
            {t.title1} <em className="italic text-orchid-dk font-light">{t.title2}</em>
          </h2>
          <p className="text-gray-700 text-lg max-w-2xl">{t.description}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left - Contact Info */}
          <div className="opacity-0 animate-[slideIn_0.8s_ease-out_0.3s_forwards]">
            <div className="space-y-6 mb-8">
              {contactInfo.map((info, idx) => {
                const Icon = info.icon
                return (
                  <div key={idx} className="flex gap-4">
                    <div className="w-10 h-10 bg-thistle-300 rounded flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-sea-green" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-gray-900 mb-1 uppercase tracking-wide">
                        {info.title}
                      </h4>
                      {info.content.includes('@') || info.content.includes('+250') ? (
                        <a
                          href={info.content.includes('@') ? `mailto:${info.content}` : `https://wa.me/${info.content.replace(/[^0-9]/g, '')}`}
                          className="text-gray-700 hover:text-sea-green transition"
                        >
                          {info.content}
                        </a>
                      ) : (
                        <p className="text-gray-700">{info.content}</p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Quick Links */}
            <div className="border-t border-gray-300 pt-6">
              <p className="text-xs font-mono tracking-wider text-sea-green mb-4">{t.reachUsNow}</p>
              <div className="flex gap-3 flex-wrap">
                <a
                  href={`https://wa.me/${whatsappRaw.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-full text-xs font-bold hover:bg-green-600 transition"
                >
                  <MessageCircle size={14} />
                  {t.whatsapp}
                </a>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-gray-400 text-gray-700 rounded-full text-xs font-bold hover:border-sea-green hover:text-sea-green transition"
                >
                  <Mail size={14} />
                  {t.emailLabel}
                </a>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div className="opacity-0 animate-[slideIn_0.8s_ease-out_0.4s_forwards]">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg border border-gray-300">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-mono tracking-wider text-gray-600 mb-2">{t.firstName}</label>
                  <input type="text" name="firstName" value={formData.firstName} onChange={handleChange}
                    placeholder={t.firstNamePlaceholder}
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-sea-green bg-thistle-100" />
                </div>
                <div>
                  <label className="block text-xs font-mono tracking-wider text-gray-600 mb-2">{t.lastName}</label>
                  <input type="text" name="lastName" value={formData.lastName} onChange={handleChange}
                    placeholder={t.lastNamePlaceholder}
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-sea-green bg-thistle-100" />
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-xs font-mono tracking-wider text-gray-600 mb-2">{t.emailAddress}</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange}
                  placeholder={t.emailPlaceholder} required
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-sea-green bg-thistle-100" />
              </div>

              <div className="mb-4">
                <label className="block text-xs font-mono tracking-wider text-gray-600 mb-2">{t.reachingOut}</label>
                <select name="reason" value={formData.reason} onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-sea-green bg-thistle-100">
                  <option value="">Select a reason</option>
                  <option value="mentor">I want to become a mentor</option>
                  <option value="donate">I would like to donate or partner</option>
                  <option value="support">I am a youth seeking support</option>
                  <option value="nobel">I am interested in Nobel Tech Cafe</option>
                  <option value="speaker">I want to book a speaker</option>
                  <option value="media">Media or Press inquiry</option>
                  <option value="other">General question</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-xs font-mono tracking-wider text-gray-600 mb-2">{t.message}</label>
                <textarea name="message" value={formData.message} onChange={handleChange}
                  placeholder={t.messagePlaceholder} rows="5"
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-sea-green bg-thistle-100" />
              </div>

              {error && (
                <div className="mb-4 p-4 bg-red-600 text-white rounded text-sm">{error}</div>
              )}
              {submitted && (
                <div className="mb-4 p-4 bg-sea-green text-white rounded text-sm">
                  ✓ Thank you! We'll respond within 48 hours.
                </div>
              )}

              <button type="submit" disabled={formLoading}
                className="w-full px-6 py-3 bg-sea-green text-white rounded-full font-bold hover:bg-sea-green-lt transition disabled:opacity-60 disabled:cursor-not-allowed">
                {formLoading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
