/**
 * CMSImageUpload — image field with two input methods:
 *   1. File upload (drag-and-drop or click) → uploads to Supabase cms-images bucket
 *   2. URL paste → validates the URL loads as an image before confirming
 *
 * Props:
 *   value     - current confirmed image URL (string)
 *   onChange  - called with the new public URL on success, or '' to clear
 *   label     - field label shown above the control
 *   hint      - optional hint text below the label
 */
import { useState, useRef } from 'react'
import { supabase } from '../../lib/supabase'
import { Upload, X, CheckCircle, AlertCircle, Link, Loader } from 'lucide-react'

const BUCKET    = 'cms-images'
const MAX_BYTES = 5 * 1024 * 1024          // 5 MB
const ACCEPT    = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']
const inputCls  = 'w-full border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#1A3C2E] bg-white text-gray-700'
const API_BASE  = import.meta.env.VITE_API_URL || 'http://localhost:3001'

/**
 * Returns true for URLs that require server-side proxying:
 *   - Google Drive share links (CORS + virus-scan redirect)
 *   - Dropbox share links
 *   - OneDrive / 1drv.ms share links
 *   - Google Photos share links
 * Direct image URLs (ending in .jpg, .png, etc.) are loaded directly.
 */
function needsProxy(url) {
  if (!url) return false
  return (
    url.includes('drive.google.com') ||
    url.includes('dropbox.com')       ||
    url.includes('onedrive.live.com') ||
    url.includes('1drv.ms')           ||
    url.includes('photos.google.com') ||
    url.includes('sharepoint.com')
  )
}

function toProxyUrl(url) {
  return `${API_BASE}/api/proxy-image?url=${encodeURIComponent(url)}`
}

