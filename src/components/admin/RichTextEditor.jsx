/**
 * RichTextEditor — WYSIWYG built on react-quill.
 *
 * Font-family and font-size are plain native <select> elements rendered in a
 * separate div ABOVE the ReactQuill component. They are completely outside
 * Quill's toolbar DOM so Quill never intercepts or mangles them.
 * All other formatting controls (bold, color, lists…) use Quill's built-in
 * toolbar rendered below the custom selects row.
 *
 * Props:
 *   value       — HTML string (controlled)
 *   onChange    — called with new HTML string
 *   rows        — height hint (default 6)
 *   placeholder
 */
import { useState, useMemo, useRef, useEffect } from 'react'
import ReactQuill, { Quill } from 'react-quill'
import 'react-quill/dist/quill.snow.css'

// ── Font registration with Quill ──────────────────────────────────────────────
// The font whitelist uses hyphenated-lowercase keys internally.
const FONT_DISPLAY = [
  'Arial', 'Helvetica', 'Times New Roman', 'Georgia', 'Garamond',
  'Verdana', 'Courier New', 'Roboto', 'Open Sans', 'Montserrat',
  'Poppins', 'Lato', 'Raleway', 'Playfair Display', 'Merriweather',
  'Libre Baskerville', 'Inter', 'Nunito', 'DM Sans', 'Oswald',
]
const toKey  = (name) => name.toLowerCase().replace(/\s+/g, '-')
const toName = (key)  => FONT_DISPLAY.find((n) => toKey(n) === key) || ''

const FontBlot = Quill.import('formats/font')
FontBlot.whitelist = FONT_DISPLAY.map(toKey)
Quill.register(FontBlot, true)

// ── Size registration with Quill ──────────────────────────────────────────────
const SIZES    = [8,9,10,11,12,14,16,18,20,22,24,28,30,36,48,72]
const SIZES_PX = SIZES.map((s) => `${s}px`)
const SizeStyle = Quill.import('attributors/style/size')
SizeStyle.whitelist = SIZES_PX
Quill.register(SizeStyle, true)

// ── Formats ───────────────────────────────────────────────────────────────────
const FORMATS = [
  'font', 'size',
  'bold', 'italic', 'underline', 'strike',
  'script', 'align',
  'color', 'background',
  'list', 'bullet', 'indent',
  'link', 'image',
]

// ── Google Fonts (injected once) ──────────────────────────────────────────────
function injectFonts() {
  if (document.getElementById('rte-gf')) return
  const link = document.createElement('link')
  link.id  = 'rte-gf'
  link.rel = 'stylesheet'
  link.href = 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&family=Open+Sans:wght@400;700&family=Montserrat:wght@400;700&family=Poppins:wght@400;700&family=Lato:wght@400;700&family=Raleway:wght@400;700&family=Playfair+Display:wght@400;700&family=Merriweather:wght@400;700&family=Libre+Baskerville:wght@400;700&family=Inter:wght@400;700&family=Nunito:wght@400;700&family=DM+Sans:wght@400;700&family=Oswald:wght@400;700&display=swap'
  document.head.appendChild(link)

  const style = document.createElement('style')
  style.id = 'rte-fc'
  style.textContent = FONT_DISPLAY.map((name) =>
    `.ql-font-${toKey(name)} { font-family: '${name}', sans-serif !important; }`
  ).join('\n')
  document.head.appendChild(style)
}

