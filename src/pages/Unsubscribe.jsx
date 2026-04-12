import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001'

export default function Unsubscribe() {
  useSEO('Unsubscribe | Guard Family Foundation', 'Unsubscribe from the Guard Family Foundation newsletter.')
  const [searchParams] = useSearchParams()
  const email = searchParams.get('email') || ''

  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [message, setMessage] = useState('')

  const handleUnsubscribe = async () => {
    if (!email) {
      setStatus('error')
      setMessage('No email address provided.')
      return
    }
    setStatus('loading')
    try {
      const res = await fetch(`${API_BASE}/api/newsletter/unsubscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setStatus('success')
        setMessage(data.message || 'You have been unsubscribed.')
      } else {
        setStatus('error')
        setMessage(data.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setMessage('Could not reach the server. Please try again later.')
    }
  }

  return (
    <div className="pt-16 min-h-screen flex items-center justify-center px-5 bg-thistle-100">
      <div className="max-w-md w-full bg-white rounded-xl border border-gray-200 p-8 text-center shadow-sm">
        {status === 'success' ? (
          <>
            <div className="text-4xl mb-4">✅</div>
            <h1 className="text-xl font-bold text-gray-900 mb-2">Unsubscribed</h1>
            <p className="text-gray-600 mb-6">{message}</p>
            <Link to="/" className="inline-flex items-center gap-2 px-5 py-2 bg-sea-green text-white rounded-full text-sm font-semibold hover:bg-sea-green-lt transition">
              Back to home
            </Link>
          </>
        ) : (
          <>
            <div className="text-4xl mb-4">📧</div>
            <h1 className="text-xl font-bold text-gray-900 mb-2">Unsubscribe from Newsletter</h1>
            {email ? (
              <p className="text-gray-600 mb-6">
                Are you sure you want to unsubscribe <strong>{email}</strong> from The Guard Family Foundation newsletter?
              </p>
            ) : (
              <p className="text-gray-600 mb-6">No email address was provided in the link.</p>
            )}

            {status === 'error' && (
              <p className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded p-3">{message}</p>
            )}

            {email && (
              <button
                onClick={handleUnsubscribe}
                disabled={status === 'loading'}
                className="w-full px-5 py-2 bg-sea-green text-white rounded-full text-sm font-semibold hover:bg-sea-green-lt transition disabled:opacity-60 mb-3"
              >
                {status === 'loading' ? 'Processing…' : 'Yes, unsubscribe me'}
              </button>
            )}
            <Link to="/" className="block text-sm text-gray-500 hover:text-gray-700 transition">
              Cancel, take me home
            </Link>
          </>
        )}
      </div>
    </div>
  )
}
