/**
 * GalleryPhotoUpload — batch photo/video uploader for gallery albums.
 *
 * - Up to 20 files per batch
 * - Images: jpg, jpeg, png, webp, gif, heic/heif (iPhone format)
 * - Videos: mp4, mov, avi, webm
 * - Max 50 MB per file
 * - Mobile-friendly: accept="image/*,video/*" + capture="environment"
 * - Sequential upload with live progress: "Uploading 2 / 5 files…"
 * - Per-file error reporting — one failure does not stop the rest
 * - Calls onUploaded(items) with successfully uploaded items when done
 * - Calls onClose() when user cancels or after uploads are complete
 */
import { useState, useRef } from 'react'
import { supabase } from '../../lib/supabase'
import { Upload, CheckCircle, AlertCircle, X, Loader } from 'lucide-react'

const BUCKET    = 'gallery'
const MAX_BYTES = 50 * 1024 * 1024   // 50 MB
const MAX_FILES = 20

// Input accept string — covers images + videos + HEIC by extension
const ACCEPT_INPUT = 'image/*,video/mp4,video/quicktime,video/avi,video/webm,.heic,.heif'

function isVideo(file) {
  return (file.type || '').toLowerCase().startsWith('video/')
}

function isImage(file) {
  const mt  = (file.type || '').toLowerCase()
  const ext = file.name.split('.').pop().toLowerCase()
  return mt.startsWith('image/') || ext === 'heic' || ext === 'heif'
}

function isAccepted(file) {
  return isImage(file) || isVideo(file)
}

function makeEntry(file) {
  const accepted = isAccepted(file)
  const tooBig   = file.size > MAX_BYTES
  const sizeMB   = (file.size / 1024 / 1024).toFixed(1)
  return {
    id:        Math.random().toString(36).slice(2),
    file,
    name:      file.name,
    sizeMB,
    mediaType: isVideo(file) ? 'video' : 'photo',
    status:    !accepted ? 'error' : tooBig ? 'error' : 'pending',
    error:     !accepted
                 ? 'Unsupported format'
                 : tooBig
                   ? `File is ${sizeMB} MB — exceeds the 50 MB limit`
                   : '',
    progress:  0,
    url:       '',
  }
}

