import React, { useState, useEffect, useContext, useRef } from 'react'
import { LanguageContext } from '../contexts/LanguageContext'
import { ACCESSIBILITY_TRANSLATIONS } from '../i18n/translations'
import { X } from 'lucide-react'

const STORAGE_KEY = 'accessibility_settings'

export default function AccessibilityWidget() {
  const { language } = useContext(LanguageContext)
  const t = ACCESSIBILITY_TRANSLATIONS[language] || ACCESSIBILITY_TRANSLATIONS.EN

  // State
  const [isOpen, setIsOpen] = useState(false)
  const [textSize, setTextSize] = useState(100) // percentage
  const [highContrast, setHighContrast] = useState(false)
  const [underlineLinks, setUnderlineLinks] = useState(false)
  const [dyslexiaFont, setDyslexiaFont] = useState(false)
  const [showReadingGuide, setShowReadingGuide] = useState(false)
  const [mouseY, setMouseY] = useState(0)
  const panelRef = useRef(null)
  const buttonRef = useRef(null)

  // Load settings from localStorage on mount
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        const settings = JSON.parse(saved)
        setTextSize(settings.textSize || 100)
        setHighContrast(settings.highContrast || false)
        setUnderlineLinks(settings.underlineLinks || false)
        setDyslexiaFont(settings.dyslexiaFont || false)
        setShowReadingGuide(settings.showReadingGuide || false)
      } catch (e) {
        console.error('Failed to load accessibility settings:', e)
      }
    }
  }, [])

  // Save settings to localStorage whenever they change
  useEffect(() => {
    const settings = {
      textSize,
      highContrast,
      underlineLinks,
      dyslexiaFont,
      showReadingGuide,
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  }, [textSize, highContrast, underlineLinks, dyslexiaFont, showReadingGuide])

  // Apply accessibility settings to document
  useEffect(() => {
    const root = document.documentElement

    // Text size
    root.style.fontSize = `${textSize}%`

    // High contrast
    if (highContrast) {
      root.classList.add('high-contrast-mode')
    } else {
      root.classList.remove('high-contrast-mode')
    }

    // Underline links
    if (underlineLinks) {
      root.classList.add('underline-links-mode')
    } else {
      root.classList.remove('underline-links-mode')
    }

    // Dyslexia font
    if (dyslexiaFont) {
      root.classList.add('dyslexia-font-mode')
    } else {
      root.classList.remove('dyslexia-font-mode')
    }
  }, [textSize, highContrast, underlineLinks, dyslexiaFont])

  // Reading guide - track mouse movement
  useEffect(() => {
    if (!showReadingGuide) return

    const handleMouseMove = (e) => {
      setMouseY(e.clientY)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [showReadingGuide])

  // Close panel when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target)
      ) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      return () => document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const handleResetAll = () => {
    setTextSize(100)
    setHighContrast(false)
    setUnderlineLinks(false)
    setDyslexiaFont(false)
    setShowReadingGuide(false)
  }

  return (
    <>
      {/* Floating button on LEFT side */}
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={t.buttonLabel}
        aria-expanded={isOpen}
        aria-controls="accessibility-panel"
        className="fixed left-4 bottom-20 z-40 w-14 h-14 rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center justify-center font-bold text-xl transition"
        title={t.buttonLabel}
      >
        ♿
      </button>

      {/* Reading guide line */}
      {showReadingGuide && (
        <div
          className="fixed left-0 right-0 top-0 z-10 pointer-events-none h-8 bg-gradient-to-b from-yellow-300/30 to-transparent"
          style={{ top: `${mouseY}px` }}
          aria-hidden="true"
        />
      )}

      {/* Accessibility panel */}
      {isOpen && (
        <div
          ref={panelRef}
          id="accessibility-panel"
          className="fixed left-4 bottom-32 z-50 w-80 bg-white rounded-lg shadow-2xl border border-gray-200 p-6"
          role="region"
          aria-labelledby="accessibility-title"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h2 id="accessibility-title" className="text-lg font-bold text-gray-900">
              {t.title}
            </h2>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-md text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label={t.closeBtn}
              title={t.closeBtn}
            >
              <X size={18} />
            </button>
          </div>

          {/* Settings */}
          <div className="space-y-5">
            {/* Text Size */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="text-size-input" className="text-sm font-semibold text-gray-700">
                  {t.textSize}
                </label>
                <span className="text-xs font-mono text-gray-500">
                  {textSize}%
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setTextSize((s) => Math.max(75, s - 10))}
                  className="px-3 py-1 text-sm font-bold bg-gray-200 text-gray-700 rounded hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-label={t.decreaseText}
                  title={t.decreaseText}
                >
                  −
                </button>
                <input
                  id="text-size-input"
                  type="range"
                  min="75"
                  max="150"
                  value={textSize}
                  onChange={(e) => setTextSize(parseInt(e.target.value))}
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  aria-label={`${t.textSize}: ${textSize}%`}
                />
                <button
                  onClick={() => setTextSize((s) => Math.min(150, s + 10))}
                  className="px-3 py-1 text-sm font-bold bg-gray-200 text-gray-700 rounded hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-label={t.increaseText}
                  title={t.increaseText}
                >
                  +
                </button>
              </div>
            </div>

            {/* High Contrast Toggle */}
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <label htmlFor="high-contrast" className="text-sm font-semibold text-gray-700">
                {t.highContrast}
              </label>
              <button
                id="high-contrast"
                onClick={() => setHighContrast(!highContrast)}
                className={`w-12 h-6 rounded-full transition ${
                  highContrast ? 'bg-blue-600' : 'bg-gray-300'
                } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1`}
                aria-pressed={highContrast}
                aria-label={`${t.highContrast} ${highContrast ? t.enabled : t.disabled}`}
                role="switch"
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition transform ${
                    highContrast ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            {/* Underline Links Toggle */}
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <label htmlFor="underline-links" className="text-sm font-semibold text-gray-700">
                {t.underlineLinks}
              </label>
              <button
                id="underline-links"
                onClick={() => setUnderlineLinks(!underlineLinks)}
                className={`w-12 h-6 rounded-full transition ${
                  underlineLinks ? 'bg-blue-600' : 'bg-gray-300'
                } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1`}
                aria-pressed={underlineLinks}
                aria-label={`${t.underlineLinks} ${underlineLinks ? t.enabled : t.disabled}`}
                role="switch"
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition transform ${
                    underlineLinks ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            {/* Dyslexia Font Toggle */}
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <label htmlFor="dyslexia-font" className="text-sm font-semibold text-gray-700">
                {t.dyslexiaFont}
              </label>
              <button
                id="dyslexia-font"
                onClick={() => setDyslexiaFont(!dyslexiaFont)}
                className={`w-12 h-6 rounded-full transition ${
                  dyslexiaFont ? 'bg-blue-600' : 'bg-gray-300'
                } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1`}
                aria-pressed={dyslexiaFont}
                aria-label={`${t.dyslexiaFont} ${dyslexiaFont ? t.enabled : t.disabled}`}
                role="switch"
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition transform ${
                    dyslexiaFont ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            {/* Reading Guide Toggle */}
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <label htmlFor="reading-guide" className="text-sm font-semibold text-gray-700">
                {t.readingGuide}
              </label>
              <button
                id="reading-guide"
                onClick={() => setShowReadingGuide(!showReadingGuide)}
                className={`w-12 h-6 rounded-full transition ${
                  showReadingGuide ? 'bg-blue-600' : 'bg-gray-300'
                } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1`}
                aria-pressed={showReadingGuide}
                aria-label={`${t.readingGuide} ${showReadingGuide ? t.enabled : t.disabled}`}
                role="switch"
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition transform ${
                    showReadingGuide ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            {/* Reset Button */}
            <button
              onClick={handleResetAll}
              className="w-full mt-4 px-4 py-2 bg-gray-700 text-white font-semibold rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition"
              aria-label={t.resetBtn}
            >
              {t.resetBtn}
            </button>
          </div>
        </div>
      )}

      {/* Accessibility CSS Classes - add to global styles via inline styles */}
      <style>{`
        /* High Contrast Mode */
        :root.high-contrast-mode {
          --text: #000;
          --bg: #fff;
          --primary: #000;
          --accent: #000;
          --muted: #333;
        }

        :root.high-contrast-mode * {
          border-color: #000 !important;
          background-color: #fff !important;
          color: #000 !important;
        }

        :root.high-contrast-mode a {
          color: #0000ff !important;
          text-decoration: underline !important;
          font-weight: bold;
        }

        :root.high-contrast-mode button {
          border: 2px solid #000 !important;
          background-color: #fff !important;
          color: #000 !important;
        }

        /* Underline Links Mode */
        :root.underline-links-mode a {
          text-decoration: underline !important;
        }

        /* Dyslexia Font Mode */
        :root.dyslexia-font-mode {
          font-family: Arial, sans-serif !important;
          letter-spacing: 0.1em;
          line-height: 1.8;
        }

        :root.dyslexia-font-mode h1,
        :root.dyslexia-font-mode h2,
        :root.dyslexia-font-mode h3,
        :root.dyslexia-font-mode h4,
        :root.dyslexia-font-mode h5,
        :root.dyslexia-font-mode h6 {
          font-family: Arial, sans-serif !important;
        }

        /* Keyboard focus styles */
        button:focus-visible,
        input:focus-visible,
        a:focus-visible {
          outline: 3px solid #0066ff !important;
          outline-offset: 2px !important;
        }
      `}</style>
    </>
  )
}
