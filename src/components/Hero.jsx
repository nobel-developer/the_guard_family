import { useContext, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { LanguageContext } from '../contexts/LanguageContext'
import { HERO_TRANSLATIONS } from '../i18n/translations'
import { useCMS } from '../hooks/useCMS'

const DEFAULT_IMG = 'https://images.unsplash.com/photo-1627556704302-624286467c65?w=900&q=80'

export default function Hero() {
  const { language } = useContext(LanguageContext)
  const t = HERO_TRANSLATIONS[language] || HERO_TRANSLATIONS.EN
  const { data: cms } = useCMS('hero')

  const isEN = language === 'EN'
  // For English prefer CMS; other languages use translation strings.
  const c = (key, tFallback) => isEN ? (cms?.[key] || tFallback) : tFallback

  const tagline     = c('tagline',          t.tagline)
  const title1      = c('title1',           t.title1)
  const title2      = c('title2',           t.title2)
  const title3      = c('title3',           t.title3)
  const description = c('description',      t.description)
  const cta1Text    = c('cta1_text',        t.cta1)
  const cta1Link    = cms?.cta1_link || '/volunteer'
  const cta2Text    = c('cta2_text',        t.cta2)
  const cta2Link    = cms?.cta2_link || '/our-organisation'
  const imageUrl    = cms?.image_url || DEFAULT_IMG
  const foundation  = c('foundation_label', t.foundation)
  const subtitle    = c('subtitle',         t.subtitle)

  const bgColor   = cms?.bg_color   || ''
  const bgImage   = cms?.bg_image   || ''
  const bgOpacity = parseFloat(cms?.bg_overlay_opacity || '0.4') || 0.4

  // Carousel: hero.images is a JSON array; falls back to single hero.image_url
  let slides = []
  try { slides = cms?.images ? JSON.parse(cms.images) : [] } catch {}
  if (!slides.length) slides = [imageUrl]
  const isCarousel = slides.length > 1

  const [current, setCurrent] = useState(0)
  const [paused,  setPaused]  = useState(false)

  useEffect(() => {
    if (!isCarousel || paused) return
    const t = setInterval(() => setCurrent(i => (i + 1) % slides.length), 4000)
    return () => clearInterval(t)
  }, [isCarousel, paused, slides.length])

  const prev = () => setCurrent(i => (i - 1 + slides.length) % slides.length)
  const next = () => setCurrent(i => (i + 1) % slides.length)

  const stats = [
    { value: c('stat1_value', t.stat1Value), label: c('stat1_label', t.stat1Label) },
    { value: c('stat2_value', t.stat2Value), label: c('stat2_label', t.stat2Label) },
    { value: c('stat3_value', t.stat3Value), label: c('stat3_label', t.stat3Label) },
    { value: c('stat4_value', t.stat4Value), label: c('stat4_label', t.stat4Label) },
  ]

  return (
    <section
      id="home"
      className={`min-h-screen flex items-center pt-20 pb-72 sm:pb-56 md:pb-44 px-5 relative overflow-hidden ${!bgColor ? 'bg-white' : ''}`}
      style={bgColor ? { backgroundColor: bgColor } : {}}
    >
      {/* Background Gradient */}
      <div className="absolute top-0 right-0 bottom-0 w-1/2 bg-gradient-to-l from-thistle-lt via-thistle-100 to-white opacity-30 hidden lg:block"></div>
      {bgImage && (
        <div
          className="absolute inset-0 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: `url(${bgImage})`, opacity: bgOpacity }}
        />
      )}

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <div>
          {/* Tag */}
          <div className="inline-flex items-center gap-3 mb-8 opacity-0 animate-[slideIn_0.7s_ease-out_0.2s_forwards]">
            <div className="w-8 h-0.5 bg-sea-green"></div>
            <span className="text-xs font-mono tracking-wider text-sea-green">{tagline}</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl lg:text-6xl font-bold mb-6 opacity-0 animate-[slideIn_0.8s_ease-out_0.35s_forwards]">
            <span className="block text-gray-900">{title1}</span>
            <span className="block text-orchid-dk italic font-light">{title2}</span>
            <span className="block text-sea-green">{title3}</span>
          </h1>

          {/* Subtitle */}
          <div className="text-lg text-gray-700 mb-8 max-w-xl opacity-0 animate-[slideIn_0.8s_ease-out_0.7s_forwards] prose"
            dangerouslySetInnerHTML={{ __html: description }} />

          {/* CTA Buttons */}
          <div className="flex gap-4 flex-wrap opacity-0 animate-[slideIn_0.8s_ease-out_0.85s_forwards]">
            <Link
              to={cta1Link}
              className="inline-flex items-center gap-2 px-7 py-3 bg-sea-green text-white rounded-full font-bold text-sm hover:bg-sea-green-lt transition transform hover:-translate-y-0.5"
            >
              {cta1Text}
              <ArrowRight size={16} />
            </Link>
            <Link
              to={cta2Link}
              className="inline-flex items-center gap-2 px-7 py-3 border-2 border-orchid text-orchid-dk rounded-full font-bold text-sm hover:bg-orchid hover:text-white transition"
            >
              {cta2Text}
            </Link>
          </div>
        </div>

        {/* Right Visual */}
        <div className="flex items-start justify-center mt-8 lg:mt-0">
          <div className="w-full">
            {/* Image carousel / static */}
            <div
              className="relative w-full overflow-hidden rounded-2xl shadow-xl max-h-[300px] sm:max-h-[400px] lg:max-h-[500px]"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              {slides.map((url, i) => (
                <img
                  key={i}
                  src={url}
                  alt={`Hero image ${i + 1}`}
                  className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-700 ${
                    i === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
                  }`}
                />
              ))}
              <div className="w-full h-[300px] sm:h-[400px] lg:h-[500px]" />

              {isCarousel && (
                <>
                  <button
                    type="button"
                    onClick={prev}
                    className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white/70 hover:bg-white rounded-full p-1.5 shadow transition"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white/70 hover:bg-white rounded-full p-1.5 shadow transition"
                    aria-label="Next image"
                  >
                    <ChevronRight size={18} />
                  </button>
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
                    {slides.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setCurrent(i)}
                        aria-label={`Go to image ${i + 1}`}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          i === current ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Caption */}
            <div className="mt-5 text-center">
              <p className="text-xs tracking-widest text-orchid-dk uppercase mb-2">{foundation}</p>
              <p className="text-lg italic text-sea-green">{subtitle}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-5 py-8">
          {stats.map((stat, i) => (
            <div key={i}>
              <div className="text-4xl font-bold text-sea-green">{stat.value}</div>
              <div className="text-sm text-gray-600 mt-2">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
