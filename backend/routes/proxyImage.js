/**
 * GET /api/proxy-image?url=ENCODED_URL
 *
 * Server-side image proxy using axios.
 * Fetches image bytes server-side (bypassing browser CORS) and streams
 * them back to the client with the correct Content-Type.
 *
 * Google Drive: extracts the file ID and fetches with confirm=t to skip
 * the virus-scan warning page.
 *
 * Cache: in-memory, 24-hour TTL, 15 MB max.
 */

const express = require('express')
const axios   = require('axios')
const router  = express.Router()

// ── Cache ────────────────────────────────────────────────────────────────────

const CACHE_TTL = 24 * 60 * 60 * 1000   // 24 h
const MAX_BYTES = 15 * 1024 * 1024       // 15 MB
const cache     = new Map()              // originalUrl → { buffer, contentType, cachedAt }

function getCached(key) {
  const e = cache.get(key)
  if (!e) return null
  if (Date.now() - e.cachedAt > CACHE_TTL) { cache.delete(key); return null }
  return e
}

// ── Google Drive file-ID extraction ─────────────────────────────────────────

function extractDriveId(url) {
  // /file/d/FILE_ID/view  (most common share link)
  const m1 = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/)
  if (m1) return m1[1]

  // ?id=FILE_ID or &id=FILE_ID  (open?id=, uc?id= formats)
  const m2 = url.match(/[?&]id=([a-zA-Z0-9_-]+)/)
  if (m2) return m2[1]

  return null
}

function isGoogleDrive(url) {
  return url.includes('drive.google.com') || url.includes('drive.usercontent.google.com')
}

// ── Build the fetch URL ──────────────────────────────────────────────────────

function buildFetchUrl(rawUrl) {
  if (isGoogleDrive(rawUrl)) {
    const id = extractDriveId(rawUrl)
    if (id) {
      // confirm=t bypasses the virus-scan redirect for large files
      return `https://drive.google.com/uc?export=download&id=${id}&confirm=t`
    }
  }
  return rawUrl
}

// ── Route ────────────────────────────────────────────────────────────────────

router.get('/', async (req, res) => {
  const rawUrl = req.query.url
  if (!rawUrl) {
    return res.status(400).json({ error: 'Missing ?url= parameter' })
  }

  let decoded
  try { decoded = decodeURIComponent(rawUrl) } catch {
    return res.status(400).json({ error: 'Malformed URL encoding' })
  }

  if (!/^https?:\/\//i.test(decoded)) {
    return res.status(400).json({ error: 'Only http/https URLs are supported' })
  }

  // Serve from cache if available
  const cached = getCached(decoded)
  if (cached) {
    res.setHeader('Content-Type',            cached.contentType)
    res.setHeader('Cache-Control',           'public, max-age=86400')
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('X-Proxy-Cache',           'HIT')
    return res.send(cached.buffer)
  }

  const fetchUrl = buildFetchUrl(decoded)

  try {
    const response = await axios.get(fetchUrl, {
      responseType: 'arraybuffer',
      maxRedirects: 10,
      timeout:      20_000,
      maxContentLength: MAX_BYTES,
      headers: {
        'User-Agent': 'Mozilla/5.0',
        'Accept':     'image/*',
      },
    })

    const contentType = response.headers['content-type'] || 'application/octet-stream'
    const buffer      = Buffer.from(response.data)

    // Cache images only
    if (/^image\//i.test(contentType) || contentType === 'application/octet-stream') {
      cache.set(decoded, { buffer, contentType, cachedAt: Date.now() })
    }

    res.setHeader('Content-Type',            contentType)
    res.setHeader('Cache-Control',           'public, max-age=86400')
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('X-Proxy-Cache',           'MISS')
    return res.send(buffer)

  } catch (err) {
    const status = err.response?.status
    console.error(`[proxy-image] ${status || err.code} — ${fetchUrl}`)
    return res.status(502).json({
      error: `Could not fetch image (${status || err.message})`,
    })
  }
})

module.exports = router