export default function CMSImageUpload({ value, onChange, label, hint }) {
  // ── Upload state ─────────────────────────────────────────────────────────────
  const [dragging,      setDragging]      = useState(false)
  const [progress,      setProgress]      = useState(0)
  const [uploadStatus,  setUploadStatus]  = useState(null)   // null | 'uploading' | 'success' | 'error'
  const [uploadErr,     setUploadErr]     = useState('')

  // ── URL paste state ──────────────────────────────────────────────────────────
  const [urlInput,  setUrlInput]  = useState('')
  const [urlStatus, setUrlStatus] = useState(null)   // null | 'validating' | 'error'
  const [urlError,  setUrlError]  = useState('')

  const inputRef = useRef(null)

  // ── File upload ──────────────────────────────────────────────────────────────
  const upload = async (file) => {
    if (!file) return

    if (!ACCEPT.includes(file.type)) {
      setUploadErr('Only JPG, PNG, WebP, or SVG files are allowed.')
      setUploadStatus('error')
      return
    }
    if (file.size > MAX_BYTES) {
      setUploadErr('File must be under 5 MB.')
      setUploadStatus('error')
      return
    }

    setUploadStatus('uploading')
    setProgress(10)
    setUploadErr('')

    try {
      const ext      = file.name.split('.').pop().toLowerCase()
      const filename = `cms/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

      setProgress(30)
      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(filename, file, { cacheControl: '3600', upsert: false })
      if (uploadError) throw uploadError

      setProgress(90)
      const { data } = supabase.storage.from(BUCKET).getPublicUrl(filename)
      setProgress(100)
      setUploadStatus('success')
      onChange?.(data.publicUrl)
      setTimeout(() => { setUploadStatus(null); setProgress(0) }, 2500)
    } catch (err) {
      console.error('[CMSImageUpload] upload error:', err)
      setUploadErr(err.message || 'Upload failed. Check the "cms-images" bucket exists and is public.')
      setUploadStatus('error')
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    upload(e.dataTransfer.files?.[0])
  }

  // ── URL confirm ──────────────────────────────────────────────────────────────
  const confirmUrl = async () => {
    const raw = urlInput.trim()
    if (!raw) return

    const isDrive   = raw.includes('drive.google.com')
    const proxied   = needsProxy(raw)
    const url       = proxied ? toProxyUrl(raw) : raw

    setUrlStatus('validating')
    setUrlError('')

    try {
      await new Promise((resolve, reject) => {
        const img = new window.Image()
        img.onerror = () => reject(new Error('failed'))
        img.src     = url
        // 15 s timeout — proxy cold-fetch can be slow
        const timeout = setTimeout(() => reject(new Error('timeout')), 15000)
        img.onload = () => { clearTimeout(timeout); resolve() }
      })
      onChange?.(url)
      setUrlInput('')
      setUrlStatus(null)
    } catch {
      if (isDrive) {
        setUrlError('Google Drive blocked this image. Please download and upload directly instead.')
      } else if (proxied) {
        setUrlError('Could not load image via proxy. Download the file and upload directly instead.')
      } else {
        setUrlError('Could not load image from this URL. Make sure it is a direct public link to an image.')
      }
      setUrlStatus('error')
    }
  }

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-semibold text-gray-700 mb-1">{label}</label>
      )}
      {hint && <p className="text-xs text-gray-400 mb-1.5">{hint}</p>}

      {/* Current image preview */}
      {value && (
        <div className="relative mb-3 rounded-xl overflow-hidden border border-gray-200 bg-gray-50" style={{ maxHeight: 160 }}>
          <img src={value} alt="Current" className="w-full h-40 object-cover" />
          <button
            type="button"
            onClick={() => onChange?.('')}
            className="absolute top-2 right-2 bg-white/90 hover:bg-white rounded-full p-1 shadow text-red-500 hover:text-red-700 transition"
            title="Remove image"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Two-column: upload zone (left) + URL paste (right) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

        {/* ── Left: drag-and-drop / click upload ── */}
        <div
          className={`relative border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all select-none ${
            dragging
              ? 'border-[#1A3C2E] bg-[#1A3C2E]/5'
              : uploadStatus === 'error'
              ? 'border-red-300 bg-red-50'
              : 'border-gray-300 hover:border-[#1A3C2E] hover:bg-gray-50'
          }`}
          onClick={() => { setUploadStatus(null); inputRef.current?.click() }}
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
        >
          <input
            ref={inputRef}
            type="file"
            accept={ACCEPT.join(',')}
            className="hidden"
            onChange={(e) => upload(e.target.files?.[0])}
          />

          {uploadStatus === 'uploading' ? (
            <div className="py-1">
              <p className="text-xs text-gray-500 mb-1.5">Uploading… {progress}%</p>
              <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                <div
                  className="h-1.5 bg-[#1A3C2E] rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          ) : uploadStatus === 'success' ? (
            <div className="flex items-center justify-center gap-1.5 text-green-600 py-1">
              <CheckCircle size={14} />
              <span className="text-xs font-medium">Uploaded!</span>
            </div>
          ) : (
            <div className="py-1">
              <div className="flex justify-center mb-1.5">
                {uploadStatus === 'error'
                  ? <AlertCircle size={20} className="text-red-400" />
                  : <Upload size={20} className="text-gray-400" />
                }
              </div>
              <p className="text-xs font-medium text-gray-600 leading-snug">
                {uploadStatus === 'error' ? 'Failed — click to retry' : 'Click to upload or drag here'}
              </p>
              <p className="text-[10px] text-gray-400 mt-0.5">JPG · PNG · WebP · SVG · max 5 MB</p>
            </div>
          )}
        </div>

        {/* ── Right: URL paste ── */}
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold text-gray-600 flex items-center gap-1">
            <Link size={11} className="flex-shrink-0" />
            Or paste image URL
          </p>
          <input
            type="url"
            value={urlInput}
            placeholder="https://example.com/photo.jpg"
            className={inputCls}
            onChange={(e) => {
              setUrlInput(e.target.value)
              setUrlStatus(null)
              setUrlError('')
            }}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); confirmUrl() } }}
          />
          <button
            type="button"
            onClick={confirmUrl}
            disabled={!urlInput.trim() || urlStatus === 'validating'}
            className="flex items-center justify-center gap-1.5 px-3 py-1.5 bg-[#1A3C2E] text-white rounded-lg text-xs font-semibold hover:bg-[#163827] disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {urlStatus === 'validating' ? (
              <><Loader size={11} className="animate-spin" /> Checking…</>
            ) : (
              'Confirm URL'
            )}
          </button>

          {urlStatus === 'error' && urlError && (
            <p className="text-xs text-red-600 leading-snug">{urlError}</p>
          )}
          <p className="text-[10px] text-gray-400 leading-snug">
            Google Drive, Dropbox, and OneDrive links are supported — paste any share link and it loads automatically.
          </p>
        </div>
      </div>

      {/* Upload error shown below the grid */}
      {uploadStatus === 'error' && uploadErr && (
        <p className="text-xs text-red-600 mt-1.5">{uploadErr}</p>
      )}
    </div>
  )
}