// ── Quill toolbar (array config — no font/size, we handle those ourselves) ────
const QUILL_MODULES = {
  toolbar: [
    ['bold', 'italic', 'underline', 'strike'],
    [{ script: 'sub' }, { script: 'super' }],
    [{ align: [] }],
    [{ color: [] }, { background: [] }],
    [{ list: 'ordered' }, { list: 'bullet' }],
    [{ indent: '-1' }, { indent: '+1' }],
    ['link', 'image'],
    ['clean'],
  ],
  history: { delay: 500, maxStack: 100, userOnly: true },
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function RichTextEditor({ value, onChange, rows = 6, placeholder }) {
  // currentFont holds the display name (e.g. "Arial") to match option values
  // currentSize holds the bare number string (e.g. "16") to match option values
  const [currentFont, setCurrentFont] = useState('')
  const [currentSize, setCurrentSize] = useState('')
  const quillRef = useRef(null)

  useEffect(() => { injectFonts() }, [])

  // Keep selects in sync with cursor / selection
  useEffect(() => {
    const editor = quillRef.current?.getEditor()
    if (!editor) return

    const sync = (range) => {
      if (!range) return
      const fmt = editor.getFormat(range)
      setCurrentFont(toName(fmt.font || ''))                  // key → display name
      setCurrentSize(fmt.size ? fmt.size.replace('px', '') : '') // '16px' → '16'
    }

    const onSel  = (range) => sync(range)
    const onText = ()      => { const r = editor.getSelection(); if (r) sync(r) }

    editor.on('selection-change', onSel)
    editor.on('text-change',      onText)
    return () => {
      editor.off('selection-change', onSel)
      editor.off('text-change',      onText)
    }
  }, [])

  // Apply font: convert display name → Quill key before formatting
  const applyFontFamily = (displayName) => {
    const editor = quillRef.current?.getEditor()
    if (!editor) return
    editor.focus()
    editor.format('font', displayName ? toKey(displayName) : false)
    setCurrentFont(displayName)
  }

  // Apply size: convert bare number → px string before formatting
  const applyFontSize = (num) => {
    const editor = quillRef.current?.getEditor()
    if (!editor) return
    editor.focus()
    editor.format('size', num ? `${num}px` : false)
    setCurrentSize(num)
  }

  const minHeight = `${rows * 24 + 42}px`

  return (
    <div className="rte-wrapper">
      <style>{`
        /* Knit the custom selects bar + Quill toolbar + editor into one block */
        .rte-wrapper .rte-selects-bar {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 5px 8px;
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-bottom: none;
          border-radius: 8px 8px 0 0;
        }
        .rte-wrapper .ql-toolbar.ql-snow {
          border-radius: 0;
          border-top: none;
          border-color: #e5e7eb !important;
          background: #f9fafb;
        }
        .rte-wrapper .ql-container.ql-snow {
          border-color: #e5e7eb !important;
          border-radius: 0 0 8px 8px;
          min-height: ${minHeight};
          font-size: 14px;
        }
        .rte-wrapper .ql-editor { min-height: ${minHeight}; }
        .rte-wrapper .ql-editor:focus { outline: none; }
      `}</style>

      {/* ── Custom selects row — outside Quill's DOM entirely ── */}
      <div className="rte-selects-bar">

        {/* Font family */}
        <select
          value={currentFont}
          onChange={(e) => applyFontFamily(e.target.value)}
          style={{ width: '120px', padding: '2px', border: '1px solid #ccc', borderRadius: '4px' }}
        >
          <option value="">Font</option>
          <option value="Arial">Arial</option>
          <option value="Helvetica">Helvetica</option>
          <option value="Times New Roman">Times New Roman</option>
          <option value="Georgia">Georgia</option>
          <option value="Garamond">Garamond</option>
          <option value="Verdana">Verdana</option>
          <option value="Courier New">Courier New</option>
          <option value="Roboto">Roboto</option>
          <option value="Open Sans">Open Sans</option>
          <option value="Montserrat">Montserrat</option>
          <option value="Poppins">Poppins</option>
          <option value="Lato">Lato</option>
          <option value="Raleway">Raleway</option>
          <option value="Playfair Display">Playfair Display</option>
          <option value="Merriweather">Merriweather</option>
          <option value="Libre Baskerville">Libre Baskerville</option>
          <option value="Inter">Inter</option>
          <option value="Nunito">Nunito</option>
          <option value="DM Sans">DM Sans</option>
          <option value="Oswald">Oswald</option>
        </select>

        {/* Font size */}
        <select
          value={currentSize}
          onChange={(e) => applyFontSize(e.target.value)}
          style={{ width: '60px', padding: '2px', border: '1px solid #ccc', borderRadius: '4px' }}
        >
          <option value="">Size</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
          <option value="11">11</option>
          <option value="12">12</option>
          <option value="14">14</option>
          <option value="16">16</option>
          <option value="18">18</option>
          <option value="20">20</option>
          <option value="22">22</option>
          <option value="24">24</option>
          <option value="28">28</option>
          <option value="30">30</option>
          <option value="36">36</option>
          <option value="48">48</option>
          <option value="72">72</option>
        </select>

      </div>

      {/* ── ReactQuill — its toolbar handles bold/italic/color/etc. ── */}
      <ReactQuill
        ref={quillRef}
        theme="snow"
        value={value || ''}
        onChange={onChange}
        modules={QUILL_MODULES}
        formats={FORMATS}
        placeholder={placeholder || 'Type or paste content here…'}
      />
    </div>
  )
}
