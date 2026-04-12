/**
 * RichTextEditor — contenteditable WYSIWYG, zero external dependencies.
 *
 * Props:
 *   value       string   HTML content (controlled)
 *   onChange    fn       receives new HTML string
 *   placeholder string
 *   minHeight   number   px (default 120)
 *   rows        number   rows * 24 + 42 → minHeight in px
 *   simple      bool     if true, hide lists/headings/image/blockquote
 *                        Font Family and Font Size are ALWAYS shown.
 */
import React, { useRef, useEffect, useCallback, useState } from 'react'

// ── Constants ─────────────────────────────────────────────────────────────────

const FONTS = [
  'Arial','Calibri','Georgia','Helvetica','Inter','Lato',
  'Merriweather','Montserrat','Open Sans','Oswald',
  'Palatino','Poppins','Raleway','Roboto','Times New Roman',
  'Trebuchet MS','Verdana',
]

// Google Fonts that need to be loaded (system fonts are excluded)
const GOOGLE_FONTS = ['Inter','Lato','Merriweather','Montserrat','Open Sans','Oswald','Poppins','Raleway','Roboto']

function injectEditorFonts() {
  if (document.getElementById('cms-rte-gf')) return
  const families = GOOGLE_FONTS.map((f) => encodeURIComponent(f) + ':wght@400;700').join('&family=')
  const link = document.createElement('link')
  link.id  = 'cms-rte-gf'
  link.rel = 'stylesheet'
  link.href = `https://fonts.googleapis.com/css2?family=${families}&display=swap`
  document.head.appendChild(link)
}

const SIZES = [9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30]

const PRESET_COLORS = [
  '#000000','#ffffff','#1a2e5a','#c9a84c',
  '#68691b','#e63946','#2a9d8f','#e9c46a',
  '#f4a261','#264653','#6d6875','#b5838d',
  '#4a4e69','#22223b','#9a8c98','#c9ada7',
]

// ── Sub-components (all defined outside to avoid remount on every render) ─────

function Sep() {
  return (
    <div style={{
      width: 1, height: 18, background: '#d1d5db',
      margin: '0 2px', flexShrink: 0, alignSelf: 'center',
    }} />
  )
}

function Btn({ title, onClick, children, mono }) {
  return (
    <button
      type="button"
      title={title}
      onMouseDown={(e) => { e.preventDefault(); e.stopPropagation(); onClick() }}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        minWidth: 26, height: 26, padding: '0 4px',
        border: '1px solid transparent', borderRadius: 4,
        cursor: 'pointer', background: 'transparent',
        color: '#374151', fontSize: mono ? 11 : 12,
        fontWeight: 600, flexShrink: 0,
        fontFamily: mono ? 'monospace' : 'inherit',
        lineHeight: 1,
      }}
      onMouseEnter={(e) => { e.currentTarget.style.background = '#e5e7eb'; e.currentTarget.style.borderColor = '#d1d5db' }}
      onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'transparent' }}
    >
      {children}
    </button>
  )
}

/**
 * DropSelect — a custom dropdown that uses onMouseDown + e.preventDefault()
 * on every interactive element so the contentEditable editor NEVER loses
 * focus or selection when the user picks a font or size.
 */
