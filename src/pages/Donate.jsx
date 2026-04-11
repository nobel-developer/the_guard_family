import { useState, useContext } from 'react'
import { Heart, Loader2, CheckCircle, XCircle, Clock, Globe } from 'lucide-react'
import { LanguageContext } from '../contexts/LanguageContext'
import { DONATE_TRANSLATIONS } from '../i18n/translations'
import { useCMS } from '../hooks/useCMS'
import { useFeatureFlags } from '../hooks/useFeatureFlags'

const API = import.meta.env.VITE_API_URL || 'http://localhost:3001'
const POLL_INTERVAL_MS = 5000
const POLL_TIMEOUT_MS  = 120000  // 2 minutes

export default function Donate() {
  const { language } = useContext(LanguageContext)
  const t = DONATE_TRANSLATIONS[language] || DONATE_TRANSLATIONS.EN
  const { data: cms } = useCMS('donate')
  const { isEnabled } = useFeatureFlags()

  if (!isEnabled('donations_page')) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center bg-thistle-100 px-4">
        <div className="text-center max-w-md">
          <div className="text-5xl mb-4">💝</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Donations Temporarily Paused</h2>
          <p className="text-gray-600">Online donations are currently unavailable. Please contact us directly to support our work.</p>
          <p className="font-semibold text-sea-green mt-4">theguardfamilyf@gmail.com</p>
        </div>
      </div>
    )
  }

  const isEN = language === 'EN'
  const c = (key, tFallback) => isEN ? (cms?.[key] || tFallback) : tFallback

  const sectionEye  = c('section_eye',  t.sectionEye)
  const title1      = c('title1',       t.title1)
  const title2      = c('title2',       t.title2)
  const title3      = t.title3 || ''
  const description = c('description',  t.description)

  const bgColor   = cms?.bg_color   || ''
  const bgImage   = cms?.bg_image   || ''
  const bgOpacity = parseFloat(cms?.bg_overlay_opacity || '0.4') || 0.4

  // Impact stats
  let impactStats = t.impactStats || []
  if (isEN && cms?.impact_stats) {
    try { impactStats = JSON.parse(cms.impact_stats) } catch {}
  }

  // Preset amounts
  const presetAmounts = (() => {
    const raw = c('preset_amounts', '5000,10000,20000,50000')
    return raw.split(',').map(s => Number(s.trim())).filter(n => n > 0)
  })()

  // Section text
  const chooseLevelTitle1 = c('choose_level_title1', t.chooseLevelTitle1 || 'Choose Your')
  const chooseLevelTitle2 = c('choose_level_title2', t.chooseLevelTitle2 || 'Impact Level')
  const momoHeading       = c('momo_heading',        'Donate via MTN MoMo')
  const momoDescription   = c('momo_description',    'Enter your MTN number and amount. You\'ll receive a payment prompt on your phone to approve the transaction instantly.')
  const intlHeading       = c('intl_heading',        'International Donors')
  const intlDescription   = c('intl_description',    'Let us know how you would like to donate and we will reach out to you within 24 hours.')
  const intlBgColor       = cms?.intl_bg_color || ''
  const quote             = c('quote',               t.quote)
  const quoteAttribution  = c('quote_attribution',   t.quoteAttribution)
  const quoteBgColor      = cms?.quote_bg_color || '#111827'

  // ── Form state ───────────────────────────────────────────────────────────────
  const [amount,    setAmount]    = useState('')
  const [phone,     setPhone]     = useState('')
  const [donorName, setDonorName] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError]   = useState('')

  // ── Payment status ───────────────────────────────────────────────────────────
  // 'idle' | 'pending' | 'successful' | 'failed' | 'timeout'
  const [payStatus, setPayStatus]   = useState('idle')
  const [referenceId, setReferenceId] = useState('')
  const [statusMsg,  setStatusMsg]  = useState('')

  // ── Validate Rwandan phone locally ──────────────────────────────────────────
  function validatePhone(p) {
    const cleaned = p.replace(/\s/g, '')
    return /^07\d{8}$/.test(cleaned) || /^\+2507\d{8}$/.test(cleaned)
  }

  // ── Submit donation ──────────────────────────────────────────────────────────
  const handleDonate = async (e) => {
    e.preventDefault()
    setFormError('')

    const parsedAmount = Number(amount)
    if (!parsedAmount || parsedAmount <= 0) {
      setFormError('Please enter a valid donation amount.')
      return
    }
    if (!phone.trim()) {
      setFormError('Please enter your MTN phone number.')
      return
    }
    if (!validatePhone(phone.trim())) {
      setFormError('Phone must be a Rwandan MTN number (e.g. 0781234567 or +250781234567).')
      return
    }

    setSubmitting(true)
    try {
      const res  = await fetch(`${API}/api/donate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: parsedAmount,
          phone:  phone.trim(),
          donorName: donorName.trim() || undefined,
        }),
      })
      const data = await res.json()

      if (!res.ok) {
        setFormError(data.error || 'Payment request failed. Please try again.')
        return
      }

      // 202 Accepted — payment prompt sent to phone
      setReferenceId(data.referenceId)
      setPayStatus('pending')
      setStatusMsg(`A payment prompt has been sent to ${phone}. Please check your phone and approve the payment.`)
      pollStatus(data.referenceId)
    } catch {
      setFormError('Network error. Please check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  // ── Poll payment status ──────────────────────────────────────────────────────
  function pollStatus(refId) {
    const startTime = Date.now()

    const interval = setInterval(async () => {
      try {
        const res  = await fetch(`${API}/api/donate/status/${refId}`)
        const data = await res.json()

        if (data.status === 'successful') {
          clearInterval(interval)
          setPayStatus('successful')
          setStatusMsg(`Payment of ${data.amount} ${data.currency || 'RWF'} received. Thank you for your donation!`)
          return
        }

        if (data.status === 'failed') {
          clearInterval(interval)
          setPayStatus('failed')
          setStatusMsg('Payment was declined or failed. Please try again.')
          return
        }

        // Still pending — check timeout
        if (Date.now() - startTime > POLL_TIMEOUT_MS) {
          clearInterval(interval)
          setPayStatus('timeout')
          setStatusMsg('Payment timed out. If you approved the payment, it may still be processing — please contact us to confirm.')
        }
      } catch {
        // Network hiccup — keep polling
      }
    }, POLL_INTERVAL_MS)
  }

  const resetForm = () => {
    setPayStatus('idle')
    setAmount('')
    setPhone('')
    setDonorName('')
    setFormError('')
    setReferenceId('')
    setStatusMsg('')
  }

  return (
    <div className="pt-16">
      {/* Hero */}
      <section
        className="py-20 px-5 relative overflow-hidden"
        style={bgColor ? { backgroundColor: bgColor } : {}}
      >
        {bgImage && (
          <div
            className="absolute inset-0 bg-cover bg-center pointer-events-none"
            style={{ backgroundImage: `url(${bgImage})`, opacity: bgOpacity }}
          />
        )}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-thistle-100 to-transparent opacity-40 hidden lg:block" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-2xl mb-16">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-8 h-0.5 bg-sea-green"></div>
              <span className="text-xs font-mono tracking-wider text-sea-green">{sectionEye}</span>
            </div>
            <h1 className="text-5xl font-bold mb-6">
              {title1} <em className="italic text-orchid-dk font-light">{title2}</em> {title3}
            </h1>
            <div className="text-lg text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: description }} />
          </div>

          {/* Impact stats */}
          {impactStats.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 border border-gray-300 rounded-lg overflow-hidden">
              {impactStats.map((stat, idx) => (
                <div key={idx} className="p-6 bg-thistle-100 text-center">
                  <div className="text-3xl font-bold text-sea-green mb-2">{stat.value || stat.number}</div>
                  <p className="text-xs text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>
          )}

          {/* Donation tiers */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-4">
              {chooseLevelTitle1} <em className="italic text-orchid-dk font-light">{chooseLevelTitle2}</em>
            </h2>
            <div className="flex flex-wrap gap-2 mb-2">
              {presetAmounts.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setAmount(value.toString())}
                  className={`px-4 py-2 rounded-full font-bold border transition ${
                    Number(amount) === value
                      ? 'bg-sea-green text-white border-sea-green'
                      : 'bg-white text-[#1A1A1A] border-gray-300 hover:bg-sea-green hover:text-white'
                  }`}
                >
                  {value.toLocaleString()} RWF
                </button>
              ))}
              <button
                type="button"
                onClick={() => setAmount('')}
                className="px-4 py-2 rounded-full font-bold border border-gray-300 text-[#1A1A1A] bg-white hover:bg-gray-100"
              >
                Custom
              </button>
            </div>
          </div>

          {/* ── Payment form / status ── */}
          <div className="bg-thistle-100 border border-gray-300 rounded-lg p-8 max-w-lg">

            {/* IDLE — show form */}
            {payStatus === 'idle' && (
              <>
                <div className="flex items-center gap-3 mb-6">
                  <Heart className="w-5 h-5 text-sea-green" />
                  <h3 className="font-bold text-gray-900 text-lg">{momoHeading}</h3>
                </div>
                <p className="text-sm text-gray-600 mb-6">{momoDescription}</p>

                <form onSubmit={handleDonate} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      Amount (RWF) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      min="100"
                      step="100"
                      required
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="e.g. 10000"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sea-green"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      MTN Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 0781234567"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sea-green"
                    />
                    <p className="text-xs text-gray-500 mt-1">Rwanda format: 07XXXXXXXX or +2507XXXXXXXX</p>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      Your Name <span className="text-gray-400 font-normal">(optional)</span>
                    </label>
                    <input
                      type="text"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="e.g. Jean Paul Uwimana"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sea-green"
                    />
                  </div>

                  {formError && (
                    <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full btn-primary font-bold py-3 text-sm uppercase tracking-wider disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> Sending payment request…</>
                    ) : (
                      <><Heart className="w-4 h-4" /> Donate Now</>
                    )}
                  </button>
                </form>
              </>
            )}

            {/* PENDING — waiting for phone approval */}
            {payStatus === 'pending' && (
              <div className="text-center py-4">
                <Loader2 className="w-12 h-12 text-sea-green animate-spin mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 text-lg mb-2">Payment Pending</h3>
                <p className="text-sm text-gray-600 mb-4">{statusMsg}</p>
                <p className="text-xs text-gray-400">Checking status every 5 seconds…</p>
                <p className="text-xs text-gray-400 mt-1">Ref: {referenceId}</p>
              </div>
            )}

            {/* SUCCESSFUL */}
            {payStatus === 'successful' && (
              <div className="text-center py-4">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 text-lg mb-2">Thank You!</h3>
                <p className="text-sm text-gray-700 mb-6">{statusMsg}</p>
                <p className="text-xs text-gray-400 mb-4">Ref: {referenceId}</p>
                <button onClick={resetForm} className="btn-primary text-sm px-6 py-2">
                  Make Another Donation
                </button>
              </div>
            )}

            {/* FAILED */}
            {payStatus === 'failed' && (
              <div className="text-center py-4">
                <XCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 text-lg mb-2">Payment Failed</h3>
                <p className="text-sm text-gray-600 mb-6">{statusMsg}</p>
                <button onClick={resetForm} className="btn-primary text-sm px-6 py-2">
                  Try Again
                </button>
              </div>
            )}

            {/* TIMEOUT */}
            {payStatus === 'timeout' && (
              <div className="text-center py-4">
                <Clock className="w-12 h-12 text-amber-500 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 text-lg mb-2">Payment Timed Out</h3>
                <p className="text-sm text-gray-600 mb-4">{statusMsg}</p>
                <p className="text-xs text-gray-400 mb-6">Ref: {referenceId}</p>
                <div className="flex gap-3 justify-center">
                  <button onClick={resetForm} className="btn-primary text-sm px-6 py-2">
                    Try Again
                  </button>
                  <a
                    href="mailto:theguardfamilyf@gmail.com"
                    className="btn-secondary text-sm px-6 py-2"
                  >
                    Contact Us
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* International Donors — Google Form */}
      <section
        className="py-20 px-5"
        style={intlBgColor ? { backgroundColor: intlBgColor } : {}}
      >
        <div className="max-w-7xl mx-auto">

          {/* Divider + heading */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-gray-300" />
            <div className="flex items-center gap-2 shrink-0">
              <Globe className="w-5 h-5 text-[#C9974A]" />
              <h2 className="text-2xl font-bold text-[#0F1F3D]">{intlHeading}</h2>
            </div>
            <div className="flex-1 h-px bg-gray-300" />
          </div>
          <p className="text-center text-gray-600 mb-10 max-w-xl mx-auto">{intlDescription}</p>

          {/* Card */}
          <div
            className="mx-auto rounded-2xl overflow-hidden shadow-lg"
            style={{
              maxWidth: 700,
              border: '2px solid #C9974A',
              background: 'linear-gradient(160deg, #0F1F3D 0%, #1a3355 100%)',
            }}
          >
            {/* Card header strip */}
            <div
              className="flex items-center gap-3 px-6 py-4"
              style={{ borderBottom: '1px solid rgba(201,151,74,0.35)' }}
            >
              <Globe className="w-5 h-5 shrink-0" style={{ color: '#C9974A' }} />
              <div>
                <p className="font-bold text-white text-sm">International Donation Form</p>
                <p className="text-xs" style={{ color: '#C9974A' }}>Guard Family Foundation</p>
              </div>
            </div>

            {/* Iframe */}
            <div className="w-full" style={{ height: 1708 }}>
              <iframe
                src="https://docs.google.com/forms/d/e/1FAIpQLSfAQ6XqSdgwPpKL5r7UkWjHxjDaPfl0zwjnZYPIQxiMaBTXxA/viewform?embedded=true"
                width="100%"
                height="1708"
                frameBorder="0"
                marginHeight="0"
                marginWidth="0"
                title="International Donation Form"
                style={{ display: 'block' }}
              >
                Loading…
              </iframe>
            </div>
          </div>

        </div>
      </section>

      {/* Quote */}
      {quote && (
        <section className="py-16 px-5 text-white" style={{ backgroundColor: quoteBgColor }}>
          <div className="max-w-3xl mx-auto text-center">
            <blockquote className="text-2xl italic text-white/90 mb-6">{quote}</blockquote>
            <footer className="text-xs font-mono tracking-wider text-sea-green-lt">
              {quoteAttribution}
            </footer>
          </div>
        </section>
      )}
    </div>
  )
}
