import React, { useState, useContext } from 'react'
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react'
import { sanitize } from '../lib/sanitize'
import { LanguageContext } from '../contexts/LanguageContext'
import { FAQ_TRANSLATIONS } from '../i18n/translations'
import { useCMS } from '../hooks/useCMS'
import { useSEO } from '../hooks/useSEO'

const FAQItem = ({ question, answer, isOpen, onToggle }) => (
  <div className="border border-gray-200 rounded-lg overflow-hidden">
    <button
      onClick={onToggle}
      className="w-full px-6 py-4 text-left bg-white hover:bg-gray-50 flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-sea-green focus:ring-inset"
      aria-expanded={isOpen}
    >
      <span className="font-semibold text-gray-900 pr-4">{question}</span>
      {isOpen ? (
        <ChevronUp className="w-5 h-5 text-sea-green flex-shrink-0" />
      ) : (
        <ChevronDown className="w-5 h-5 text-sea-green flex-shrink-0" />
      )}
    </button>
    {isOpen && (
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
        <div
          className="text-gray-700 leading-relaxed prose max-w-none whitespace-pre-line"
          dangerouslySetInnerHTML={{ __html: answer }}
        />
      </div>
    )}
  </div>
)

const FAQCategory = ({ title, questions, openItems, onToggle }) => (
  <div className="mb-8">
    <h2 className="text-2xl font-bold text-sea-green mb-6 flex items-center gap-3">
      <HelpCircle className="w-6 h-6" />
      {title}
    </h2>
    <div className="space-y-4">
      {(questions || []).map((item, index) => (
        <FAQItem
          key={index}
          question={item.q || item.question || ''}
          answer={item.a || item.answer || ''}
          isOpen={openItems.includes(index)}
          onToggle={() => onToggle(index)}
        />
      ))}
    </div>
  </div>
)

export default function FAQ() {
  useSEO('FAQ | Guard Family Foundation', 'Frequently asked questions about the Guard Family Foundation, our programs, and how you can get involved.')
  const { language } = useContext(LanguageContext)
  const t = FAQ_TRANSLATIONS[language] || FAQ_TRANSLATIONS.EN
  const { data: cms } = useCMS('faq')

  const [openItems, setOpenItems] = useState([])

  const isEN = language === 'EN'
  const c = (key, fallback) => isEN ? (cms?.[key] || fallback) : fallback

  const sectionEye      = c('section_eye',     t.sectionEye)
  const title1          = c('title1',           t.title1)
  const title2          = c('title2',           t.title2)
  const description     = c('description',      t.description)
  const ctaTitle        = c('cta_title',        t.ctaTitle)
  const ctaDescription  = c('cta_description',  t.ctaDescription)
  const contactTitle    = c('contact_title',    t.contactTitle)
  const contactInfo     = c('contact_info',     t.contactInfo)
  const email           = c('contact_email',    'theguardfamilyf@gmail.com')
  const whatsapp        = c('contact_whatsapp', '250792048080')
  const emailButtonText = c('email_button',     t.emailButton)
  const whatsappText    = c('whatsapp_button',  t.whatsappButton)

  const bgColor   = cms?.bg_color   || ''
  const bgImage   = cms?.bg_image   || ''
  const bgOpacity = parseFloat(cms?.bg_overlay_opacity || '0.4') || 0.4

  // Categories: try CMS JSON first (EN only), fall back to translation categories
  let categories = t.categories || []
  if (isEN && cms?.categories) {
    try {
      const parsed = JSON.parse(cms.categories)
      if (Array.isArray(parsed) && parsed.length) categories = parsed
    } catch {}
  }

  const toggleItem = (index) => {
    setOpenItems(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    )
  }

  return (
    <div className="pt-16">
      {/* Hero */}
      <section
        className="py-20 px-5 relative overflow-hidden"
        style={bgColor ? { backgroundColor: bgColor } : {}}
      >
        {!bgColor && (
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-thistle-100 to-transparent opacity-40 hidden lg:block" />
        )}
        {bgImage && (
          <div
            className="absolute inset-0 bg-cover bg-center pointer-events-none"
            style={{ backgroundImage: `url(${bgImage})`, opacity: bgOpacity }}
          />
        )}
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-8 h-0.5 bg-sea-green"></div>
              <span className="text-xs font-mono tracking-wider text-sea-green">{sectionEye}</span>
            </div>
            <h1 className="text-4xl font-bold mb-6">
              {title1} <em className="italic text-orchid-dk font-light">{title2}</em>
            </h1>
            <p className="text-lg text-gray-700 leading-relaxed mb-8 prose max-w-none" dangerouslySetInnerHTML={{ __html: sanitize(description) }} />
            <div className="bg-sea-green/10 border border-sea-green/20 rounded-lg p-6">
              <p className="text-sm text-gray-600">
                <strong>{contactTitle}:</strong> {contactInfo}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16 px-5 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          {categories.map((category, categoryIndex) => (
            <FAQCategory
              key={categoryIndex}
              title={category.title}
              questions={category.questions}
              openItems={openItems}
              onToggle={toggleItem}
            />
          ))}
          {categories.length === 0 && (
            <p className="text-gray-500 text-center py-12">
              No FAQs added yet. Edit via SuperAdmin → CMS → FAQs tab.
            </p>
          )}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 px-5 bg-sea-green text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">{ctaTitle}</h2>
          <p className="text-lg mb-8 opacity-90">{ctaDescription}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-sea-green font-semibold rounded-full hover:bg-gray-100 transition"
            >
              {emailButtonText}
            </a>
            <a
              href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}?text=Hello, I have a question about The Guard Family Foundation`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-sea-green transition"
            >
              {whatsappText}
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
