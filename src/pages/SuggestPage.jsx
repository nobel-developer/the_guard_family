import React, { useState } from 'react'
import { Send, CheckCircle } from 'lucide-react'
import { sanitize } from '../lib/sanitize'
import { useCMS } from '../hooks/useCMS'
import { useSEO } from '../hooks/useSEO'

const CATEGORIES = ['Suggestion', 'Question', 'Report Issue', 'Partnership', 'Other']

export default function SuggestPage() {
  useSEO('Suggest to Us | Guard Family Foundation', 'Share a suggestion, question, or feedback with the Guard Family Foundation team.')
  const { data: cms } = useCMS('suggest')

  const title          = cms?.title          || 'Share Your Thoughts'
  const subtitle       = cms?.subtitle       || 'Help us improve by sharing your suggestions, questions, or feedback'
  const sectionEye     = cms?.section_eye    || 'SUGGEST TO US'
  const description    = cms?.description    || ''
  const submitBtn      = cms?.submit_btn     || 'Submit Suggestion'
  const successHeading = cms?.success_heading || 'Thank you!'
  const successMsg     = cms?.success_message || 'Your suggestion has been submitted. We appreciate your feedback and will review it shortly.'
  const bgColor        = cms?.bg_color       || ''
  const bgImage        = cms?.bg_image       || ''

  const [formData, setFormData] = useState({
    name: '', email: '', subject: '', message: '', category: 'Suggestion',
  })
  const [isSubmitted,  setIsSubmitted]  = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError]               = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)
    const url = `https://formspree.io/f/${import.meta.env.VITE_FORMSPREE_SUGGEST}`
    console.log('[Suggest] Submitting to:', url)
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      console.log('[Suggest] Formspree response:', res.status, data)
      if (res.ok) {
        setFormData({ name: '', email: '', subject: '', message: '', category: 'Suggestion' })
        setIsSubmitted(true)
      } else {
        setError(data.errors?.[0]?.message || data.error || 'There was an error submitting your suggestion. Please try again.')
      }
    } catch (err) {
      console.error('[Suggest] Fetch error:', err)
      setError('Could not reach the server. Please check your connection and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (field, value) => setFormData((prev) => ({ ...prev, [field]: value }))

  const inputCls = 'w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-sea-green focus:ring-1 focus:ring-sea-green bg-white'

  return (
    <div className="pt-16">
      <section
        className="py-20 px-5 min-h-[80vh] relative overflow-hidden"
        style={bgColor ? { backgroundColor: bgColor } : {}}
      >
        {bgImage && (
          <div
            className="absolute inset-0 bg-cover bg-center pointer-events-none opacity-20"
            style={{ backgroundImage: `url(${bgImage})` }}
          />
        )}
        <div className="max-w-4xl mx-auto relative z-10">

          {/* Header */}
          <div className="mb-10">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-8 h-0.5 bg-sea-green" aria-hidden="true" />
              <span className="text-xs font-mono tracking-wider text-sea-green">{sectionEye}</span>
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-4">{title}</h1>
            <p className="text-lg text-gray-600 max-w-2xl">{subtitle}</p>
            {description && <p className="mt-3 text-gray-500 prose max-w-none" dangerouslySetInnerHTML={{ __html: sanitize(description) }} />}
          </div>

          {isSubmitted ? (
            <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center shadow-sm">
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-sea-green/10 mx-auto mb-5">
                <CheckCircle className="w-7 h-7 text-sea-green" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{successHeading}</h2>
              <p className="text-gray-600 mb-6">{successMsg}</p>
              <button
                type="button"
                onClick={() => setIsSubmitted(false)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-sea-green text-white rounded-full font-bold text-sm hover:bg-sea-green-lt transition focus:outline-none focus:ring-2 focus:ring-sea-green focus:ring-offset-2"
              >
                Submit Another
              </button>
            </div>
          ) : (
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="sg-name" className="block text-xs font-mono tracking-wider text-gray-600 mb-2">Name <span aria-hidden="true">*</span></label>
                    <input id="sg-name" type="text" required value={formData.name} onChange={(e) => handleChange('name', e.target.value)} placeholder="Your full name" className={inputCls} autoComplete="name" />
                  </div>
                  <div>
                    <label htmlFor="sg-email" className="block text-xs font-mono tracking-wider text-gray-600 mb-2">Email <span aria-hidden="true">*</span></label>
                    <input id="sg-email" type="email" required value={formData.email} onChange={(e) => handleChange('email', e.target.value)} placeholder="your.email@example.com" className={inputCls} autoComplete="email" />
                  </div>
                </div>

                <div>
                  <label htmlFor="sg-category" className="block text-xs font-mono tracking-wider text-gray-600 mb-2">Category <span aria-hidden="true">*</span></label>
                  <select id="sg-category" value={formData.category} onChange={(e) => handleChange('category', e.target.value)} className={inputCls}>
                    {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <label htmlFor="sg-subject" className="block text-xs font-mono tracking-wider text-gray-600 mb-2">Subject <span aria-hidden="true">*</span></label>
                  <input id="sg-subject" type="text" required value={formData.subject} onChange={(e) => handleChange('subject', e.target.value)} placeholder="Brief summary of your suggestion" className={inputCls} />
                </div>

                <div>
                  <label htmlFor="sg-message" className="block text-xs font-mono tracking-wider text-gray-600 mb-2">Message <span aria-hidden="true">*</span></label>
                  <textarea id="sg-message" rows={6} required value={formData.message} onChange={(e) => handleChange('message', e.target.value)} placeholder="Please provide detailed information about your suggestion, question, or feedback…" className={`${inputCls} resize-none`} />
                </div>

                {error && (
                  <div role="alert" className="p-4 bg-red-50 border border-red-100 text-red-700 rounded-lg text-sm">{error}</div>
                )}

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-sea-green text-white rounded-full font-bold text-sm hover:bg-sea-green-lt transition disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-sea-green focus:ring-offset-2"
                  >
                    {isSubmitting ? (
                      <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                    ) : (
                      <Send className="w-4 h-4" aria-hidden="true" />
                    )}
                    {isSubmitting ? 'Submitting…' : submitBtn}
                  </button>
                </div>
              </form>

              <div className="mt-8 border-t border-gray-100 pt-6">
                <p className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-2">What happens next?</p>
                <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                  <li>Your suggestion will be reviewed by our team</li>
                  <li>We may contact you for additional information</li>
                  <li>All feedback helps us serve our community better</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