function DropSelect({ label, options, onSelect, width = 80 }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)

  // Close when clicking outside
  useEffect(() => {
    if (!open) return
    const close = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])

  return (
    <div ref={wrapRef} style={{ position: 'relative', display: 'inline-flex', flexShrink: 0 }}>
      {/* Trigger button — preventDefault keeps editor focused */}
      <button
        type="button"
        title={label}
        onMouseDown={(e) => { e.preventDefault(); setOpen((v) => !v) }}
        style={{
          height: 26, padding: '0 6px',
          border: '1px solid #d1d5db', borderRadius: 4,
          background: 'white', cursor: 'pointer',
          display: 'inline-flex', alignItems: 'center', gap: 3,
          fontSize: 11, color: '#374151', flexShrink: 0,
          width, whiteSpace: 'nowrap',
        }}
      >
        <span style={{ flex: 1, textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {label}
        </span>
        <span style={{ fontSize: 7, opacity: 0.5, flexShrink: 0 }}>▼</span>
      </button>

      {/* Dropdown panel */}
      {open && (
        <div
          style={{
            position: 'absolute', top: 'calc(100% + 2px)', left: 0, zIndex: 400,
            background: 'white', border: '1px solid #e5e7eb', borderRadius: 6,
            boxShadow: '0 6px 18px rgba(0,0,0,0.13)',
            maxHeight: 220, overflowY: 'auto', minWidth: '100%',
            // Prevent any mousedown inside from reaching the document listener
          }}
          onMouseDown={(e) => e.preventDefault()}
        >
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault()
                onSelect(opt.value)
                setOpen(false)
              }}
              style={{
                display: 'block', width: '100%', textAlign: 'left',
                padding: '5px 10px', fontSize: 12,
                fontFamily: opt.fontFamily || 'inherit',
                background: 'none', border: 'none',
                cursor: 'pointer', whiteSpace: 'nowrap', color: '#1f2937',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#f3f4f6' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'none' }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function ColorButton({ title, editorRef, cmd, onEmit, children }) {
  const [open, setOpen] = useState(false)
  const [hex, setHex] = useState('')
  const wrapRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const close = (e) => { if (!wrapRef.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])

  const apply = (color) => {
    editorRef.current?.focus()
    document.execCommand(cmd, false, color)
    onEmit()
    setOpen(false)
    setHex('')
  }

  return (
    <div ref={wrapRef} style={{ position: 'relative', display: 'inline-flex', flexShrink: 0 }}>
      <Btn title={title} onClick={() => setOpen((v) => !v)}>{children}</Btn>
      {open && (
        <div
          style={{
            position: 'absolute', top: 'calc(100% + 4px)', left: 0, zIndex: 400,
            background: 'white', border: '1px solid #e5e7eb', borderRadius: 8,
            boxShadow: '0 4px 16px rgba(0,0,0,0.15)', padding: 8, minWidth: 144,
          }}
          onMouseDown={(e) => e.preventDefault()}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 3, marginBottom: 6 }}>
            {PRESET_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                title={c}
                onMouseDown={(e) => { e.preventDefault(); apply(c) }}
                style={{
                  width: 24, height: 24, borderRadius: 4, cursor: 'pointer',
                  background: c,
                  border: c === '#ffffff' ? '1px solid #d1d5db' : '1px solid rgba(0,0,0,0.08)',
                  outline: 'none',
                }}
              />
            ))}
          </div>
          <div style={{ display: 'flex', gap: 4 }}>
            <input
              type="text"
              value={hex}
              onChange={(e) => setHex(e.target.value)}
              placeholder="#000000"
              maxLength={7}
              style={{
                flex: 1, padding: '3px 6px', fontSize: 11,
                border: '1px solid #d1d5db', borderRadius: 4,
                fontFamily: 'monospace', outline: 'none',
              }}
              onKeyDown={(e) => { if (e.key === 'Enter' && /^#[0-9a-fA-F]{6}$/.test(hex)) apply(hex) }}
            />
            <button
              type="button"
              onMouseDown={(e) => { e.preventDefault(); if (/^#[0-9a-fA-F]{6}$/.test(hex)) apply(hex) }}
              style={{
                padding: '3px 8px', fontSize: 11, borderRadius: 4,
                background: '#1A3C2E', color: 'white', border: 'none',
                cursor: 'pointer', flexShrink: 0,
              }}
            >✓</button>
          </div>
        </div>
      )}
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────────────

export default function RichTextEditor({
  value = '',
  onChange,
  placeholder = 'Type content here…',
  minHeight,
  rows = 5,
  simple = false,
}) {
  const editorRef = useRef(null)
  const computedMin = minHeight || (rows * 24 + 42)

  // Load Google Fonts for the editor once
  useEffect(() => { injectEditorFonts() }, [])

  // Sync external value → DOM without clobbering the cursor while typing
  useEffect(() => {
    const el = editorRef.current
    if (el && el.innerHTML !== (value || '')) {
      el.innerHTML = value || ''
    }
  }, [value])

  const emit = useCallback(() => {
    onChange?.(editorRef.current?.innerHTML || '')
  }, [onChange])

  // ── Format helpers ────────────────────────────────────────────────────────
  // Because ALL toolbar elements use onMouseDown + e.preventDefault(), the
  // editor keeps focus and the live browser selection is always intact.
  // No save/restore dance needed.

  const fmt = (cmd, val) => {
    editorRef.current?.focus()
    document.execCommand(cmd, false, val ?? null)
    emit()
  }

  // Font size via span replacement (execCommand 'fontSize 7' trick)
  const applySize = (px) => {
    if (!px) return
    editorRef.current?.focus()
    document.execCommand('fontSize', false, '7')
    editorRef.current.querySelectorAll('font[size="7"]').forEach((font) => {
      const span = document.createElement('span')
      span.style.fontSize = px + 'px'
      span.innerHTML = font.innerHTML
      font.parentNode.replaceChild(span, font)
    })
    emit()
  }

  const applyFont = (f) => {
    if (!f) return
    editorRef.current?.focus()
    document.execCommand('fontName', false, f)
    emit()
  }

  const insertLink = () => {
    const selected = window.getSelection()?.toString()
    const url = window.prompt('Enter link URL:', 'https://')
    if (!url) return
    editorRef.current?.focus()
    document.execCommand('insertHTML', false,
      `<a href="${url}" target="_blank" rel="noopener noreferrer">${selected || url}</a>`)
    emit()
  }

  const insertImage = () => {
    const url = window.prompt('Enter image URL:', 'https://')
    if (!url) return
    editorRef.current?.focus()
    document.execCommand('insertHTML', false,
      `<img src="${url}" style="max-width:100%;height:auto;border-radius:4px;" alt="" />`)
    emit()
  }

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div>
      {/* Toolbar — onMouseDown + preventDefault on the wrapper catches any
          gap clicks between buttons and also prevents focus loss */}
      <div
        style={{
          display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1,
          padding: '4px 6px',
          background: '#f9fafb',
          border: '1px solid #e5e7eb', borderBottom: 'none',
          borderRadius: '8px 8px 0 0',
          minHeight: 36,
        }}
        onMouseDown={(e) => e.preventDefault()}
      >

        {/* Font family — custom dropdown, never steals focus */}
        <DropSelect
          label="Font"
          width={100}
          options={FONTS.map((f) => ({ value: f, label: f, fontFamily: f }))}
          onSelect={applyFont}
        />

        {/* Font size — custom dropdown, never steals focus */}
        <DropSelect
          label="Size"
          width={52}
          options={SIZES.map((s) => ({ value: s, label: String(s) }))}
          onSelect={(s) => applySize(s)}
        />

        <Sep />

        {/* Bold / Italic / Underline / Strikethrough */}
        <Btn title="Bold (Ctrl+B)"      onClick={() => fmt('bold')}><b>B</b></Btn>
        <Btn title="Italic (Ctrl+I)"    onClick={() => fmt('italic')}><i style={{ fontStyle: 'italic' }}>I</i></Btn>
        <Btn title="Underline (Ctrl+U)" onClick={() => fmt('underline')}><u>U</u></Btn>
        <Btn title="Strikethrough"      onClick={() => fmt('strikeThrough')}><s>S</s></Btn>
        <Sep />

        {/* Text color / Highlight */}
        <ColorButton title="Text Color"     editorRef={editorRef} cmd="foreColor"  onEmit={emit}>
          <span style={{ borderBottom: '3px solid #e63946', lineHeight: 1.1, paddingBottom: 1 }}>A</span>
        </ColorButton>
        <ColorButton title="Highlight Color" editorRef={editorRef} cmd="hiliteColor" onEmit={emit}>
          <span style={{ background: '#fde68a', padding: '0 2px', borderRadius: 2 }}>A</span>
        </ColorButton>
        <Sep />

        {/* Alignment */}
        <Btn title="Align Left"   onClick={() => fmt('justifyLeft')}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><rect x="0" y="2" width="14" height="2"/><rect x="0" y="6" width="10" height="2"/><rect x="0" y="10" width="14" height="2"/></svg>
        </Btn>
        <Btn title="Align Center" onClick={() => fmt('justifyCenter')}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><rect x="0" y="2" width="14" height="2"/><rect x="2" y="6" width="10" height="2"/><rect x="0" y="10" width="14" height="2"/></svg>
        </Btn>
        <Btn title="Align Right"  onClick={() => fmt('justifyRight')}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><rect x="0" y="2" width="14" height="2"/><rect x="4" y="6" width="10" height="2"/><rect x="0" y="10" width="14" height="2"/></svg>
        </Btn>

        {/* Full-mode extras */}
        {!simple && (
          <>
            <Sep />
            <Btn title="Bullet List"   onClick={() => fmt('insertUnorderedList')} mono>• ≡</Btn>
            <Btn title="Numbered List" onClick={() => fmt('insertOrderedList')}   mono>1 ≡</Btn>
            <Sep />
            <Btn title="Indent"  onClick={() => fmt('indent')}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><rect x="0" y="2" width="14" height="2"/><rect x="4" y="6" width="10" height="2"/><rect x="4" y="10" width="10" height="2"/><polygon points="0,5 3,7 0,9"/></svg>
            </Btn>
            <Btn title="Outdent" onClick={() => fmt('outdent')}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><rect x="0" y="2" width="14" height="2"/><rect x="4" y="6" width="10" height="2"/><rect x="4" y="10" width="10" height="2"/><polygon points="4,5 1,7 4,9"/></svg>
            </Btn>
            <Sep />
            <Btn title="Insert Link"  onClick={insertLink}>🔗</Btn>
            <Btn title="Insert Image" onClick={insertImage}>🖼</Btn>
            <Sep />
            <Btn title="Heading 1"  onClick={() => fmt('formatBlock', 'h1')}         mono>H1</Btn>
            <Btn title="Heading 2"  onClick={() => fmt('formatBlock', 'h2')}         mono>H2</Btn>
            <Btn title="Heading 3"  onClick={() => fmt('formatBlock', 'h3')}         mono>H3</Btn>
            <Btn title="Blockquote" onClick={() => fmt('formatBlock', 'blockquote')}>❝</Btn>
            <Sep />
          </>
        )}

        <Sep />
        <Btn title="Clear Formatting" onClick={() => fmt('removeFormat')} mono>Tx</Btn>
      </div>

      {/* Editor area */}
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={emit}
        onBlur={emit}
        data-placeholder={placeholder}
        style={{
          minHeight: computedMin,
          padding: '10px 12px',
          border: '1px solid #e5e7eb',
          borderRadius: '0 0 8px 8px',
          fontSize: 14,
          lineHeight: 1.6,
          outline: 'none',
          background: 'white',
          overflowY: 'auto',
          wordBreak: 'break-word',
          color: '#111827',
        }}
      />

      <style>{`
        [contenteditable][data-placeholder]:empty::before {
          content: attr(data-placeholder);
          color: #9ca3af;
          pointer-events: none;
        }
        [contenteditable] h1 { font-size: 1.6em; font-weight: 700; margin: 0.4em 0; }
        [contenteditable] h2 { font-size: 1.3em; font-weight: 700; margin: 0.4em 0; }
        [contenteditable] h3 { font-size: 1.1em; font-weight: 700; margin: 0.4em 0; }
        [contenteditable] blockquote {
          border-left: 4px solid #d1d5db; padding-left: 12px;
          margin: 0.5em 0; color: #6b7280; font-style: italic;
        }
        [contenteditable] ul { padding-left: 1.5em; list-style-type: disc; margin: 0.3em 0; }
        [contenteditable] ol { padding-left: 1.5em; list-style-type: decimal; margin: 0.3em 0; }
        [contenteditable] a  { color: #1A3C2E; text-decoration: underline; }
      `}</style>
    </div>
  )
}
