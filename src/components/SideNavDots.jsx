import React, { useState, useEffect } from 'react'

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'programs', label: 'What We Do' },
  { id: 'nobel-tech', label: 'Nobel Tech Café' },
  { id: 'impact', label: 'Impact' },
  { id: 'team', label: 'Team' },
  { id: 'get-involved', label: 'Get Involved' },
  { id: 'contact-section', label: 'Contact' },
]

export default function SideNavDots() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const observers = []
    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id)
        },
        { threshold: 0.5 }
      )
      observer.observe(el)
      observers.push(observer)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [])

  const handleClick = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-3.5">
      {sections.map(({ id, label }) => (
        <button
          key={id}
          onClick={() => handleClick(id)}
          aria-label={`Go to ${label}`}
          className="group relative flex items-center justify-end"
        >
          {/* Tooltip label */}
          <span className="absolute right-6 mr-0.5 px-2 py-1 bg-gray-900/90 text-white text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            {label}
          </span>
          {/* Dot */}
          <span
            className={`block rounded-full transition-all duration-300 ${
              active === id
                ? 'w-3 h-3 bg-orchid-500 shadow-sm'
                : 'w-2 h-2 bg-gray-300 group-hover:bg-sea-green-500'
            }`}
          />
        </button>
      ))}
    </div>
  )
}