export default function GalleryPhotoUpload({ onUploaded, onClose }) {
  const [entries,   setEntries]   = useState([])
  const [uploading, setUploading] = useState(false)
  const [dragging,  setDragging]  = useState(false)
  const inputRef = useRef(null)

  // ── File selection ────────────────────────────────────────────────────────
  const addFiles = (fileList) => {
    const incoming = Array.from(fileList)
    const slots    = MAX_FILES - entries.length
    if (slots <= 0) return
    const toAdd = incoming.slice(0, slots).map(makeEntry)
    setEntries((prev) => [...prev, ...toAdd])
    // reset the input so the same file can be re-selected if needed
    if (inputRef.current) inputRef.current.value = ''
  }

  const removeEntry = (id) => setEntries((prev) => prev.filter((e) => e.id !== id))

  // ── Drag & drop ───────────────────────────────────────────────────────────
  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    addFiles(e.dataTransfer.files)
  }

  // ── Counters ──────────────────────────────────────────────────────────────
  const pendingCount  = entries.filter((e) => e.status === 'pending').length
  const doneCount     = entries.filter((e) => e.status === 'done').length
  const totalToUpload = entries.filter((e) => ['pending', 'uploading', 'done'].includes(e.status)).length

  // ── Upload ────────────────────────────────────────────────────────────────
  const startUpload = async () => {
    const hasPending = entries.some((e) => e.status === 'pending')
    if (!hasPending) return

    setUploading(true)

    // Work on a mutable copy so we can pass updated state to setEntries each iteration
    let rows = [...entries]
    let uploaded = 0

    for (let i = 0; i < rows.length; i++) {
      if (rows[i].status !== 'pending') continue

      // Mark as uploading
      rows = rows.map((r, idx) =>
        idx === i ? { ...r, status: 'uploading', progress: 20 } : r
      )
      setEntries([...rows])

      try {
        const file = rows[i].file
        const ext  = file.name.split('.').pop().toLowerCase()
        const path = `uploads/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

        const { error: upErr } = await supabase.storage
          .from(BUCKET)
          .upload(path, file, { cacheControl: '31536000', upsert: false })

        if (upErr) throw upErr

        const { data } = supabase.storage.from(BUCKET).getPublicUrl(path)
        uploaded++

        rows = rows.map((r, idx) =>
          idx === i ? { ...r, status: 'done', progress: 100, url: data.publicUrl } : r
        )
      } catch (err) {
        rows = rows.map((r, idx) =>
          idx === i
            ? { ...r, status: 'error', error: err.message || 'Upload failed — check the gallery bucket exists' }
            : r
        )
      }

      setEntries([...rows])
    }

    setUploading(false)

    // Build items array for parent
    const items = rows
      .filter((r) => r.status === 'done')
      .map((r) => ({
        id:        'item_' + Date.now() + '_' + Math.random().toString(36).slice(2),
        type:      r.mediaType,
        url:       r.url,
        caption:   '',
        alt:       r.name,
      }))

    if (items.length > 0) {
      onUploaded(items)
      // Auto-close after a short success pause
      setTimeout(() => onClose?.(), 1500)
    }
  }

  // ── Progress label ────────────────────────────────────────────────────────
  const progressPct  = totalToUpload > 0 ? Math.round((doneCount / totalToUpload) * 100) : 0
  const progressLabel = uploading
    ? `Uploading ${doneCount + 1} / ${totalToUpload} files…`
    : doneCount > 0 && !uploading
      ? `${doneCount} file${doneCount !== 1 ? 's' : ''} uploaded ✓`
      : null

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="border border-blue-200 rounded-xl p-3 bg-blue-50 mb-3 space-y-3">

      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold text-blue-800">Add Photos / Videos</p>
        {!uploading && (
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition"
            aria-label="Close uploader"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Drop zone */}
      <div
        className={`border-2 border-dashed rounded-xl p-4 text-center transition-all select-none ${
          uploading
            ? 'opacity-50 pointer-events-none border-gray-300'
            : dragging
              ? 'border-[#1A3C2E] bg-[#1A3C2E]/5 cursor-copy'
              : 'border-blue-300 hover:border-[#1A3C2E] hover:bg-white cursor-pointer'
        }`}
        onClick={() => !uploading && inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
      >
        {/* Hidden file input — mobile-friendly */}
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPT_INPUT}
          multiple
          capture="environment"
          className="hidden"
          onChange={(e) => addFiles(e.target.files)}
        />

        <Upload size={18} className="mx-auto mb-1.5 text-blue-400" />
        <p className="text-xs font-medium text-gray-700">
          Tap to choose photos/videos or drag &amp; drop here
        </p>
        <p className="text-[10px] text-gray-400 mt-0.5">
          JPG · PNG · WebP · GIF · HEIC · MP4 · MOV · WebM · max 50 MB each · up to {MAX_FILES} files
        </p>
        {entries.length > 0 && entries.length < MAX_FILES && (
          <p className="text-[10px] text-blue-500 mt-1 font-medium">
            {entries.length} selected — tap again to add more
          </p>
        )}
        {entries.length >= MAX_FILES && (
          <p className="text-[10px] text-amber-600 mt-1 font-medium">
            Maximum {MAX_FILES} files reached
          </p>
        )}
      </div>

      {/* File list */}
      {entries.length > 0 && (
        <div className="space-y-1 max-h-52 overflow-y-auto pr-0.5">
          {entries.map((entry) => (
            <div
              key={entry.id}
              className="flex items-center gap-2 bg-white rounded-lg px-2.5 py-1.5 border border-gray-100 text-xs"
            >
              <span className="flex-shrink-0 text-sm" aria-hidden="true">
                {entry.mediaType === 'video' ? '🎥' : '📷'}
              </span>
              <span className="flex-1 truncate text-gray-700 min-w-0">{entry.name}</span>
              <span className="flex-shrink-0 text-gray-400 text-[10px] tabular-nums">
                {entry.sizeMB} MB
              </span>

              {/* Status icon */}
              {entry.status === 'pending'   && <span className="flex-shrink-0 w-2 h-2 rounded-full bg-gray-300" />}
              {entry.status === 'uploading' && <Loader size={12} className="flex-shrink-0 animate-spin text-blue-500" />}
              {entry.status === 'done'      && <CheckCircle size={12} className="flex-shrink-0 text-green-500" />}
              {entry.status === 'error'     && (
                <span title={entry.error} className="flex-shrink-0 text-red-400 cursor-help">
                  <AlertCircle size={12} />
                </span>
              )}

              {/* Remove button — only when not currently uploading */}
              {!uploading && entry.status !== 'done' && (
                <button
                  type="button"
                  onClick={() => removeEntry(entry.id)}
                  className="flex-shrink-0 text-gray-300 hover:text-red-400 transition"
                  aria-label={`Remove ${entry.name}`}
                >
                  <X size={11} />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Per-file errors */}
      {entries.some((e) => e.status === 'error') && (
        <div className="space-y-0.5">
          {entries.filter((e) => e.status === 'error').map((e) => (
            <p key={e.id} className="text-[11px] text-red-600 flex items-start gap-1">
              <AlertCircle size={10} className="flex-shrink-0 mt-0.5" />
              <span><strong>{e.name}</strong>: {e.error}</span>
            </p>
          ))}
        </div>
      )}

      {/* Upload progress bar */}
      {(uploading || (doneCount > 0 && !uploading)) && (
        <div>
          {progressLabel && (
            <p className="text-xs text-blue-700 font-medium mb-1">{progressLabel}</p>
          )}
          <div className="w-full bg-blue-100 rounded-full h-1.5 overflow-hidden">
            <div
              className="h-1.5 bg-[#1A3C2E] rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      )}

      {/* Action buttons */}
      {entries.length > 0 && (
        <div className="flex gap-2 justify-end">
          {!uploading && (
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1 border border-gray-300 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition"
            >
              Cancel
            </button>
          )}
          <button
            type="button"
            onClick={startUpload}
            disabled={uploading || pendingCount === 0}
            className="flex items-center gap-1.5 px-3 py-1 bg-[#1A3C2E] text-white rounded-lg text-xs font-semibold hover:bg-[#163827] disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {uploading ? (
              <><Loader size={11} className="animate-spin" /> Uploading…</>
            ) : (
              <>
                <Upload size={11} />
                Upload {pendingCount} file{pendingCount !== 1 ? 's' : ''}
              </>
            )}
          </button>
        </div>
      )}
    </div>
  )
}
