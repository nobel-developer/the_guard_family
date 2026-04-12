import React from 'react'
import Contact from '../components/Contact'
import { useFeatureFlags } from '../hooks/useFeatureFlags'
import { useSEO } from '../hooks/useSEO'

export default function ContactPage() {
  useSEO('Contact Us | Guard Family Foundation', 'Get in touch with the Guard Family Foundation. We\'re based in Kigali, Rwanda and respond within 48 hours.')
  const { isEnabled } = useFeatureFlags()

  if (!isEnabled('contact_form')) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center bg-thistle-100 px-4">
        <div className="text-center max-w-md">
          <div className="text-5xl mb-4">📬</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Contact Form Temporarily Unavailable</h2>
          <p className="text-gray-600 mb-4">Our contact form is currently unavailable. Please reach us directly:</p>
          <p className="font-semibold text-sea-green">theguardfamilyf@gmail.com</p>
          <p className="text-gray-600 mt-1">+250 792 048 080</p>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-16">
      <Contact />
    </div>
  )
}
