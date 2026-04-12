import React, { useState, useMemo, useEffect, useContext } from 'react'
import { X, ArrowLeft, ArrowRight, Play } from 'lucide-react'
import { LanguageContext } from '../contexts/LanguageContext'
import { GALLERY_TRANSLATIONS } from '../i18n/translations'
import { useCMS } from '../hooks/useCMS'
import { useSEO } from '../hooks/useSEO'

// ── YouTube helpers ───────────────────────────────────────────────────────────

function getYouTubeId(url) {
  if (!url) return null
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/|shorts\/))([^?&\s]{11})/)
  return m ? m[1] : null
}

function getYouTubeThumbnail(url) {
  const id = getYouTubeId(url)
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null
}

// ── Album lightbox modal ──────────────────────────────────────────────────────

function AlbumLightbox({ album, onClose }) {
  const items = album.items || []
  const [index, setIndex] = useState(0)

  const prev = () => setIndex((i) => (i === 0 ? items.length - 1 : i - 1))
  const next = () => setIndex((i) => (i === items.length - 1 ? 0 : i + 1))

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape')     onClose()
      if (e.key === 'ArrowLeft')  prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [items.length])

  if (items.length === 0) return null

  const item = items[index]
  const ytId = item.type === 'youtube' ? getYouTubeId(item.url || item.original_url || '') : null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery: ${album.title}`}
    >
      <div
        className="relative w-full max-w-5xl max-h-[95vh] flex flex-col rounded-2xl overflow-hidden bg-black"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 bg-black/80 border-b border-white/10 flex-shrink-0">
          <div>
            <h2 className="text-white text-sm font-semibold">{album.title}</h2>
            {album.date && <p className="text-white/50 text-xs">{album.date}</p>}
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white/60 text-xs font-mono">{index + 1} / {items.length}</span>
            <button
              type="button"
              onClick={onClose}
              className="text-white/70 hover:text-white transition focus:outline-none"
              aria-label="Close"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Main viewer */}
        <div className="relative flex-1 flex items-center justify-center bg-black overflow-hidden" style={{ minHeight: 0 }}>
          {/* Prev / Next */}
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full transition focus:outline-none"
                aria-label="Previous"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full transition focus:outline-none"
                aria-label="Next"
              >
                <ArrowRight size={18} />
              </button>
            </>
          )}

          {/* Content */}
          <div className="w-full h-full flex items-center justify-center" style={{ maxHeight: '65vh' }}>
            {item.type === 'photo' && (
              <img
                key={index}
                src={item.url}
                alt={item.alt || item.caption || ''}
                className="max-w-full max-h-full object-contain"
              />
            )}
            {item.type === 'youtube' && (
              <iframe
                key={index}
                src={`${item.url || `https://www.youtube.com/embed/${ytId}`}?autoplay=1`}
                allow="autoplay; encrypted-media"
                allowFullScreen
                className="w-full"
                style={{ height: '65vh' }}
                title={item.caption || 'Video'}
              />
            )}
            {item.type === 'video' && (
              <video
                key={index}
                src={item.url}
                controls
                autoPlay
                className="max-w-full max-h-full"
                style={{ maxHeight: '65vh' }}
              >
                <track kind="captions" />
              </video>
            )}
            {item.type === 'embed' && item.embed_code && (
              <div
                key={index}
                className="w-full"
                style={{ maxHeight: '65vh' }}
                dangerouslySetInnerHTML={{ __html: item.embed_code }}
              />
            )}
          </div>
        </div>

        {/* Caption + thumbnail strip */}
        <div className="bg-black/90 border-t border-white/10 flex-shrink-0">
          {item.caption && (
            <p className="text-white/80 text-sm px-5 py-2">{item.caption}</p>
          )}
          {/* Thumbnail strip — only if >1 item */}
          {items.length > 1 && (
            <div className="flex gap-1.5 overflow-x-auto px-4 pb-3 pt-1">
              {items.map((it, i) => {
                const thumb = it.type === 'photo'
                  ? it.url
                  : it.type === 'youtube'
                    ? getYouTubeThumbnail(it.url || it.original_url || '')
                    : null
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIndex(i)}
                    className="flex-shrink-0 focus:outline-none"
                    style={{
                      width: 52, height: 36,
                      borderRadius: 6,
                      overflow: 'hidden',
                      border: `2px solid ${i === index ? '#fff' : 'transparent'}`,
                      opacity: i === index ? 1 : 0.55,
                      transition: 'opacity 0.15s, border-color 0.15s',
                    }}
                    aria-label={`Go to item ${i + 1}`}
                  >
                    {thumb ? (
                      <img src={thumb} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                        <Play size={12} className="text-white/60" />
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Album grid card ───────────────────────────────────────────────────────────

function AlbumCard({ album, onClick }) {
  const items = album.items || []
  const photoCount = items.filter((i) => i.type === 'photo').length
  const videoCount = items.filter((i) => i.type !== 'photo').length

  // Choose cover: explicit cover_image, or first photo, or first video thumbnail
  const cover = album.cover_image
    || items.find((i) => i.type === 'photo')?.url
    || getYouTubeThumbnail(items.find((i) => i.type === 'youtube')?.url || '')
    || null

  return (
    <button
      type="button"
      onClick={onClick}
      className="group text-left rounded-xl overflow-hidden border border-gray-200 bg-white hover:shadow-lg transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-sea-green"
    >
      {/* Cover image */}
      <div className="relative overflow-hidden bg-gray-100" style={{ aspectRatio: '16/9' }}>
        {cover ? (
          <img
            src={cover}
            alt={album.title}
            className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2">
            <span className="text-4xl">📁</span>
            <span className="text-xs text-gray-400">No photos yet</span>
          </div>
        )}
        {/* Overlay badge */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition" />
        <div className="absolute bottom-2 right-2 flex gap-1">
          {photoCount > 0 && (
            <span className="bg-black/70 text-white text-[10px] font-mono px-1.5 py-0.5 rounded">
              {photoCount} 📷
            </span>
          )}
          {videoCount > 0 && (
            <span className="bg-black/70 text-white text-[10px] font-mono px-1.5 py-0.5 rounded">
              {videoCount} 🎥
            </span>
          )}
        </div>
      </div>
      {/* Info */}
      <div className="p-3">
        <h3 className="text-sm font-semibold text-gray-900 group-hover:text-sea-green transition line-clamp-1">
          {album.title || 'Untitled Album'}
        </h3>
        {album.date && (
          <p className="text-xs text-gray-400 font-mono mt-0.5">{album.date}</p>
        )}
      </div>
    </button>
  )
}

// ── Main Gallery page ─────────────────────────────────────────────────────────

export default function Gallery() {
  useSEO('Gallery | Guard Family Foundation', 'Browse photos and videos from Guard Family Foundation events, programs, and community activities in Rwanda.')
  const { language } = useContext(LanguageContext)
  const t = GALLERY_TRANSLATIONS[language] || GALLERY_TRANSLATIONS.EN
  const { data: cms } = useCMS('gallery')

  const isEN = language === 'EN'
  const c = (key, fallback) => (isEN ? cms?.[key] || fallback : fallback)

  const sectionEye  = c('section_eye',  t.sectionEye  || 'OUR GALLERY')
  const pageTitle   = c('title',        t.title        || 'Capturing our impact')
  const description = c('description',  t.description  || 'Browse photos and moments from our events, projects, and community programmes.')
  const bgColor     = cms?.bg_color || ''

  // Parse albums from CMS
  const albums = useMemo(() => {
    if (cms?.albums) {
      try {
        const parsed = JSON.parse(cms.albums)
        if (Array.isArray(parsed)) return parsed
      } catch {}
    }
    return []
  }, [cms])

  // Filter: All / Photos / Videos
  const [filter, setFilter] = useState('All')
  const [openAlbum, setOpenAlbum] = useState(null)

  const filteredAlbums = useMemo(() => {
    if (filter === 'All') return albums
    if (filter === 'Photos') return albums.filter((a) => (a.items || []).some((i) => i.type === 'photo'))
    if (filter === 'Videos') return albums.filter((a) => (a.items || []).some((i) => i.type !== 'photo'))
    return albums
  }, [albums, filter])

  // Prevent body scroll when lightbox is open
  useEffect(() => {
    document.body.style.overflow = openAlbum ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [openAlbum])

  return (
    <div className="pt-16">
      <section
        className="py-20 px-5 relative overflow-hidden"
        aria-labelledby="gallery-heading"
        style={bgColor ? { backgroundColor: bgColor } : {}}
      >
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Page header */}
          <div className="mb-12">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-8 h-0.5 bg-sea-green" aria-hidden="true" />
              <span className="text-xs font-mono tracking-wider text-sea-green">{sectionEye}</span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
              <h1
                id="gallery-heading"
                className="text-5xl font-bold"
                dangerouslySetInnerHTML={{ __html: pageTitle }}
              />
              <p
                className="text-lg text-gray-700"
                dangerouslySetInnerHTML={{ __html: description }}
              />
            </div>
          </div>

          {/* Filter tabs */}
          <div className="flex gap-2 mb-8" role="group" aria-label="Filter gallery">
            {['All', 'Photos', 'Videos'].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`px-5 py-1.5 rounded-full text-xs font-mono tracking-wider transition focus:outline-none focus:ring-2 focus:ring-sea-green focus:ring-offset-1 ${
                  filter === f
                    ? 'bg-sea-green text-white'
                    : 'border border-gray-300 text-gray-600 bg-white hover:border-sea-green hover:text-sea-green'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Albums grid */}
          {albums.length === 0 ? (
            <div className="text-center py-24 rounded-xl border border-dashed border-gray-300 bg-thistle-100">
              <p className="text-2xl mb-3">📸</p>
              <p className="text-gray-500 font-medium">No gallery items yet. Check back soon.</p>
            </div>
          ) : filteredAlbums.length === 0 ? (
            <div className="text-center py-16 rounded-xl border border-dashed border-gray-300 bg-thistle-100">
              <p className="text-gray-500">No albums match this filter.</p>
              <button
                type="button"
                onClick={() => setFilter('All')}
                className="mt-2 text-sm font-mono tracking-wider text-sea-green hover:underline focus:outline-none"
              >
                Show all
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredAlbums.map((album) => (
                <AlbumCard
                  key={album.id}
                  album={album}
                  onClick={() => setOpenAlbum(album)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {openAlbum && (
        <AlbumLightbox album={openAlbum} onClose={() => setOpenAlbum(null)} />
      )}
    </div>
  )
}
