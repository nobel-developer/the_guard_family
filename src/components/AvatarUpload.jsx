/**
 * AvatarUpload — reusable profile picture uploader
 * Props:
 *   bucket      - Supabase Storage bucket name
 *   path        - storage path prefix, e.g. "volunteers/" or "admins/"
 *   value       - current image URL (if any)
 *   onChange    - called with the new public URL after upload
 *   label       - optional label text (default: "Profile Picture")
 *   size        - circle size in px (default: 80)
 *   initials    - fallback text shown in avatar circle when no image
 */
import { useState, useRef } from 'react'
import { supabase } from '../lib/supabase'
import { Camera, Loader2, CheckCircle, AlertCircle } from 'lucide-react'

const MAX_BYTES = 10 * 1024 * 1024 // 10 MB
const ACCEPT    = 'image/jpeg,image/png,image/webp'

export default function AvatarUpload({ bucket, path = '', value, onChange, label = 'Profile Picture', size = 80, initials = '?' }) {
  const [preview,  setPreview]  = useState(value || null)
  const [status,   setStatus]   = useState(null) // null | 'uploading' | 'success' | 'error'
  const [errMsg,   setErrMsg]   = useState('')
  const inputRef = useRef(null)

  const handleFile = async (file) => {
    if (!file) return

    // Validate type
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setErrMsg('Only JPG, PNG, or WebP images are allowed.')
      setStatus('error')
      return
    }
    // Validate size
    if (file.size > MAX_BYTES) {
      setErrMsg('Image must be under 10 MB.')
      setStatus('error')
      return
    }

    // Show local preview immediately
    const objectUrl = URL.createObjectURL(file)
    setPreview(objectUrl)
    setStatus('uploading')
    setErrMsg('')

    try {
      const ext      = file.name.split('.').pop().toLowerCase()
      const filename = `${path}${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(filename, file, { cacheControl: '3600', upsert: false })

      if (uploadError) throw uploadError

      const { data } = supabase.storage.from(bucket).getPublicUrl(filename)
      const publicUrl = data.publicUrl

      setPreview(publicUrl)
      setStatus('success')
      onChange?.(publicUrl)

      // Clear success indicator after 2s
      setTimeout(() => setStatus(null), 2000)
    } catch (err) {
      console.error('[AvatarUpload]', err)
      setErrMsg(err.message || 'Upload failed. Check Supabase bucket settings.')
      setStatus('error')
      setPreview(value || null) // revert preview
    }
  }

  const handleChange = (e) => handleFile(e.target.files?.[0])
  const handleDrop   = (e) => { e.preventDefault(); handleFile(e.dataTransfer.files?.[0]) }

  return (
    <div className="flex flex-col items-center gap-2" style={{ width: size + 40 }}>
      {label && <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide text-center">{label}</p>}

      {/* Avatar circle */}
      <div
        className="relative cursor-pointer group"
        style={{ width: size, height: size }}
        onClick={() => inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
      >
        <div
          className="w-full h-full rounded-full overflow-hidden border-2 border-gray-200 bg-gray-100 flex items-center justify-center text-gray-500 font-bold select-none"
          style={{ fontSize: size * 0.3 }}
        >
          {preview
            ? <img src={preview} alt="avatar" className="w-full h-full object-cover" />
            : <span>{initials}</span>
          }
        </div>

        {/* Overlay on hover */}
        <div className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
          {status === 'uploading'
            ? <Loader2 size={size * 0.28} className="text-white animate-spin" />
            : <Camera size={size * 0.28} className="text-white" />
          }
        </div>

        {/* Status badge */}
        {status === 'success' && (
          <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-0.5">
            <CheckCircle size={14} className="text-white" />
          </div>
        )}
        {status === 'error' && (
          <div className="absolute -bottom-1 -right-1 bg-red-500 rounded-full p-0.5">
            <AlertCircle size={14} className="text-white" />
          </div>
        )}
      </div>

      <p className="text-[10px] text-gray-400 text-center leading-tight">
        Click or drag to upload<br />JPG · PNG · WebP · max 10 MB
      </p>

      {status === 'error' && (
        <p className="text-xs text-red-600 text-center max-w-[140px]">{errMsg}</p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPT}
        className="hidden"
        onChange={handleChange}
      />
    </div>
  )
}
