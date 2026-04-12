/**
 * CMSContent — reusable CMS editor used by both:
 *   - /admin/cms   (CMSPanel.jsx wraps this with its own sidebar + auth)
 *   - /superadmin  (SuperAdmin.jsx embeds this as the "cms" section)
 *
 * This component is self-contained: it reads from SiteContentContext and
 * writes back via the backend /api/cms/* routes using the token stored in
 * localStorage under 'gff_cms_token'.
 */
import React, { useState, useEffect, useCallback } from 'react'
import {
  Settings, Globe, Home, Info, Users, Layers, BarChart2,
  Heart, Phone, Anchor, FileText, Palette, Languages,
  Save, RefreshCw, Eye, Database, CheckCircle, AlertCircle,
  Plus, Trash2, X, Mail, UserPlus, BookOpen, Briefcase,
  GripVertical, HelpCircle, Camera, ExternalLink, MessageSquare,
  Award,
} from 'lucide-react'
import { logActivity } from '../../lib/activityLog'
import { useAdmin } from '../../contexts/AdminContext'
import { NAV_TRANSLATIONS, HERO_TRANSLATIONS, ABOUT_TRANSLATIONS, PROGRAMS_TRANSLATIONS, IMPACT_TRANSLATIONS, TEAM_TRANSLATIONS, CONTACT_TRANSLATIONS, FOOTER_TRANSLATIONS, VOLUNTEER_TRANSLATIONS, DONATE_TRANSLATIONS } from '../../i18n/translations'
import { useSiteContent } from '../../contexts/SiteContentContext'
import CMSImageUpload from './CMSImageUpload'
import GalleryPhotoUpload from './GalleryPhotoUpload'
import RichTextEditor from '../cms/RichTextEditor'

// ── Font / size options ───────────────────────────────────────────────────────
const FONT_OPTIONS = [
  'Inter', 'Poppins', 'Raleway', 'Playfair Display',
  'Montserrat', 'Open Sans', 'Libre Baskerville', 'Cinzel Decorative',
  'EB Garamond', 'DM Mono',
]
const FONT_SIZE_OPTIONS = ['small', 'medium', 'large']

// ── Per-tab meta: title shown in sticky bar + sections to save + preview URL ──
const TAB_META = {
  site:          { title: 'Site Settings',    sections: ['global'],               previewPath: '/' },
  navbar:        { title: 'Navbar',           sections: ['navbar'],               previewPath: '/' },
  home:          { title: 'Home Page — Hero', sections: ['hero'],                 previewPath: '/' },
  about:         { title: 'About Page',       sections: ['about'],                previewPath: '/our-organisation' },
  team:          { title: 'Team',             sections: ['team'],                 previewPath: '/team' },
  programs:      { title: 'Programs',         sections: ['programs'],  previewPath: '/our-organisation' },
  projects:     { title: 'Projects Page',   sections: ['projects'],     previewPath: '/projects' },
  organisation: { title: 'Our Organisation', sections: ['organisation'], previewPath: '/our-organisation' },
  scholarship:  { title: 'Scholarship Page', sections: ['scholarship'],  previewPath: '/scholarships' },
  impact:        { title: 'Impact',           sections: ['impact'],               previewPath: '/impact-stories' },
  involved:      { title: 'Get Involved',     sections: ['volunteer','donate'],   previewPath: '/volunteer' },
  contact:       { title: 'Contact',          sections: ['contact'],              previewPath: '/contact' },
  footer:        { title: 'Footer',           sections: ['footer'],               previewPath: '/' },
  legal:         { title: 'Legal Pages',      sections: ['legal'],                previewPath: null },
  newsletter:    { title: 'Newsletter',       sections: ['newsletter'],           previewPath: '/newsletter' },
  joinus:        { title: 'Join Us',          sections: ['joinus'],               previewPath: '/join' },
  library:       { title: 'Library',          sections: ['library'],              previewPath: '/library' },
  opportunities: { title: 'Opportunities',    sections: ['opportunities'],        previewPath: '/opportunities' },
  faq:           { title: 'FAQ Page',         sections: ['faq'],                  previewPath: '/faq' },
  gallery:       { title: 'Gallery Page',     sections: ['gallery'],              previewPath: '/gallery' },
  suggest:       { title: 'Suggest To Us',   sections: ['suggest'],              previewPath: '/suggest' },
  partners:      { title: 'Partners Page',    sections: ['partners'],             previewPath: '/partners' },
  typography:    { title: 'Colors & Fonts',   sections: ['global'],               previewPath: null },
  translations:  { title: 'Translations',     sections: [],                       previewPath: null },
}

// ── Sub-section tabs ──────────────────────────────────────────────────────────
export const CMS_TABS = [
  { key: 'site',         icon: Settings,   label: 'Site Settings' },
  { key: 'navbar',       icon: Globe,      label: 'Navbar' },
  { key: 'home',         icon: Home,       label: 'Home Page' },
  { key: 'about',        icon: Info,       label: 'About' },
  { key: 'team',         icon: Users,      label: 'Team' },
{ key: 'programs', icon: Layers, label: 'Programs' },
  { key: 'projects', icon: Layers, label: 'Projects Page' },
  { key: 'organisation', icon: Users, label: 'Our Organisation' },
  { key: 'scholarship', icon: Award, label: 'Scholarship' },
  { key: 'impact',       icon: BarChart2,  label: 'Impact' },
  { key: 'involved',     icon: Heart,      label: 'Get Involved' },
  { key: 'contact',      icon: Phone,      label: 'Contact' },
  { key: 'footer',       icon: Anchor,     label: 'Footer' },
  { key: 'legal',        icon: FileText,   label: 'Legal' },
  { key: 'newsletter',   icon: Mail,       label: 'Newsletter' },
  { key: 'joinus',       icon: UserPlus,   label: 'Join Us' },
  { key: 'library',      icon: BookOpen,   label: 'Library' },
  { key: 'opportunities',icon: Briefcase,  label: 'Opportunities' },
  { key: 'partners',    icon: Heart,      label: 'Partners Page' },
  { key: 'faq',         icon: HelpCircle,    label: 'FAQ' },
  { key: 'gallery',     icon: Camera,        label: 'Gallery' },
  { key: 'suggest',     icon: MessageSquare, label: 'Suggest To Us' },
  { key: 'typography',  icon: Palette,       label: 'Colors & Fonts' },
  { key: 'translations', icon: Languages,  label: 'Translations' },
]

// ── CMS navigation groups (mirrors the public site structure) ─────────────────
const SITE_WIDE_TABS = [
  { key: 'site',         label: 'Site Settings', icon: '⚙️' },
  { key: 'navbar',       label: 'Navbar',        icon: '🔗' },
  { key: 'footer',       label: 'Footer',        icon: '📋' },
  { key: 'typography',   label: 'Colors & Fonts',icon: '🎨' },
  { key: 'translations', label: 'Translations',  icon: '🌐' },
  { key: 'legal',        label: 'Legal',         icon: '📄' },
]

const CMS_GROUPS = [
  {
    label: 'About Us',
    icon: '👥',
    items: [
      { key: 'organisation', label: 'Our Organisation' },
      { key: 'team',         label: 'Our Team' },
      { key: 'impact',       label: 'Story of Impacts' },
      { key: 'faq',          label: 'FAQs' },
    ],
  },
  {
    label: 'Programs',
    icon: '📚',
    items: [
      { key: 'projects',     label: 'Projects' },
      { key: 'newsletter',   label: 'Newsletter' },
      { key: 'gallery',      label: 'Gallery' },
      { key: 'library',      label: 'Free Library' },
    ],
  },
  {
    label: 'Get Involved',
    icon: '🤝',
    items: [
      { key: 'involved',      label: 'Volunteer & Donate' },
      { key: 'joinus',        label: 'Join Us' },
      { key: 'opportunities', label: 'Opportunities' },
      { key: 'partners',      label: 'Partners Page' },
    ],
  },
  {
    label: 'More',
    icon: '💬',
    items: [
      { key: 'contact', label: 'Contact Us' },
      { key: 'suggest', label: 'Suggest To Us' },
    ],
  },
]

// ── Dropdown group component ───────────────────────────────────────────────────
function DropdownGroup({ group, activeTab, onSelect, isOpen, onToggle }) {
  const isActive = group.items.some((i) => i.key === activeTab)

  return (
    <div
      className="cms-dropdown-group"
      style={{ position: 'relative' }}
    >
      <button
        onClick={(e) => { e.stopPropagation(); onToggle() }}
        aria-haspopup="true"
        aria-expanded={isOpen}
        onKeyDown={(e) => {
          if (e.key === 'Escape') onToggle()
        }}
        style={{
          background: isActive ? '#1A3C2E' : 'transparent',
          color: isActive ? 'white' : '#374151',
          border: '1px solid',
          borderColor: isActive ? '#1A3C2E' : '#d1d5db',
          borderRadius: 6,
          padding: '4px 10px',
          cursor: 'pointer',
          fontSize: 12,
          fontWeight: isActive ? 600 : 500,
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          whiteSpace: 'nowrap',
          transition: 'all 0.15s',
        }}
      >
        {group.icon} {group.label}
        <span style={{ fontSize: 9, opacity: 0.7, marginLeft: 2 }}>▼</span>
      </button>

      {isOpen && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 4px)',
            left: 0,
            background: 'white',
            border: '1px solid #e2e8f0',
            borderRadius: 8,
            boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
            minWidth: 200,
            zIndex: 1000,
            padding: '4px 0',
          }}
        >
          {group.items.map((item) => (
            <button
              key={item.key}
              onClick={() => { onSelect(item.key) }}
              style={{
                display: 'block',
                width: '100%',
                textAlign: 'left',
                padding: '9px 16px',
                cursor: 'pointer',
                fontSize: 13,
                color: activeTab === item.key ? 'white' : '#1a2e5a',
                background: activeTab === item.key ? '#1A3C2E' : 'transparent',
                fontWeight: activeTab === item.key ? 600 : 400,
                border: 'none',
                whiteSpace: 'nowrap',
                transition: 'background 0.1s',
              }}
              onMouseEnter={(e) => {
                if (activeTab !== item.key) e.currentTarget.style.background = '#f0f4f0'
              }}
              onMouseLeave={(e) => {
                if (activeTab !== item.key) e.currentTarget.style.background = 'transparent'
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Toast ─────────────────────────────────────────────────────────────────────
function Toast({ message, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500)
    return () => clearTimeout(t)
  }, [onClose])
  return (
    <div className={`fixed bottom-6 right-6 z-[9999] flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl text-white text-sm font-medium ${type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}>
      {type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
      {message}
      <button onClick={onClose} className="ml-2 opacity-70 hover:opacity-100"><X size={13} /></button>
    </div>
  )
}

// ── Primitive form inputs ─────────────────────────────────────────────────────
const inputCls = 'w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A3C2E] bg-white'

function Field({ label, hint, children }) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-semibold text-gray-700 mb-1">{label}</label>
      {hint && <p className="text-xs text-gray-400 mb-1.5">{hint}</p>}
      {children}
    </div>
  )
}
function TInput({ value, onChange, placeholder, type = 'text' }) {
  return <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={inputCls} />
}
function TArea({ value, onChange, rows = 4, placeholder }) {
  return <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={rows} placeholder={placeholder} className={`${inputCls} resize-y`} />
}
const BRAND_SWATCHES = [
  '#1A3C2E','#2A5A43','#C9974A','#cc60c8','#a040a0',
  '#e8a0e4','#F0EBE1','#D9CEBC','#0A1628','#ffffff',
]

function ColorPicker({ value, onChange }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <input type="color" value={value || '#000000'} onChange={(e) => onChange(e.target.value)} className="h-9 w-14 border border-gray-200 rounded cursor-pointer flex-shrink-0" />
        <input type="text" value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder="#000000" className={`${inputCls} font-mono`} />
      </div>
      {/* Preset brand swatches */}
      <div className="flex gap-1.5 flex-wrap">
        {BRAND_SWATCHES.map((sw) => (
          <button
            key={sw}
            type="button"
            title={sw}
            onClick={() => onChange(sw)}
            className={`w-6 h-6 rounded-full border-2 transition-transform hover:scale-110 ${value === sw ? 'border-[#1A3C2E] scale-110' : 'border-gray-200'}`}
            style={{ backgroundColor: sw }}
          />
        ))}
      </div>
    </div>
  )
}
function Select({ value, onChange, options }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} className={inputCls}>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  )
}

// ── Hero image gallery (up to 6 images, drag-to-reorder) ─────────────────────
function HeroGalleryEditor({ value, onChange }) {
  const images = (() => { try { return JSON.parse(value || '[]') } catch { return [] } })()
  const MAX = 6
  const dragIdx = React.useRef(null)

  const update = (next) => onChange(JSON.stringify(next))
  const remove = (i) => update(images.filter((_, idx) => idx !== i))
  const addUrl = (url) => { if (url && images.length < MAX) update([...images, url]) }

  const onDragStart = (i) => { dragIdx.current = i }
  const onDrop = (i) => {
    if (dragIdx.current === null || dragIdx.current === i) return
    const next = [...images]
    const [moved] = next.splice(dragIdx.current, 1)
    next.splice(i, 0, moved)
    update(next)
    dragIdx.current = null
  }

  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-3">
        {images.map((url, i) => (
          <div
            key={i}
            draggable
            onDragStart={() => onDragStart(i)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => onDrop(i)}
            className="relative group rounded-xl overflow-hidden border border-gray-200 cursor-grab active:cursor-grabbing bg-gray-50"
            style={{ aspectRatio: '16/9' }}
          >
            <img src={url} alt={`Slide ${i + 1}`} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-2">
              <span className="text-white text-xs font-bold bg-black/40 rounded px-1.5 py-0.5">{i + 1}</span>
              <button
                type="button"
                onClick={() => remove(i)}
                className="bg-red-500 hover:bg-red-600 text-white rounded-full p-1 transition"
                title="Remove"
              >
                <Trash2 size={12} />
              </button>
            </div>
            <div className="absolute top-1 left-1 bg-black/40 text-white text-[10px] rounded px-1 pointer-events-none select-none">
              ⠿ drag
            </div>
          </div>
        ))}
        {images.length < MAX && (
          <div style={{ aspectRatio: '16/9' }} className="min-h-[80px]">
            <CMSImageUpload
              value=""
              onChange={addUrl}
              hint={`${images.length} / ${MAX} images`}
            />
          </div>
        )}
      </div>
      <p className="text-xs text-gray-400 mt-1">
        Drag to reorder · First image shown on load · {images.length === 0 ? 'No images — fallback image used.' : images.length === 1 ? 'One image — shown as static (no carousel).' : `${images.length} images — carousel active.`}
      </p>
    </div>
  )
}

// ── Projects editor ───────────────────────────────────────────────────────────
function ProjectForm({ form, setField, setFeature, addFeature, removeFeature, onSave, onCancel, isNew }) {
  return (
    <div className="border border-[#1A3C2E]/20 rounded-xl p-5 bg-white shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-bold text-gray-900">{isNew ? 'New Project' : 'Edit Project'}</h3>
        <button type="button" onClick={onCancel} className="text-gray-400 hover:text-gray-700 transition"><X size={18} /></button>
      </div>
      <div className="grid md:grid-cols-2 gap-x-4">
        <Field label="Project Title"><TInput value={form.title || ''} onChange={(v) => setField('title', v)} placeholder="e.g. Digital Literacy Programme" /></Field>
        <Field label="Subtitle"><TInput value={form.subtitle || ''} onChange={(v) => setField('subtitle', v)} placeholder="e.g. Bridging the digital gap" /></Field>
        <Field label="Status">
          <select
            value={form.status || 'Coming Soon'}
            onChange={(e) => setField('status', e.target.value)}
            className={inputCls}
          >
            <option>Live</option>
            <option>Coming Soon</option>
            <option>Completed</option>
          </select>
        </Field>
        <Field label="Est. Launch Year"><TInput value={form.est_launch || ''} onChange={(v) => setField('est_launch', v)} placeholder="e.g. 2025" /></Field>
        <Field label="Seats / Capacity"><TInput value={form.seats || ''} onChange={(v) => setField('seats', v)} placeholder="e.g. 50 students" /></Field>
        <Field label="Duration"><TInput value={form.duration || ''} onChange={(v) => setField('duration', v)} placeholder="e.g. 6 months" /></Field>
        <Field label="Cost"><TInput value={form.cost || ''} onChange={(v) => setField('cost', v)} placeholder="e.g. Free / 5,000 RWF" /></Field>
        <Field label="Project Link (URL)" hint="Optional — shown as a 'Learn More' button on the card."><TInput value={form.link || ''} onChange={(v) => setField('link', v)} placeholder="https://..." /></Field>
        <Field label="Card Background Color" hint="Leave empty for default white background.">
          <ColorPicker value={form.card_bg_color || ''} onChange={(v) => setField('card_bg_color', v)} />
        </Field>
      </div>
      <Field label="Project Image" hint="Optional hero image shown at the top of the project card.">
        <CMSImageUpload value={form.image || ''} onChange={(v) => setField('image', v)} />
      </Field>
      <Field label="Description">
        <RichTextEditor value={form.description || ''} onChange={(v) => setField('description', v)} rows={4} />
      </Field>
      <hr className="my-4 border-gray-200" />
      <p className="text-sm font-bold text-gray-700 mb-3">Feature Cards <span className="text-xs font-normal text-gray-400">(up to 4)</span></p>
      <div className="space-y-3 mb-3">
        {(form.features || []).map((f, fi) => (
          <div key={fi} className="grid grid-cols-[56px_1fr_1fr_auto] gap-2 items-end p-3 bg-gray-50 border border-gray-200 rounded-lg">
            <Field label="Icon">
              <TInput value={f.icon || ''} onChange={(v) => setFeature(fi, 'icon', v)} placeholder="🎓" />
            </Field>
            <Field label="Title">
              <TInput value={f.title || ''} onChange={(v) => setFeature(fi, 'title', v)} placeholder="Feature name" />
            </Field>
            <Field label="Description">
              <TInput value={f.description || ''} onChange={(v) => setFeature(fi, 'description', v)} placeholder="Short description" />
            </Field>
            <button type="button" onClick={() => removeFeature(fi)} className="mb-4 text-red-400 hover:text-red-600 transition flex-shrink-0">
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
      {(form.features || []).length < 4 && (
        <button type="button" onClick={addFeature}
          className="flex items-center gap-1.5 px-3 py-1.5 border border-dashed border-gray-300 rounded-lg text-xs text-gray-500 hover:border-[#1A3C2E] hover:text-[#1A3C2E] transition mb-4">
          <Plus size={12} /> Add Feature Card
        </button>
      )}
      <div className="flex gap-3 justify-end mt-5 pt-4 border-t border-gray-100">
        <button type="button" onClick={onCancel}
          className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-100 transition">
          Cancel
        </button>
        <button type="button" onClick={onSave}
          className="px-5 py-2 bg-[#1A3C2E] text-white rounded-lg text-sm font-semibold hover:bg-[#163827] transition">
          {isNew ? 'Add Project' : 'Save Changes'}
        </button>
      </div>
    </div>
  )
}

function ProjectsEditor({ value, onChange }) {
  const projects = (() => { try { return JSON.parse(value || '[]') } catch { return [] } })()
  const [editIdx, setEditIdx] = React.useState(null)   // null=list, -1=new, n=edit
  const [form,    setFormState] = React.useState(null)
  const dragIdx = React.useRef(null)

  const persist = (next) => onChange(JSON.stringify(next, null, 2))

  const openNew = () => {
    setFormState({ title:'', subtitle:'', status:'Coming Soon', description:'', est_launch:'', seats:'', duration:'', cost:'', link:'', card_bg_color:'', image:'', features:[] })
    setEditIdx(-1)
  }
  const openEdit = (idx) => { setFormState({ ...(projects[idx]) }); setEditIdx(idx) }
  const closeForm = () => { setEditIdx(null); setFormState(null) }

  const saveForm = () => {
    if (!form) return
    if (editIdx === -1) {
      persist([...projects, form])
    } else {
      const next = [...projects]; next[editIdx] = form; persist(next)
    }
    closeForm()
  }

  const deleteProject = (idx) => {
    if (!confirm('Delete this project?')) return
    persist(projects.filter((_, i) => i !== idx))
  }

  const setField = (key, val) => setFormState((prev) => ({ ...prev, [key]: val }))
  const setFeature = (fi, key, val) => {
    const features = [...(form.features || [])]
    features[fi] = { ...(features[fi] || {}), [key]: val }
    setField('features', features)
  }
  const addFeature = () => {
    if ((form.features || []).length >= 4) return
    setField('features', [...(form.features || []), { icon:'', title:'', description:'' }])
  }
  const removeFeature = (fi) => setField('features', (form.features || []).filter((_, i) => i !== fi))

  const onDragStart = (i) => { dragIdx.current = i }
  const onDrop = (i) => {
    if (dragIdx.current === null || dragIdx.current === i) return
    const next = [...projects]
    const [moved] = next.splice(dragIdx.current, 1)
    next.splice(i, 0, moved)
    persist(next)
    dragIdx.current = null
  }

  if (editIdx !== null) {
    return (
      <ProjectForm
        form={form}
        setField={setField}
        setFeature={setFeature}
        addFeature={addFeature}
        removeFeature={removeFeature}
        onSave={saveForm}
        onCancel={closeForm}
        isNew={editIdx === -1}
      />
    )
  }

  return (
    <div>
      {projects.length === 0 && (
        <p className="text-sm text-gray-400 italic text-center py-6 border border-dashed border-gray-200 rounded-xl mb-3">
          No projects yet. Click "Add New Project" to get started.
        </p>
      )}
      {projects.map((p, i) => (
        <div
          key={i}
          draggable
          onDragStart={() => onDragStart(i)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => onDrop(i)}
          className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl mb-2 bg-white cursor-grab hover:bg-gray-50 group transition"
        >
          <GripVertical size={16} className="text-gray-300 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-gray-900 text-sm truncate">{p.title || 'Untitled Project'}</p>
            <p className="text-xs text-gray-400 mt-0.5">
              {p.status || 'Coming Soon'}
              {p.subtitle ? ` · ${p.subtitle}` : ''}
              {(p.features || []).length > 0 ? ` · ${(p.features || []).length} feature card${(p.features || []).length > 1 ? 's' : ''}` : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={() => openEdit(i)}
            className="text-xs px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition opacity-0 group-hover:opacity-100"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => deleteProject(i)}
            className="text-red-400 hover:text-red-600 transition opacity-0 group-hover:opacity-100 flex-shrink-0"
          >
            <Trash2 size={14} />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={openNew}
        className="flex items-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-xl text-sm text-gray-500 hover:border-[#1A3C2E] hover:text-[#1A3C2E] transition w-full justify-center mt-2"
      >
        <Plus size={14} /> Add New Project
      </button>
    </div>
  )
}

// ── Section card wrapper ──────────────────────────────────────────────────────
function SectionCard({ title, previewPath, lastUpdated, saving, onSave, children }) {
  const handlePreview = () => {
    window.open(`${import.meta.env.VITE_APP_URL || 'https://the-guard-family.vercel.app'}${previewPath}?preview=${Date.now()}`, '_blank')
  }
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden mb-5">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
        <div>
          <p className="text-sm font-bold text-gray-900">{title}</p>
          {lastUpdated && <p className="text-xs text-gray-400 mt-0.5">Last updated: {new Date(lastUpdated).toLocaleString()}</p>}
        </div>
        <div className="flex items-center gap-2">
          {previewPath && (
            <button onClick={handlePreview}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition">
              <Eye size={12} /> Preview
            </button>
          )}
          <button onClick={onSave} disabled={saving}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-[#1A3C2E] text-white rounded-lg text-xs font-semibold hover:bg-[#163827] disabled:opacity-60 transition">
            {saving ? <RefreshCw size={12} className="animate-spin" /> : <Save size={12} />}
            {saving ? 'Saving…' : 'Save Changes'}
          </button>
        </div>
      </div>
      <div className="px-6 py-5">{children}</div>
    </div>
  )
}

// ── Dynamic array editor (team members, programs, etc.) ───────────────────────
function ArrayEditor({ value, onChange, fields, addLabel }) {
  const items = (() => { try { return JSON.parse(value || '[]') } catch { return [] } })()
  const update = (idx, field, val) => {
    const next = [...items]; next[idx] = { ...next[idx], [field]: val }
    onChange(JSON.stringify(next, null, 2))
  }
  const addItem = () => {
    const blank = Object.fromEntries(fields.map((f) => [f.key, '']))
    onChange(JSON.stringify([...items, blank], null, 2))
  }
  const removeItem = (idx) => onChange(JSON.stringify(items.filter((_, i) => i !== idx), null, 2))

  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <div key={idx} className="border border-gray-200 rounded-xl p-4 bg-gray-50 relative">
          <button onClick={() => removeItem(idx)} className="absolute top-3 right-3 text-red-400 hover:text-red-600">
            <Trash2 size={13} />
          </button>
          <p className="text-xs font-bold text-gray-400 mb-3">Item {idx + 1}</p>
          {fields.map((f) => (
            <div key={f.key} className="mb-2.5">
              <label className="block text-xs font-semibold text-gray-600 mb-1">{f.label}</label>
              {f.type === 'image'
                ? <CMSImageUpload value={item[f.key] || ''} onChange={(v) => update(idx, f.key, v)} />
                : f.type === 'richtext'
                ? <RichTextEditor value={item[f.key] || ''} onChange={(v) => update(idx, f.key, v)} rows={3} />
                : f.type === 'textarea'
                ? <TArea value={item[f.key] || ''} onChange={(v) => update(idx, f.key, v)} rows={2} />
                : <TInput value={item[f.key] || ''} onChange={(v) => update(idx, f.key, v)} />
              }
            </div>
          ))}
        </div>
      ))}
      <button onClick={addItem}
        className="flex items-center gap-2 px-4 py-2 border-2 border-dashed border-gray-300 rounded-xl text-sm text-gray-500 hover:border-[#1A3C2E] hover:text-[#1A3C2E] transition w-full justify-center">
        <Plus size={14} /> {addLabel || 'Add Item'}
      </button>
    </div>
  )
}

// ── Gallery media editor (photos + videos) ────────────────────────────────────
function toYouTubeEmbed(url) {
  // https://www.youtube.com/watch?v=ID  →  https://www.youtube.com/embed/ID
  // https://youtu.be/ID                  →  https://www.youtube.com/embed/ID
  try {
    const u = new URL(url)
    if (u.hostname.includes('youtu.be')) {
      return `https://www.youtube.com/embed${u.pathname}`
    }
    if (u.hostname.includes('youtube.com') && u.searchParams.get('v')) {
      return `https://www.youtube.com/embed/${u.searchParams.get('v')}`
    }
  } catch {}
  return url
}

const BLANK_GALLERY_PHOTO = { type: 'photo', title: '', category: '', src: '', alt: '', date: '' }
const BLANK_GALLERY_VIDEO = { type: 'video', title: '', youtube_url: '', video_url: '', embed_code: '', description: '', date: '' }

function GalleryMediaEditor({ value, onChange }) {
  const items = (() => { try { return JSON.parse(value || '[]') } catch { return [] } })()
  const [showVideoForm, setShowVideoForm] = React.useState(false)
  const [videoForm, setVideoForm] = React.useState({ ...BLANK_GALLERY_VIDEO })

  const updateItem = (idx, field, val) => {
    const next = [...items]; next[idx] = { ...next[idx], [field]: val }
    onChange(JSON.stringify(next, null, 2))
  }
  const removeItem = (idx) => onChange(JSON.stringify(items.filter((_, i) => i !== idx), null, 2))

  const addPhoto = () => {
    onChange(JSON.stringify([...items, { ...BLANK_GALLERY_PHOTO }], null, 2))
  }

  const saveVideo = () => {
    const embed = videoForm.youtube_url ? toYouTubeEmbed(videoForm.youtube_url.trim()) : ''
    const item = {
      type: 'video',
      title: videoForm.title,
      description: videoForm.description,
      date: videoForm.date,
      youtube_url: embed || videoForm.youtube_url,
      video_url: videoForm.video_url,
      embed_code: videoForm.embed_code,
    }
    onChange(JSON.stringify([...items, item], null, 2))
    setVideoForm({ ...BLANK_GALLERY_VIDEO })
    setShowVideoForm(false)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <p className="text-sm font-bold text-gray-700">Gallery Items</p>
        <div className="flex gap-2">
          <button type="button" onClick={addPhoto}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition">
            <Plus size={12} /> Add Photo
          </button>
          <button type="button" onClick={() => setShowVideoForm(v => !v)}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-[#1A3C2E] rounded-lg text-xs text-[#1A3C2E] hover:bg-[#1A3C2E]/5 transition">
            <Plus size={12} /> Add Video
          </button>
        </div>
      </div>
      <p className="text-xs text-gray-400 mb-3">Photos and videos shown in the public gallery. Categories: <strong>Events, Family, Projects, Community</strong></p>

      {showVideoForm && (
        <div className="border border-[#1A3C2E]/30 rounded-xl p-4 bg-[#1A3C2E]/5 mb-4">
          <p className="text-sm font-bold text-gray-800 mb-3">New Video</p>
          <div className="grid md:grid-cols-2 gap-x-4">
            <Field label="Title *"><TInput value={videoForm.title} onChange={(v) => setVideoForm(p => ({ ...p, title: v }))} placeholder="e.g. Community Day 2024" /></Field>
            <Field label="Date"><TInput type="date" value={videoForm.date} onChange={(v) => setVideoForm(p => ({ ...p, date: v }))} /></Field>
            <Field label="YouTube URL" hint="Paste a YouTube link — auto-converted to embed format"><TInput value={videoForm.youtube_url} onChange={(v) => setVideoForm(p => ({ ...p, youtube_url: v }))} placeholder="https://www.youtube.com/watch?v=..." /></Field>
            <Field label="Direct Video URL (.mp4)" hint="Or paste a direct .mp4 file link"><TInput value={videoForm.video_url} onChange={(v) => setVideoForm(p => ({ ...p, video_url: v }))} placeholder="https://example.com/video.mp4" /></Field>
          </div>
          <Field label="Embed Code" hint="Or paste an <iframe> embed code directly"><TArea value={videoForm.embed_code} onChange={(v) => setVideoForm(p => ({ ...p, embed_code: v }))} rows={2} placeholder={'<iframe src="..." ...></iframe>'} /></Field>
          <Field label="Description (optional)"><TArea value={videoForm.description} onChange={(v) => setVideoForm(p => ({ ...p, description: v }))} rows={2} /></Field>
          <div className="flex gap-2 justify-end mt-3">
            <button type="button" onClick={() => { setShowVideoForm(false); setVideoForm({ ...BLANK_GALLERY_VIDEO }) }}
              className="px-4 py-1.5 border border-gray-200 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition">Cancel</button>
            <button type="button" onClick={saveVideo}
              className="px-4 py-1.5 bg-[#1A3C2E] text-white rounded-lg text-xs font-semibold hover:bg-[#163827] transition">Add Video</button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {items.map((item, idx) => (
          <div key={idx} className="border border-gray-200 rounded-xl p-4 bg-gray-50 relative">
            <button type="button" onClick={() => removeItem(idx)} className="absolute top-3 right-3 text-red-400 hover:text-red-600"><Trash2 size={13} /></button>
            <div className="flex items-center gap-2 mb-3">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.type === 'video' ? 'bg-blue-100 text-blue-700' : 'bg-gray-200 text-gray-600'}`}>
                {item.type === 'video' ? 'VIDEO' : 'PHOTO'}
              </span>
              <p className="text-xs font-bold text-gray-400">Item {idx + 1}</p>
            </div>
            {item.type === 'video' ? (
              <div className="grid md:grid-cols-2 gap-x-4">
                <Field label="Title"><TInput value={item.title || ''} onChange={(v) => updateItem(idx, 'title', v)} /></Field>
                <Field label="Date"><TInput type="date" value={item.date || ''} onChange={(v) => updateItem(idx, 'date', v)} /></Field>
                <Field label="YouTube URL"><TInput value={item.youtube_url || ''} onChange={(v) => updateItem(idx, 'youtube_url', toYouTubeEmbed(v))} placeholder="https://www.youtube.com/watch?v=..." /></Field>
                <Field label="Direct Video URL (.mp4)"><TInput value={item.video_url || ''} onChange={(v) => updateItem(idx, 'video_url', v)} /></Field>
                <Field label="Embed Code" hint="Optional iframe override"><TArea value={item.embed_code || ''} onChange={(v) => updateItem(idx, 'embed_code', v)} rows={2} /></Field>
                <Field label="Description"><TArea value={item.description || ''} onChange={(v) => updateItem(idx, 'description', v)} rows={2} /></Field>
              </div>
            ) : (
              <div>
                <div className="grid md:grid-cols-2 gap-x-4">
                  <Field label="Title"><TInput value={item.title || ''} onChange={(v) => updateItem(idx, 'title', v)} /></Field>
                  <Field label="Category"><TInput value={item.category || ''} onChange={(v) => updateItem(idx, 'category', v)} placeholder="Events / Family / Projects / Community" /></Field>
                  <Field label="Date"><TInput type="date" value={item.date || ''} onChange={(v) => updateItem(idx, 'date', v)} /></Field>
                  <Field label="Alt Text"><TInput value={item.alt || ''} onChange={(v) => updateItem(idx, 'alt', v)} placeholder="Describe the image" /></Field>
                </div>
                <CMSImageUpload label="Image URL" value={item.src || ''} onChange={(v) => updateItem(idx, 'src', v)} />
              </div>
            )}
          </div>
        ))}
        {items.length === 0 && (
          <p className="text-xs text-gray-400 italic text-center py-4 border border-dashed border-gray-200 rounded-xl">No gallery items yet. Use the buttons above to add photos or videos.</p>
        )}
      </div>
    </div>
  )
}

// ── Gallery Albums CMS editor ─────────────────────────────────────────────────
function toYouTubeEmbedUrl(url) {
  if (!url) return url
  try {
    const u = new URL(url.trim())
    if (u.hostname.includes('youtu.be')) {
      return `https://www.youtube.com/embed${u.pathname}`
    }
    if (u.hostname.includes('youtube.com')) {
      const v = u.searchParams.get('v')
      if (v) return `https://www.youtube.com/embed/${v}`
      const shorts = u.pathname.match(/\/shorts\/([^?]+)/)
      if (shorts) return `https://www.youtube.com/embed/${shorts[1]}`
    }
  } catch {}
  return url
}

function GalleryAlbumsEditor({ value, onChange }) {
  const albums = React.useMemo(() => {
    try { return JSON.parse(value || '[]') } catch { return [] }
  }, [value])
  const [expandedId,       setExpandedId]       = React.useState(null)
  const [addingUpload,     setAddingUpload]      = React.useState(null)   // albumId — batch photo/video upload
  const [addingVideo,      setAddingVideo]       = React.useState(null)   // albumId — manual video URL entry
  const [videoForm, setVideoForm] = React.useState({ youtube_url: '', video_url: '', embed_code: '', caption: '' })

  const save = (next) => onChange(JSON.stringify(next, null, 2))

  const addAlbum = () => {
    const id = 'album_' + Date.now()
    const next = [...albums, { id, title: 'New Album', date: '', description: '', cover_image: '', items: [] }]
    save(next)
    setExpandedId(id)
  }

  const deleteAlbum = (id) => {
    if (!confirm('Are you sure you want to delete this album and all its photos? This cannot be undone.')) return
    save(albums.filter(a => a.id !== id))
  }

  const updateAlbum = (id, field, val) =>
    save(albums.map(a => a.id === id ? { ...a, [field]: val } : a))

  // Called by GalleryPhotoUpload when uploads complete — appends all items at once
  const addPhotoBatch = (albumId, uploadedItems) => {
    save(albums.map(a =>
      a.id === albumId ? { ...a, items: [...(a.items || []), ...uploadedItems] } : a
    ))
  }

  const addVideo = (albumId) => {
    const embedUrl = toYouTubeEmbedUrl(videoForm.youtube_url)
    const isYT = embedUrl !== videoForm.youtube_url || (videoForm.youtube_url || '').includes('youtube')
    const item = {
      id: 'item_' + Date.now(),
      type: videoForm.embed_code ? 'embed' : (videoForm.youtube_url ? 'youtube' : 'video'),
      url: videoForm.embed_code ? '' : (embedUrl || videoForm.video_url),
      original_url: videoForm.youtube_url,
      embed_code: videoForm.embed_code,
      caption: videoForm.caption,
    }
    save(albums.map(a => a.id === albumId ? { ...a, items: [...(a.items || []), item] } : a))
    setVideoForm({ youtube_url: '', video_url: '', embed_code: '', caption: '' })
    setAddingVideo(null)
  }

  const removeItem = (albumId, itemId) =>
    save(albums.map(a => a.id === albumId ? { ...a, items: (a.items || []).filter(i => i.id !== itemId) } : a))

  const updateItem = (albumId, itemId, field, val) =>
    save(albums.map(a => a.id === albumId
      ? { ...a, items: (a.items || []).map(i => i.id === itemId ? { ...i, [field]: val } : i) }
      : a))

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-bold text-gray-700">Gallery Albums</p>
        <button type="button" onClick={addAlbum}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1A3C2E] text-white rounded-lg text-xs font-semibold hover:bg-[#163827] transition">
          <Plus size={12} /> Add New Album
        </button>
      </div>
      {albums.length === 0 && (
        <p className="text-xs text-gray-400 italic text-center py-6 border border-dashed border-gray-200 rounded-xl">
          No albums yet. Click "Add New Album" to create one.
        </p>
      )}
      <div className="space-y-3">
        {albums.map((album) => {
          const photoCount = (album.items || []).filter(i => i.type === 'photo').length
          const videoCount = (album.items || []).filter(i => i.type !== 'photo').length
          const isExpanded = expandedId === album.id
          return (
            <div key={album.id} className="border border-gray-200 rounded-xl overflow-hidden">
              {/* Album header */}
              <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border-b border-gray-200">
                <span className="text-lg">📁</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">{album.title || 'Untitled Album'}</p>
                  <p className="text-[11px] text-gray-400">
                    {album.date && <span>{album.date} · </span>}
                    {photoCount} 📷 · {videoCount} 🎥
                  </p>
                </div>
                <button type="button" onClick={() => setExpandedId(isExpanded ? null : album.id)}
                  className="text-gray-500 hover:text-gray-800 px-2 py-1 text-xs border border-gray-300 rounded-lg transition">
                  {isExpanded ? '▲ Collapse' : '▼ Expand'}
                </button>
                <button type="button" onClick={() => deleteAlbum(album.id)}
                  className="text-red-400 hover:text-red-600 transition">
                  <Trash2 size={14} />
                </button>
              </div>

              {/* Album body */}
              {isExpanded && (
                <div className="p-4 space-y-4 bg-white">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Field label="Album Title">
                      <TInput value={album.title || ''} onChange={(v) => updateAlbum(album.id, 'title', v)} placeholder="e.g. Nobel Tech Cafe Launch" />
                    </Field>
                    <Field label="Date">
                      <TInput value={album.date || ''} onChange={(v) => updateAlbum(album.id, 'date', v)} placeholder="e.g. March 2024" />
                    </Field>
                  </div>
                  <Field label="Description (optional)">
                    <TArea value={album.description || ''} onChange={(v) => updateAlbum(album.id, 'description', v)} rows={2} placeholder="Short description of this album" />
                  </Field>
                  <CMSImageUpload label="Cover Image" value={album.cover_image || ''} onChange={(v) => updateAlbum(album.id, 'cover_image', v)} />

                  <hr className="border-gray-200" />

                  {/* Media items */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-xs font-bold text-gray-600">Media Items ({(album.items || []).length})</p>
                      <div className="flex gap-2">
                        <button type="button"
                          onClick={() => { setAddingUpload(addingUpload === album.id ? null : album.id); setAddingVideo(null) }}
                          className="flex items-center gap-1 px-2.5 py-1 border border-gray-300 rounded-lg text-xs text-gray-600 hover:bg-gray-50 transition">
                          <Plus size={10} /> Add Photos
                        </button>
                        <button type="button"
                          onClick={() => { setAddingVideo(addingVideo === album.id ? null : album.id); setAddingUpload(null) }}
                          className="flex items-center gap-1 px-2.5 py-1 border border-[#1A3C2E] text-[#1A3C2E] rounded-lg text-xs hover:bg-[#1A3C2E]/5 transition">
                          <Plus size={10} /> Add Video
                        </button>
                      </div>
                    </div>

                    {/* Batch photo/video uploader */}
                    {addingUpload === album.id && (
                      <GalleryPhotoUpload
                        onUploaded={(items) => addPhotoBatch(album.id, items)}
                        onClose={() => setAddingUpload(null)}
                      />
                    )}

                    {/* Add video form */}
                    {addingVideo === album.id && (
                      <div className="border border-purple-200 rounded-xl p-3 bg-purple-50 mb-3 space-y-2">
                        <p className="text-xs font-bold text-purple-800">Add Video</p>
                        <Field label="YouTube URL" hint="Auto-converts watch URL to embed format">
                          <TInput value={videoForm.youtube_url} onChange={(v) => setVideoForm(p => ({ ...p, youtube_url: v }))} placeholder="https://www.youtube.com/watch?v=..." />
                        </Field>
                        <Field label="OR Direct Video URL (.mp4)">
                          <TInput value={videoForm.video_url} onChange={(v) => setVideoForm(p => ({ ...p, video_url: v }))} placeholder="https://example.com/video.mp4" />
                        </Field>
                        <Field label="OR Embed Code" hint="Paste an <iframe> directly">
                          <TArea value={videoForm.embed_code} onChange={(v) => setVideoForm(p => ({ ...p, embed_code: v }))} rows={2} placeholder={'<iframe src="..." ...></iframe>'} />
                        </Field>
                        <Field label="Caption (optional)">
                          <TInput value={videoForm.caption} onChange={(v) => setVideoForm(p => ({ ...p, caption: v }))} placeholder="Short caption" />
                        </Field>
                        <div className="flex gap-2 justify-end">
                          <button type="button" onClick={() => { setAddingVideo(null); setVideoForm({ youtube_url: '', video_url: '', embed_code: '', caption: '' }) }}
                            className="px-3 py-1 border border-gray-300 rounded-lg text-xs text-gray-600 hover:bg-gray-100">Cancel</button>
                          <button type="button" onClick={() => addVideo(album.id)}
                            className="px-3 py-1 bg-[#1A3C2E] text-white rounded-lg text-xs font-semibold hover:bg-[#163827]">Save Video</button>
                        </div>
                      </div>
                    )}

                    {/* Items grid */}
                    {(album.items || []).length === 0 ? (
                      <p className="text-xs text-gray-400 italic text-center py-3 border border-dashed border-gray-200 rounded-lg">
                        No items yet. Use the buttons above to add photos or videos.
                      </p>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                        {(album.items || []).map((item) => (
                          <div key={item.id} className="relative group rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                            {item.type === 'photo' ? (
                              <img src={item.url} alt={item.alt || ''} className="w-full h-24 object-cover" onError={(e) => { e.target.style.display = 'none' }} />
                            ) : (
                              <div className="w-full h-24 flex flex-col items-center justify-center bg-gray-100 gap-1">
                                <span className="text-2xl">🎥</span>
                                <span className="text-[10px] text-gray-500 font-mono">{item.type?.toUpperCase()}</span>
                              </div>
                            )}
                            <div className="p-1.5">
                              <input
                                type="text"
                                value={item.caption || ''}
                                onChange={(e) => updateItem(album.id, item.id, 'caption', e.target.value)}
                                placeholder="Caption…"
                                className="w-full text-[11px] border-none bg-transparent outline-none text-gray-600 placeholder-gray-400"
                              />
                            </div>
                            <button type="button"
                              onClick={() => removeItem(album.id, item.id)}
                              className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                              <X size={10} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── Library items Supabase CRUD ───────────────────────────────────────────────
const LIBRARY_CATEGORIES = ['Academic', 'Science', 'History', 'Political', 'Exam Papers', 'Other']
const BLANK_LIBRARY = { title: '', author: '', category: 'Academic', description: '', url: '', visibility: 'Public' }

function LibraryManager() {
  const [items, setItems]     = React.useState([])
  const [loading, setLoading] = React.useState(true)
  const [editItem, setEditItem] = React.useState(null)  // null = list, {} = new, {...} = edit
  const [saving, setSaving]   = React.useState(false)
  const [msg, setMsg]         = React.useState(null)

  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY
  const headers = { apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}`, 'Content-Type': 'application/json', Accept: 'application/json' }

  const load = React.useCallback(async () => {
    if (!supabaseUrl || !supabaseKey) { setLoading(false); return }
    setLoading(true)
    try {
      const res = await fetch(`${supabaseUrl}/rest/v1/library_items?select=*&order=created_at.desc`, { headers })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setItems(await res.json())
    } catch (e) { setMsg({ type: 'error', text: e.message }) }
    finally { setLoading(false) }
  }, [supabaseUrl, supabaseKey])

  React.useEffect(() => { load() }, [load])

  const saveItem = async () => {
    if (!editItem?.title?.trim()) { setMsg({ type: 'error', text: 'Title is required.' }); return }
    setSaving(true)
    try {
      const body = JSON.stringify({
        title: editItem.title, author: editItem.author, category: editItem.category,
        description: editItem.description, url: editItem.url || null, visibility: editItem.visibility || 'Public',
      })
      let res
      if (editItem.id) {
        res = await fetch(`${supabaseUrl}/rest/v1/library_items?id=eq.${editItem.id}`, { method: 'PATCH', headers: { ...headers, Prefer: 'return=minimal' }, body })
      } else {
        res = await fetch(`${supabaseUrl}/rest/v1/library_items`, { method: 'POST', headers: { ...headers, Prefer: 'return=minimal' }, body })
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setMsg({ type: 'success', text: editItem.id ? 'Resource updated.' : 'Resource added.' })
      setEditItem(null)
      load()
    } catch (e) { setMsg({ type: 'error', text: e.message }) }
    finally { setSaving(false) }
  }

  const deleteItem = async (id) => {
    if (!confirm('Delete this resource?')) return
    try {
      const res = await fetch(`${supabaseUrl}/rest/v1/library_items?id=eq.${id}`, { method: 'DELETE', headers })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      load()
    } catch (e) { setMsg({ type: 'error', text: e.message }) }
  }

  if (!supabaseUrl || !supabaseKey) {
    return <p className="text-sm text-gray-500 italic">Supabase environment variables not configured — library data not available.</p>
  }

  if (editItem !== null) {
    return (
      <div className="border border-[#1A3C2E]/20 rounded-xl p-5 bg-white shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-900">{editItem.id ? 'Edit Resource' : 'Add Resource'}</h3>
          <button type="button" onClick={() => setEditItem(null)} className="text-gray-400 hover:text-gray-700"><X size={18} /></button>
        </div>
        {msg && <div className={`mb-3 p-3 rounded text-sm ${msg.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>{msg.text}</div>}
        <div className="grid md:grid-cols-2 gap-x-4">
          <Field label="Title *"><TInput value={editItem.title || ''} onChange={(v) => setEditItem(p => ({ ...p, title: v }))} placeholder="Resource title" /></Field>
          <Field label="Author / Publisher"><TInput value={editItem.author || ''} onChange={(v) => setEditItem(p => ({ ...p, author: v }))} placeholder="e.g. Rwanda Education Board" /></Field>
          <Field label="Category">
            <select value={editItem.category || 'Academic'} onChange={(e) => setEditItem(p => ({ ...p, category: e.target.value }))} className={inputCls}>
              {LIBRARY_CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Visibility">
            <select value={editItem.visibility || 'Public'} onChange={(e) => setEditItem(p => ({ ...p, visibility: e.target.value }))} className={inputCls}>
              <option>Public</option><option>Private</option>
            </select>
          </Field>
          <Field label="URL (PDF link or external URL)" hint="Leave blank for 'Coming Soon'"><TInput value={editItem.url || ''} onChange={(v) => setEditItem(p => ({ ...p, url: v }))} placeholder="https://..." /></Field>
        </div>
        <Field label="Description"><TArea value={editItem.description || ''} onChange={(v) => setEditItem(p => ({ ...p, description: v }))} rows={3} placeholder="Brief description of this resource" /></Field>
        <div className="flex gap-3 justify-end mt-4 pt-4 border-t border-gray-100">
          <button type="button" onClick={() => setEditItem(null)} className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-100 transition">Cancel</button>
          <button type="button" onClick={saveItem} disabled={saving} className="px-5 py-2 bg-[#1A3C2E] text-white rounded-lg text-sm font-semibold hover:bg-[#163827] disabled:opacity-60 transition">
            {saving ? 'Saving…' : (editItem.id ? 'Save Changes' : 'Add Resource')}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      {msg && <div className={`mb-3 p-3 rounded text-sm ${msg.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>{msg.text} <button onClick={() => setMsg(null)} className="ml-2 underline">dismiss</button></div>}
      {loading ? (
        <div className="text-center py-8 text-sm text-gray-400">Loading…</div>
      ) : items.length === 0 ? (
        <p className="text-sm text-gray-400 italic text-center py-6 border border-dashed border-gray-200 rounded-xl mb-3">No library resources yet.</p>
      ) : (
        <div className="space-y-2 mb-3">
          {items.map((item) => (
            <div key={item.id} className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl bg-white hover:bg-gray-50 group transition">
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 text-sm truncate">{item.title}</p>
                <p className="text-xs text-gray-400 mt-0.5">{item.category} · {item.author || 'No author'} · {item.visibility}</p>
                {item.url && <p className="text-xs text-blue-400 truncate mt-0.5">{item.url}</p>}
              </div>
              <button type="button" onClick={() => setEditItem({ ...item })} className="text-xs px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition opacity-0 group-hover:opacity-100">Edit</button>
              <button type="button" onClick={() => deleteItem(item.id)} className="text-red-400 hover:text-red-600 transition opacity-0 group-hover:opacity-100 flex-shrink-0"><Trash2 size={14} /></button>
            </div>
          ))}
        </div>
      )}
      <button type="button" onClick={() => { setMsg(null); setEditItem({ ...BLANK_LIBRARY }) }}
        className="flex items-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-xl text-sm text-gray-500 hover:border-[#1A3C2E] hover:text-[#1A3C2E] transition w-full justify-center mt-2">
        <Plus size={14} /> Add New Resource
      </button>
    </div>
  )
}

// ── Opportunities Supabase CRUD ───────────────────────────────────────────────
const OPP_TYPES = ['Scholarship', 'Job', 'Fellowship', 'Internship']

// ── Partners inline manager ───────────────────────────────────────────────────
const BLANK_PARTNER = { name: '', type: 'Technology', description: '', website_url: '', logo_url: '', is_active: true }
const PARTNER_TYPES = ['Technology','NGO','Government','Education','Health','Finance','Media','Other']

function PartnersManager() {
  const [items, setItems]     = React.useState([])
  const [loading, setLoading] = React.useState(true)
  const [editItem, setEditItem] = React.useState(null)
  const [saving, setSaving]   = React.useState(false)
  const [msg, setMsg]         = React.useState(null)

  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY
  const headers = { apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}`, 'Content-Type': 'application/json', Accept: 'application/json' }

  const load = React.useCallback(async () => {
    if (!supabaseUrl || !supabaseKey) { setLoading(false); return }
    setLoading(true)
    try {
      const res = await fetch(`${supabaseUrl}/rest/v1/partners?select=*&order=created_at.asc`, { headers })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setItems(await res.json())
    } catch (e) { setMsg({ type: 'error', text: e.message }) }
    finally { setLoading(false) }
  }, [supabaseUrl, supabaseKey]) // eslint-disable-line

  React.useEffect(() => { load() }, [load])

  const saveItem = async () => {
    if (!editItem?.name?.trim()) { setMsg({ type: 'error', text: 'Name is required.' }); return }
    setSaving(true)
    try {
      const body = JSON.stringify({
        name:        editItem.name.trim(),
        type:        editItem.type        || 'Technology',
        description: editItem.description || null,
        website_url: editItem.website_url || null,
        logo_url:    editItem.logo_url    || null,
        is_active:   editItem.is_active   !== false,
      })
      let res
      if (editItem.id) {
        res = await fetch(`${supabaseUrl}/rest/v1/partners?id=eq.${editItem.id}`, { method: 'PATCH', headers: { ...headers, Prefer: 'return=minimal' }, body })
      } else {
        res = await fetch(`${supabaseUrl}/rest/v1/partners`, { method: 'POST', headers: { ...headers, Prefer: 'return=minimal' }, body })
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setMsg({ type: 'success', text: editItem.id ? 'Partner updated.' : 'Partner added.' })
      setEditItem(null)
      load()
    } catch (e) { setMsg({ type: 'error', text: e.message }) }
    finally { setSaving(false) }
  }

  const deleteItem = async (id) => {
    if (!confirm('Delete this partner?')) return
    try {
      const res = await fetch(`${supabaseUrl}/rest/v1/partners?id=eq.${id}`, { method: 'DELETE', headers })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      load()
    } catch (e) { setMsg({ type: 'error', text: e.message }) }
  }

  const toggleActive = async (item) => {
    try {
      const res = await fetch(`${supabaseUrl}/rest/v1/partners?id=eq.${item.id}`, {
        method: 'PATCH',
        headers: { ...headers, Prefer: 'return=minimal' },
        body: JSON.stringify({ is_active: !item.is_active }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      load()
    } catch (e) { setMsg({ type: 'error', text: e.message }) }
  }

  if (!supabaseUrl || !supabaseKey) {
    return <p className="text-sm text-gray-500 italic">Supabase environment variables not configured.</p>
  }

  if (editItem !== null) {
    return (
      <div className="border border-[#1A3C2E]/20 rounded-xl p-5 bg-white shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-900">{editItem.id ? 'Edit Partner' : 'Add Partner'}</h3>
          <button type="button" onClick={() => setEditItem(null)} className="text-gray-400 hover:text-gray-700"><X size={18} /></button>
        </div>
        {msg && <div className={`mb-3 p-3 rounded text-sm ${msg.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>{msg.text}</div>}
        <div className="grid md:grid-cols-2 gap-x-4">
          <Field label="Name *"><TInput value={editItem.name || ''} onChange={(v) => setEditItem(p => ({ ...p, name: v }))} placeholder="Organisation name" /></Field>
          <Field label="Type">
            <select value={editItem.type || 'Technology'} onChange={(e) => setEditItem(p => ({ ...p, type: e.target.value }))} className={inputCls}>
              {PARTNER_TYPES.map(t => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <Field label="Website URL"><TInput value={editItem.website_url || ''} onChange={(v) => setEditItem(p => ({ ...p, website_url: v }))} placeholder="https://example.com" /></Field>
        </div>
        <CMSImageUpload
          label="Partner Logo"
          hint="Upload a logo image or paste a direct URL — JPG, PNG, WebP, SVG · max 5 MB"
          value={editItem.logo_url || ''}
          onChange={(v) => setEditItem(p => ({ ...p, logo_url: v }))}
        />
        <Field label="Description"><TArea value={editItem.description || ''} onChange={(v) => setEditItem(p => ({ ...p, description: v }))} rows={3} /></Field>
        <div className="flex items-center gap-2 mt-2 mb-4">
          <input type="checkbox" id="partner_active_cms" checked={editItem.is_active !== false} onChange={(e) => setEditItem(p => ({ ...p, is_active: e.target.checked }))} className="w-4 h-4 rounded border-gray-300 accent-[#1A3C2E]" />
          <label htmlFor="partner_active_cms" className="text-sm text-gray-700">Visible on public Partners page</label>
        </div>
        <div className="flex gap-3 justify-end mt-4 pt-4 border-t border-gray-100">
          <button type="button" onClick={() => setEditItem(null)} className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-100 transition">Cancel</button>
          <button type="button" onClick={saveItem} disabled={saving} className="px-5 py-2 bg-[#1A3C2E] text-white rounded-lg text-sm font-semibold hover:bg-[#163827] disabled:opacity-60 transition">
            {saving ? 'Saving…' : (editItem.id ? 'Save Changes' : 'Add Partner')}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      {msg && <div className={`mb-3 p-3 rounded text-sm ${msg.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>{msg.text} <button onClick={() => setMsg(null)} className="ml-2 underline">dismiss</button></div>}
      {loading ? (
        <div className="text-center py-8 text-sm text-gray-400">Loading…</div>
      ) : items.length === 0 ? (
        <p className="text-sm text-gray-400 italic text-center py-6 border border-dashed border-gray-200 rounded-xl mb-3">No partners yet.</p>
      ) : (
        <div className="space-y-2 mb-3">
          {items.map((item) => (
            <div key={item.id} className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl bg-white hover:bg-gray-50 group transition">
              {item.logo_url && <img src={item.logo_url} alt={item.name} className="w-8 h-8 rounded-full object-cover flex-shrink-0 border border-gray-200" />}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 text-sm truncate">{item.name}</p>
                <p className="text-xs text-gray-400 mt-0.5">{item.type}{item.website_url ? ` · ${item.website_url}` : ''}</p>
              </div>
              <button
                type="button"
                onClick={() => toggleActive(item)}
                title={item.is_active ? 'Click to hide' : 'Click to show'}
                className={`text-xs px-2 py-1 rounded-full font-semibold transition ${item.is_active ? 'bg-green-100 text-green-700 hover:bg-amber-100 hover:text-amber-700' : 'bg-gray-100 text-gray-500 hover:bg-green-100 hover:text-green-700'}`}
              >
                {item.is_active ? '✅ Active' : '⚠️ Hidden'}
              </button>
              <button type="button" onClick={() => setEditItem({ ...item })} className="text-xs px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition opacity-0 group-hover:opacity-100">Edit</button>
              <button type="button" onClick={() => deleteItem(item.id)} className="text-red-400 hover:text-red-600 transition opacity-0 group-hover:opacity-100 flex-shrink-0"><Trash2 size={14} /></button>
            </div>
          ))}
        </div>
      )}
      <button type="button" onClick={() => { setMsg(null); setEditItem({ ...BLANK_PARTNER }) }}
        className="flex items-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-xl text-sm text-gray-500 hover:border-[#1A3C2E] hover:text-[#1A3C2E] transition w-full justify-center mt-2">
        <Plus size={14} /> Add New Partner
      </button>
    </div>
  )
}
const BLANK_OPP = { title: '', type: 'Scholarship', organization: '', deadline: '', description: '', apply_link: '' }

function OpportunitiesManager() {
  const [items, setItems]     = React.useState([])
  const [loading, setLoading] = React.useState(true)
  const [editItem, setEditItem] = React.useState(null)
  const [saving, setSaving]   = React.useState(false)
  const [msg, setMsg]         = React.useState(null)

  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY
  const headers = { apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}`, 'Content-Type': 'application/json', Accept: 'application/json' }

  const load = React.useCallback(async () => {
    if (!supabaseUrl || !supabaseKey) { setLoading(false); return }
    setLoading(true)
    try {
      const res = await fetch(`${supabaseUrl}/rest/v1/opportunities?select=*&order=created_at.desc`, { headers })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setItems(await res.json())
    } catch (e) { setMsg({ type: 'error', text: e.message }) }
    finally { setLoading(false) }
  }, [supabaseUrl, supabaseKey])

  React.useEffect(() => { load() }, [load])

  const saveItem = async () => {
    if (!editItem?.title?.trim()) { setMsg({ type: 'error', text: 'Title is required.' }); return }
    setSaving(true)
    try {
      const body = JSON.stringify({
        title: editItem.title, type: editItem.type, organization: editItem.organization,
        deadline: editItem.deadline || null, description: editItem.description,
        apply_link: editItem.apply_link || null,
      })
      let res
      if (editItem.id) {
        res = await fetch(`${supabaseUrl}/rest/v1/opportunities?id=eq.${editItem.id}`, { method: 'PATCH', headers: { ...headers, Prefer: 'return=minimal' }, body })
      } else {
        res = await fetch(`${supabaseUrl}/rest/v1/opportunities`, { method: 'POST', headers: { ...headers, Prefer: 'return=minimal' }, body })
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setMsg({ type: 'success', text: editItem.id ? 'Opportunity updated.' : 'Opportunity added.' })
      setEditItem(null)
      load()
    } catch (e) { setMsg({ type: 'error', text: e.message }) }
    finally { setSaving(false) }
  }

  const deleteItem = async (id) => {
    if (!confirm('Delete this opportunity?')) return
    try {
      const res = await fetch(`${supabaseUrl}/rest/v1/opportunities?id=eq.${id}`, { method: 'DELETE', headers })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      load()
    } catch (e) { setMsg({ type: 'error', text: e.message }) }
  }

  if (!supabaseUrl || !supabaseKey) {
    return <p className="text-sm text-gray-500 italic">Supabase environment variables not configured.</p>
  }

  if (editItem !== null) {
    return (
      <div className="border border-[#1A3C2E]/20 rounded-xl p-5 bg-white shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-900">{editItem.id ? 'Edit Opportunity' : 'Add Opportunity'}</h3>
          <button type="button" onClick={() => setEditItem(null)} className="text-gray-400 hover:text-gray-700"><X size={18} /></button>
        </div>
        {msg && <div className={`mb-3 p-3 rounded text-sm ${msg.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>{msg.text}</div>}
        <div className="grid md:grid-cols-2 gap-x-4">
          <Field label="Title *"><TInput value={editItem.title || ''} onChange={(v) => setEditItem(p => ({ ...p, title: v }))} placeholder="e.g. MINEDUC Scholarship 2026" /></Field>
          <Field label="Type">
            <select value={editItem.type || 'Scholarship'} onChange={(e) => setEditItem(p => ({ ...p, type: e.target.value }))} className={inputCls}>
              {OPP_TYPES.map(t => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <Field label="Organization"><TInput value={editItem.organization || ''} onChange={(v) => setEditItem(p => ({ ...p, organization: v }))} placeholder="e.g. Ministry of Education" /></Field>
          <Field label="Deadline (YYYY-MM-DD)"><TInput type="date" value={editItem.deadline || ''} onChange={(v) => setEditItem(p => ({ ...p, deadline: v }))} /></Field>
          <Field label="Apply Link (URL)" hint="Leave blank to show 'Enquire to Apply' button"><TInput value={editItem.apply_link || ''} onChange={(v) => setEditItem(p => ({ ...p, apply_link: v }))} placeholder="https://..." /></Field>
        </div>
        <Field label="Description"><TArea value={editItem.description || ''} onChange={(v) => setEditItem(p => ({ ...p, description: v }))} rows={3} /></Field>
        <div className="flex gap-3 justify-end mt-4 pt-4 border-t border-gray-100">
          <button type="button" onClick={() => setEditItem(null)} className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-100 transition">Cancel</button>
          <button type="button" onClick={saveItem} disabled={saving} className="px-5 py-2 bg-[#1A3C2E] text-white rounded-lg text-sm font-semibold hover:bg-[#163827] disabled:opacity-60 transition">
            {saving ? 'Saving…' : (editItem.id ? 'Save Changes' : 'Add Opportunity')}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      {msg && <div className={`mb-3 p-3 rounded text-sm ${msg.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>{msg.text} <button onClick={() => setMsg(null)} className="ml-2 underline">dismiss</button></div>}
      {loading ? (
        <div className="text-center py-8 text-sm text-gray-400">Loading…</div>
      ) : items.length === 0 ? (
        <p className="text-sm text-gray-400 italic text-center py-6 border border-dashed border-gray-200 rounded-xl mb-3">No opportunities yet.</p>
      ) : (
        <div className="space-y-2 mb-3">
          {items.map((item) => (
            <div key={item.id} className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl bg-white hover:bg-gray-50 group transition">
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 text-sm truncate">{item.title}</p>
                <p className="text-xs text-gray-400 mt-0.5">{item.type} · {item.organization || '—'} · Closes {item.deadline || '—'}</p>
              </div>
              <button type="button" onClick={() => setEditItem({ ...item })} className="text-xs px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg transition opacity-0 group-hover:opacity-100">Edit</button>
              <button type="button" onClick={() => deleteItem(item.id)} className="text-red-400 hover:text-red-600 transition opacity-0 group-hover:opacity-100 flex-shrink-0"><Trash2 size={14} /></button>
            </div>
          ))}
        </div>
      )}
      <button type="button" onClick={() => { setMsg(null); setEditItem({ ...BLANK_OPP }) }}
        className="flex items-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-xl text-sm text-gray-500 hover:border-[#1A3C2E] hover:text-[#1A3C2E] transition w-full justify-center mt-2">
        <Plus size={14} /> Add New Opportunity
      </button>
    </div>
  )
}

// ── Default FAQ seed data (uses q/a field names to match Supabase schema) ─────
const DEFAULT_FAQ_CATEGORIES = [
  {
    id: 'cat-1',
    title: 'About Us',
    questions: [
      { id: 'q-1', q: 'What is The Guard Family Foundation?', a: 'The Guard Family Foundation is a Rwanda-based nonprofit organization dedicated to empowering refugee and displaced youth through education, mentorship, and community support programs.' },
      { id: 'q-2', q: 'What is our mission and vision?', a: 'Our mission is to empower refugee and displaced youth through quality education, mentorship, and sustainable programs. Our vision is a world where every displaced young person has access to the education and tools they need to build a dignified future.' },
      { id: 'q-3', q: 'What are our core values?', a: 'Community, Integrity, Excellence, and Compassion guide everything we do.' },
      { id: 'q-4', q: 'When was the foundation founded?', a: 'The Guard Family Foundation was founded in 2023 by Manasseh and co-founders who are passionate about youth empowerment and education.' },
      { id: 'q-5', q: 'Where is the foundation based?', a: 'We are based in Kigali, Rwanda, and serve refugee and displaced youth across multiple communities in Rwanda and beyond.' },
      { id: 'q-6', q: 'Who leads the foundation?', a: 'Manasseh co-founded and leads the foundation as Executive Director.' },
    ],
  },
  {
    id: 'cat-2',
    title: 'Programs & Services',
    questions: [
      { id: 'q-9', q: 'What programs do you offer?', a: 'We offer scholarship guidance, digital skills training, one-on-one mentorship, community health initiatives, livelihood and vocational training, and access to job and internship opportunities.' },
      { id: 'q-10', q: 'How can I get a scholarship?', a: 'Contact us at theguardfamilyf@gmail.com or visit our Scholarship page. Our team will guide you through finding scholarships that match your background.' },
      { id: 'q-11', q: 'What career support do you offer?', a: 'We provide mentorship, CV writing and review, interview coaching, digital skills training, and connections to job and internship opportunities.' },
      { id: 'q-12', q: 'How do I stay connected with the community?', a: 'Subscribe to our newsletter, follow us on social media, join one of our programs, or attend our community events.' },
    ],
  },
  {
    id: 'cat-3',
    title: 'Get Involved',
    questions: [
      { id: 'q-13', q: 'How can I volunteer?', a: 'Visit our Volunteer page or contact us at theguardfamilyf@gmail.com. We welcome mentors, trainers, health workers, tech professionals, and anyone with skills and a heart for youth.' },
      { id: 'q-14', q: 'How can I donate?', a: 'You can donate via MTN Mobile Money directly on our Donate page, or use our international donation form for bank transfers and other methods.' },
      { id: 'q-15', q: 'Can organizations partner with us?', a: 'Absolutely. We welcome corporate partnerships, NGO collaborations, school partnerships, and institutional support. Contact us to discuss how we can amplify our impact together.' },
    ],
  },
]

// ── FAQ categories editor ─────────────────────────────────────────────────────
// Uses internal state so it reacts when Supabase data arrives after page load.
// Data schema: { id, title, questions: [{ id, q, a }] }
function FaqCategoriesEditor({ value, onChange, loaded }) {
  const [cats, setCats] = useState([])
  const seededRef = React.useRef(false)

  // Sync from value prop → state.
  // Only update state when the serialized form differs (prevents loops when
  // the parent re-renders after we call onChange).
  useEffect(() => {
    try {
      const parsed = JSON.parse(value || '[]')
      if (Array.isArray(parsed) && parsed.length > 0) {
        setCats((prev) => {
          if (JSON.stringify(prev) === JSON.stringify(parsed)) return prev
          return parsed
        })
        seededRef.current = true
      }
    } catch {}
  }, [value])

  // Auto-seed default questions once after Supabase finishes loading, if still empty
  useEffect(() => {
    if (!loaded || seededRef.current) return
    seededRef.current = true
    setCats(DEFAULT_FAQ_CATEGORIES)
    onChange(JSON.stringify(DEFAULT_FAQ_CATEGORIES, null, 2))
  }, [loaded]) // eslint-disable-line react-hooks/exhaustive-deps

  const persist = (next) => {
    setCats(next)
    onChange(JSON.stringify(next, null, 2))
  }

  const addCat = () => persist([...cats, { id: `cat-${Date.now()}`, title: '', questions: [] }])
  const removeCat = (ci) => persist(cats.filter((_, i) => i !== ci))
  const setCatTitle = (ci, v) => {
    const next = [...cats]; next[ci] = { ...next[ci], title: v }; persist(next)
  }

  const addQ = (ci) => {
    const next = [...cats]
    next[ci] = { ...next[ci], questions: [...(next[ci].questions || []), { id: `q-${Date.now()}`, q: '', a: '' }] }
    persist(next)
  }
  const removeQ = (ci, qi) => {
    const next = [...cats]
    next[ci] = { ...next[ci], questions: (next[ci].questions || []).filter((_, i) => i !== qi) }
    persist(next)
  }
  const setQ = (ci, qi, field, v) => {
    const next = [...cats]
    const qs = [...(next[ci].questions || [])]
    qs[qi] = { ...qs[qi], [field]: v }
    next[ci] = { ...next[ci], questions: qs }
    persist(next)
  }

  return (
    <div className="space-y-4">
      {cats.map((cat, ci) => (
        <div key={cat.id || ci} className="border border-gray-200 rounded-xl p-4 bg-gray-50">
          <div className="flex items-center gap-2 mb-3">
            <input value={cat.title || ''} onChange={(e) => setCatTitle(ci, e.target.value)}
              placeholder="Category title (e.g. About Us)"
              className={`${inputCls} flex-1 font-semibold`} />
            <button type="button" onClick={() => removeCat(ci)} className="text-red-400 hover:text-red-600 flex-shrink-0"><Trash2 size={14} /></button>
          </div>
          <div className="space-y-3 ml-2">
            {(cat.questions || []).map((item, qi) => (
              <div key={item.id || qi} className="border border-gray-200 rounded-lg p-3 bg-white relative">
                <button type="button" onClick={() => removeQ(ci, qi)} className="absolute top-2 right-2 text-red-400 hover:text-red-600"><X size={12} /></button>
                <div className="mb-2">
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Question</label>
                  <TInput value={item.q || ''} onChange={(v) => setQ(ci, qi, 'q', v)} placeholder="e.g. What is the Guard Family Foundation?" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Answer</label>
                  <RichTextEditor value={item.a || ''} onChange={(v) => setQ(ci, qi, 'a', v)} rows={3} />
                </div>
              </div>
            ))}
            <button type="button" onClick={() => addQ(ci)}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-dashed border-gray-300 rounded-lg text-xs text-gray-500 hover:border-[#1A3C2E] hover:text-[#1A3C2E] transition">
              <Plus size={11} /> Add Question
            </button>
          </div>
        </div>
      ))}
      <button type="button" onClick={addCat}
        className="flex items-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-xl text-sm text-gray-500 hover:border-[#1A3C2E] hover:text-[#1A3C2E] transition w-full justify-center">
        <Plus size={14} /> Add FAQ Category
      </button>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN EDITOR COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════
export default function CMSContent({ activeTab = 'site', onTabChange, permissions: permissionsProp }) {
  const { admin } = useAdmin()
  const permissions = permissionsProp ?? admin?.permissions ?? { '*': true }
  const { content, rawRows, loading, loaded, lastUpdated, saveBulk, seedContent, refresh } = useSiteContent()

  const [draft, setDraft]   = useState({})
  const [saving, setSaving] = useState(false)
  const [seeding, setSeeding] = useState(false)
  const [toast, setToast]   = useState(null)
  const [openDropdown, setOpenDropdown] = useState(null)

  // Close any open dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = () => setOpenDropdown(null)
    document.addEventListener('click', handleOutsideClick)
    return () => document.removeEventListener('click', handleOutsideClick)
  }, [])

  // Guard: only initialize draft from content once (on first load).
  // Without this, the 30-second background poll updates `content`, which
  // triggers this effect and wipes any unsaved edits the user has made.
  const draftReady = React.useRef(false)

  useEffect(() => {
    if (!loading && content && !draftReady.current) {
      setDraft(JSON.parse(JSON.stringify(content)))
      draftReady.current = true
    }
  }, [loading, content])

  const set = useCallback((section, key, value) => {
    setDraft((prev) => ({ ...prev, [section]: { ...(prev[section] || {}), [key]: value } }))
  }, [])

  const g = useCallback(
    (section, key, fallback = '') => draft?.[section]?.[key] ?? fallback,
    [draft]
  )

  const showToast = (message, type = 'success') => setToast({ message, type })

  const handleSave = async (...sections) => {
    setSaving(true)
    try {
      const items = []
      for (const sec of sections) {
        const data = draft[sec] || {}
        for (const [key, value] of Object.entries(data)) {
          const row = rawRows.find((r) => r.section === sec && r.key === key)
          items.push({ section: sec, key, value: String(value ?? ''), type: row?.type || 'text' })
        }
      }
      if (!items.length) { showToast('Nothing to save', 'error'); return }
      await saveBulk(items)
      refresh()
      showToast('Changes saved!')
      window.dispatchEvent(new Event('cms-updated'))
      try {
        const bc = new BroadcastChannel('gff-cms-updates')
        bc.postMessage({ action: 'cms-saved', timestamp: Date.now() })
        bc.close()
      } catch {}
      logActivity({
        action: 'cms_save',
        details: `Saved [${sections.join(', ')}] — ${items.length} field(s) updated`,
        user: 'superadmin',
        status: 'success',
      })
    } catch (err) {
      showToast(err.message || 'Save failed', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleRefresh = () => {
    draftReady.current = false   // allow next content update to reset the draft
    refresh()
  }

  const handleSeed = async () => {
    if (!confirm('Reset ALL content to defaults? This will overwrite your changes.')) return
    setSeeding(true)
    try {
      draftReady.current = false   // allow draft reset after seed
      await seedContent()
      showToast('Content reset to defaults.')
    } catch (err) {
      showToast(err.message || 'Seed failed', 'error')
    } finally {
      setSeeding(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <RefreshCw size={28} className="animate-spin text-[#1A3C2E]" />
      </div>
    )
  }

  // ── Sub-tab nav ────────────────────────────────────────────────────────────
  const tabMeta = TAB_META[activeTab] || { title: '', sections: [], previewPath: null }

  return (
    <div>
      {/* ── Sticky header: tab pills + action bar ───────────────────────────── */}
      <div
        className="sticky top-0 z-40 bg-white -mx-6 lg:-mx-8 px-4 lg:px-6"
        style={{ boxShadow: '0 2px 8px 0 rgba(0,0,0,0.08)' }}
      >
        {/* Row 1 — site-wide tabs + utility buttons */}
        <div className="flex flex-wrap items-center gap-1.5 py-2 border-b border-gray-200">
          {/* Utility buttons */}
          <button
            onClick={handleRefresh}
            className="px-2.5 py-1.5 text-xs border border-gray-300 rounded-lg text-gray-500 hover:bg-gray-50 flex items-center gap-1 transition flex-shrink-0"
            title="Discard unsaved edits and reload from database"
          >
            <RefreshCw size={11} /> Refresh
          </button>
          <button
            onClick={handleSeed}
            disabled={seeding}
            className="px-2.5 py-1.5 text-xs border border-gray-300 rounded-lg text-gray-500 hover:bg-gray-50 flex items-center gap-1 transition disabled:opacity-50 flex-shrink-0"
            title="Reset all content to built-in defaults"
          >
            <Database size={11} /> {seeding ? 'Seeding…' : 'Seed Defaults'}
          </button>
          <div className="w-px h-5 bg-gray-200 mx-1 flex-shrink-0" />
          {/* Site-wide tab pills */}
          {SITE_WIDE_TABS.filter((t) => permissions?.[t.key] || permissions['*']).map((tab) => (
            <button
              key={tab.key}
              onClick={() => { setOpenDropdown(null); onTabChange?.(tab.key) }}
              style={{
                background: activeTab === tab.key ? '#1A3C2E' : 'transparent',
                color: activeTab === tab.key ? 'white' : '#374151',
                border: '1px solid',
                borderColor: activeTab === tab.key ? '#1A3C2E' : '#d1d5db',
                borderRadius: 6,
                padding: '4px 10px',
                cursor: 'pointer',
                fontSize: 12,
                fontWeight: activeTab === tab.key ? 600 : 500,
                whiteSpace: 'nowrap',
                transition: 'all 0.15s',
              }}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Row 2 — Home + dropdown page groups */}
        <div className="flex flex-wrap items-center gap-1.5 py-2 border-b border-gray-100">
          {/* Home — single page, no dropdown */}
          {(permissions?.['home'] || permissions['*']) && (
            <button
              onClick={() => { setOpenDropdown(null); onTabChange?.('home') }}
              style={{
                background: activeTab === 'home' ? '#1A3C2E' : 'transparent',
                color: activeTab === 'home' ? 'white' : '#374151',
                border: '1px solid',
                borderColor: activeTab === 'home' ? '#1A3C2E' : '#d1d5db',
                borderRadius: 6,
                padding: '4px 10px',
                cursor: 'pointer',
                fontSize: 12,
                fontWeight: activeTab === 'home' ? 600 : 500,
                whiteSpace: 'nowrap',
                transition: 'all 0.15s',
              }}
            >
              🏠 Home
            </button>
          )}

          {/* Dropdown groups */}
          {CMS_GROUPS.map((group) => {
            const hasPermission = group.items.some(
              (i) => permissions?.[i.key] || permissions['*']
            )
            if (!hasPermission) return null
            return (
              <DropdownGroup
                key={group.label}
                group={{
                  ...group,
                  items: group.items.filter(
                    (i) => permissions?.[i.key] || permissions['*']
                  ),
                }}
                activeTab={activeTab}
                isOpen={openDropdown === group.label}
                onToggle={() =>
                  setOpenDropdown((prev) =>
                    prev === group.label ? null : group.label
                  )
                }
                onSelect={(key) => {
                  setOpenDropdown(null)
                  onTabChange?.(key)
                }}
              />
            )
          })}
        </div>

        {/* Row 2 — active section title + save/preview */}
        <div className="flex items-center justify-between py-2.5 gap-4">
          <div className="min-w-0">
            <p className="text-sm font-bold text-gray-900 truncate">{tabMeta.title}</p>
            {lastUpdated && (
              <p className="text-[11px] text-gray-400 mt-0.5 leading-none">
                Last saved: {new Date(lastUpdated).toLocaleString()}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {tabMeta.previewPath && (
              <button
                onClick={() => {
                  window.open(`${import.meta.env.VITE_APP_URL || 'https://the-guard-family.vercel.app'}${tabMeta.previewPath}?preview=${Date.now()}`, '_blank')
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-300 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition"
              >
                <Eye size={12} /> Preview
              </button>
            )}
            {tabMeta.sections.length > 0 && (
              <button
                onClick={() => handleSave(...tabMeta.sections)}
                disabled={saving}
                className="flex items-center gap-1.5 px-4 py-1.5 bg-[#1A3C2E] text-white rounded-lg text-xs font-semibold hover:bg-[#163827] disabled:opacity-60 transition"
              >
                {saving
                  ? <><RefreshCw size={12} className="animate-spin" /> Saving…</>
                  : <><Save size={12} /> Save Changes</>
                }
              </button>
            )}
          </div>
        </div>
      </div>
      {/* Spacer so first card isn't flush against the sticky bar */}
      <div className="h-5" />

      {/* ── SITE SETTINGS ── */}
      {activeTab === 'site' && (
        <SectionCard title="Site Settings" previewPath="/" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('global')}>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Field label="Site Name"><TInput value={g('global','site_name')} onChange={(v)=>set('global','site_name',v)} /></Field>
              <Field label="Site Tagline"><TInput value={g('global','site_tagline')} onChange={(v)=>set('global','site_tagline',v)} /></Field>
              <CMSImageUpload label="Site Logo" hint="Upload your logo image (PNG/SVG recommended)." value={g('global','logo_url')} onChange={(v)=>set('global','logo_url',v)} />
              <CMSImageUpload label="Favicon" hint="Upload a square icon (PNG/SVG, 32×32 px)." value={g('global','favicon_url')} onChange={(v)=>set('global','favicon_url',v)} />
            </div>
            <div>
              <Field label="Primary Color (Sea Green)"><ColorPicker value={g('global','primary_color','#1A3C2E')} onChange={(v)=>set('global','primary_color',v)} /></Field>
              <Field label="Accent Color (Gold)"><ColorPicker value={g('global','accent_color','#C9974A')} onChange={(v)=>set('global','accent_color',v)} /></Field>
              <Field label="Secondary Color (Orchid)"><ColorPicker value={g('global','secondary_color','#cc60c8')} onChange={(v)=>set('global','secondary_color',v)} /></Field>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-4 mt-2">
            <Field label="Heading Font"><Select value={g('global','heading_font','Libre Baskerville')} onChange={(v)=>set('global','heading_font',v)} options={FONT_OPTIONS} /></Field>
            <Field label="Body Font"><Select value={g('global','body_font','Inter')} onChange={(v)=>set('global','body_font',v)} options={FONT_OPTIONS} /></Field>
            <Field label="Font Size Scale"><Select value={g('global','font_size_scale','medium')} onChange={(v)=>set('global','font_size_scale',v)} options={FONT_SIZE_OPTIONS} /></Field>
          </div>
        </SectionCard>
      )}

      {/* ── NAVBAR ── */}
      {activeTab === 'navbar' && (
        <SectionCard title="Navbar Editor" previewPath="/" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('navbar')}>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Field label="Brand Name"><TInput value={g('navbar','brand_name','THE GUARD FAMILY')} onChange={(v)=>set('navbar','brand_name',v)} /></Field>
              <Field label="Brand Tagline"><TInput value={g('navbar','brand_tagline','Protecting Futures')} onChange={(v)=>set('navbar','brand_tagline',v)} /></Field>
              <CMSImageUpload label="Navbar Logo" hint="Upload your logo image (PNG/SVG recommended). Leave blank to use the default logo." value={g('navbar','logo_url')} onChange={(v)=>set('navbar','logo_url',v)} />
            </div>
            <div>
              <Field label="CTA Button Text"><TInput value={g('navbar','cta_text','Donate')} onChange={(v)=>set('navbar','cta_text',v)} /></Field>
              <Field label="CTA Button Link"><TInput value={g('navbar','cta_link','/donate')} onChange={(v)=>set('navbar','cta_link',v)} /></Field>
            </div>
          </div>
          <div className="mt-3 p-4 bg-blue-50 border border-blue-200 rounded-xl">
            <p className="text-xs text-blue-700 font-semibold">Navigation menu items (About, Programs, etc.)</p>
            <p className="text-xs text-blue-600 mt-1">Edit nav link labels in <code>src/components/Navigation.jsx</code> — the structure is code-defined.</p>
          </div>
        </SectionCard>
      )}

      {/* ── HOME PAGE ── */}
      {activeTab === 'home' && (
        <SectionCard title="Home Page — Hero" previewPath="/" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('hero')}>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Field label="Eyebrow Tagline"><TInput value={g('hero','tagline')} onChange={(v)=>set('hero','tagline',v)} /></Field>
              <Field label="Headline Line 1"><TInput value={g('hero','title1')} onChange={(v)=>set('hero','title1',v)} /></Field>
              <Field label="Headline Line 2 (italic)"><TInput value={g('hero','title2')} onChange={(v)=>set('hero','title2',v)} /></Field>
              <Field label="Headline Line 3"><TInput value={g('hero','title3')} onChange={(v)=>set('hero','title3',v)} /></Field>
              <Field label="Description"><RichTextEditor value={g('hero','description')} onChange={(v)=>set('hero','description',v)} rows={4} /></Field>
              <Field label="CTA 1 Text"><TInput value={g('hero','cta1_text')} onChange={(v)=>set('hero','cta1_text',v)} /></Field>
              <Field label="CTA 1 Link"><TInput value={g('hero','cta1_link')} onChange={(v)=>set('hero','cta1_link',v)} /></Field>
              <Field label="CTA 2 Text"><TInput value={g('hero','cta2_text')} onChange={(v)=>set('hero','cta2_text',v)} /></Field>
              <Field label="CTA 2 Link"><TInput value={g('hero','cta2_link')} onChange={(v)=>set('hero','cta2_link',v)} /></Field>
            </div>
            <div>
              <Field label="Hero Image Gallery" hint="Add up to 6 images. If 2+ are added the homepage shows an auto-playing carousel. Drag thumbnails to reorder.">
                <HeroGalleryEditor value={g('hero','images','')} onChange={(v)=>set('hero','images',v)} />
              </Field>
              <CMSImageUpload label="Fallback / Single Image" hint="Used when the gallery above is empty." value={g('hero','image_url')} onChange={(v)=>set('hero','image_url',v)} />
              <Field label="Foundation Label (below image)"><TInput value={g('hero','foundation_label')} onChange={(v)=>set('hero','foundation_label',v)} /></Field>
              <Field label="Image Subtitle"><TInput value={g('hero','subtitle')} onChange={(v)=>set('hero','subtitle',v)} /></Field>
              <p className="text-sm font-bold text-gray-700 mt-4 mb-3">Stats Bar</p>
              {[1,2,3,4].map((n) => (
                <div key={n} className="grid grid-cols-2 gap-2 mb-2">
                  <div><label className="block text-xs font-semibold text-gray-500 mb-1">Stat {n} Value</label><TInput value={g('hero',`stat${n}_value`)} onChange={(v)=>set('hero',`stat${n}_value`,v)} /></div>
                  <div><label className="block text-xs font-semibold text-gray-500 mb-1">Stat {n} Label</label><TInput value={g('hero',`stat${n}_label`)} onChange={(v)=>set('hero',`stat${n}_label`,v)} /></div>
                </div>
              ))}
            </div>
          </div>
          <hr className="my-5 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-3">Page Background</p>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Background Color" hint="Leave empty to use the default page background.">
              <ColorPicker value={g('hero','bg_color','')} onChange={(v)=>set('hero','bg_color',v)} />
            </Field>
            <div>
              <CMSImageUpload label="Background Image" hint="Full-page background image (optional)." value={g('hero','bg_image','')} onChange={(v)=>set('hero','bg_image',v)} />
              <Field label="Image Overlay Opacity" hint="0 = fully transparent · 1 = fully opaque.">
                <div className="flex items-center gap-3">
                  <input type="range" min="0" max="1" step="0.05"
                    value={parseFloat(g('hero','bg_overlay_opacity','0.4'))}
                    onChange={(e)=>set('hero','bg_overlay_opacity',e.target.value)}
                    className="flex-1 h-2 rounded-lg accent-[#1A3C2E]" />
                  <span className="text-sm font-mono text-gray-600 w-8">{parseFloat(g('hero','bg_overlay_opacity','0.4')).toFixed(2)}</span>
                </div>
              </Field>
            </div>
          </div>
        </SectionCard>
      )}

      {/* ── ABOUT ── */}
      {activeTab === 'about' && (
        <SectionCard title="About Page" previewPath="/our-organisation" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('about')}>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Field label="Section Eyebrow"><TInput value={g('about','section_eye')} onChange={(v)=>set('about','section_eye',v)} /></Field>
              <Field label="Headline Part 1"><TInput value={g('about','title1')} onChange={(v)=>set('about','title1',v)} /></Field>
              <Field label="Headline Part 2 (italic)"><TInput value={g('about','title2')} onChange={(v)=>set('about','title2',v)} /></Field>
              <Field label="Our Story — Paragraph 1"><RichTextEditor value={g('about','description')} onChange={(v)=>set('about','description',v)} rows={5} /></Field>
              <Field label="Our Story — Paragraph 2"><RichTextEditor value={g('about','paragraph2')} onChange={(v)=>set('about','paragraph2',v)} rows={5} /></Field>
              <Field label="Timeline Badge"><TInput value={g('about','timeline')} onChange={(v)=>set('about','timeline',v)} /></Field>
              <Field label="Launch Label"><TInput value={g('about','launch')} onChange={(v)=>set('about','launch',v)} /></Field>
            </div>
            <div>
              <Field label="Mission Statement"><RichTextEditor value={g('about','mission')} onChange={(v)=>set('about','mission',v)} rows={4} /></Field>
              <Field label="Vision Statement"><RichTextEditor value={g('about','vision')} onChange={(v)=>set('about','vision',v)} rows={4} /></Field>
              <p className="text-sm font-bold text-gray-700 mt-4 mb-3">Core Values</p>
              {[1,2,3].map((n)=>(
                <div key={n} className="mb-3 p-3 bg-gray-50 rounded-xl border border-gray-200">
                  <Field label={`Value ${n} Title`}><TInput value={g('about',`value${n}_title`)} onChange={(v)=>set('about',`value${n}_title`,v)} /></Field>
                  <Field label={`Value ${n} Description`}><RichTextEditor value={g('about',`value${n}_desc`)} onChange={(v)=>set('about',`value${n}_desc`,v)} rows={3} /></Field>
                </div>
              ))}
            </div>
          </div>
          <hr className="my-5 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-3">Page Background</p>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Background Color" hint="Leave empty to use the default page background.">
              <ColorPicker value={g('about','bg_color','')} onChange={(v)=>set('about','bg_color',v)} />
            </Field>
            <div>
              <CMSImageUpload label="Background Image" hint="Full-page background image (optional)." value={g('about','bg_image','')} onChange={(v)=>set('about','bg_image',v)} />
              <Field label="Image Overlay Opacity" hint="0 = fully transparent · 1 = fully opaque.">
                <div className="flex items-center gap-3">
                  <input type="range" min="0" max="1" step="0.05"
                    value={parseFloat(g('about','bg_overlay_opacity','0.4'))}
                    onChange={(e)=>set('about','bg_overlay_opacity',e.target.value)}
                    className="flex-1 h-2 rounded-lg accent-[#1A3C2E]" />
                  <span className="text-sm font-mono text-gray-600 w-8">{parseFloat(g('about','bg_overlay_opacity','0.4')).toFixed(2)}</span>
                </div>
              </Field>
            </div>
          </div>
        </SectionCard>
      )}

      {/* ── TEAM ── */}
      {activeTab === 'team' && (
        <SectionCard title="Team Section" previewPath="/team" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('team')}>
          <div className="grid md:grid-cols-2 gap-6 mb-5">
            <div>
              <Field label="Section Eyebrow"><TInput value={g('team','section_eye')} onChange={(v)=>set('team','section_eye',v)} /></Field>
              <Field label="Headline Part 1"><TInput value={g('team','title1')} onChange={(v)=>set('team','title1',v)} /></Field>
              <Field label="Headline Part 2 (italic)"><TInput value={g('team','title2')} onChange={(v)=>set('team','title2',v)} /></Field>
              <Field label="Subtitle / Coming Soon"><TInput value={g('team','coming_soon')} onChange={(v)=>set('team','coming_soon',v)} /></Field>
            </div>
            <div>
              <Field label="Join CTA Title"><TInput value={g('team','join_title')} onChange={(v)=>set('team','join_title',v)} /></Field>
              <Field label="Join CTA Description"><RichTextEditor value={g('team','join_desc')} onChange={(v)=>set('team','join_desc',v)} rows={3}/></Field>
            </div>
          </div>
          <hr className="my-4 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-4">Team Members</p>
          <ArrayEditor
            value={g('team','members','[]')}
            onChange={(v)=>set('team','members',v)}
            addLabel="Add Team Member"
            fields={[
              {key:'name',label:'Full Name'},
              {key:'role',label:'Role / Title'},
              {key:'initials',label:'Initials (2 letters)'},
              {key:'avatar_url',label:'Photo',type:'image'},
              {key:'bio',label:'Bio',type:'richtext'},
              {key:'linkedin',label:'LinkedIn URL (optional)'},
            ]}
          />
          <hr className="my-5 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-3">Page Background</p>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Background Color" hint="Leave empty to use the default page background.">
              <ColorPicker value={g('team','bg_color','')} onChange={(v)=>set('team','bg_color',v)} />
            </Field>
            <div>
              <CMSImageUpload label="Background Image" hint="Full-page background image (optional)." value={g('team','bg_image','')} onChange={(v)=>set('team','bg_image',v)} />
              <Field label="Image Overlay Opacity" hint="0 = fully transparent · 1 = fully opaque.">
                <div className="flex items-center gap-3">
                  <input type="range" min="0" max="1" step="0.05"
                    value={parseFloat(g('team','bg_overlay_opacity','0.4'))}
                    onChange={(e)=>set('team','bg_overlay_opacity',e.target.value)}
                    className="flex-1 h-2 rounded-lg accent-[#1A3C2E]" />
                  <span className="text-sm font-mono text-gray-600 w-8">{parseFloat(g('team','bg_overlay_opacity','0.4')).toFixed(2)}</span>
                </div>
              </Field>
            </div>
          </div>
        </SectionCard>
      )}

      {/* ── PROGRAMS ── */}
      {activeTab === 'programs' && (
        <>
        <SectionCard title="Programs — What We Do" previewPath="/our-organisation" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('programs', 'projects')}>
          <div className="grid md:grid-cols-2 gap-4 mb-5">
            <Field label="Section Eyebrow"><TInput value={g('programs','section_eye')} onChange={(v)=>set('programs','section_eye',v)} /></Field>
            <Field label="Headline Part 1"><TInput value={g('programs','title1')} onChange={(v)=>set('programs','title1',v)} /></Field>
            <Field label="Headline Part 2 (italic)"><TInput value={g('programs','title2')} onChange={(v)=>set('programs','title2',v)} /></Field>
          </div>
          <hr className="my-4 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-4">Program Cards</p>
          <ArrayEditor
            value={g('programs','cards','[]')}
            onChange={(v)=>set('programs','cards',v)}
            addLabel="Add Program"
            fields={[
              {key:'icon',label:'Icon (emoji, e.g. 🎓)'},
              {key:'number',label:'Number (e.g. 01)'},
              {key:'title',label:'Program Title'},
              {key:'image_url',label:'Program Image (optional)',type:'image'},
              {key:'description',label:'Description',type:'richtext'},
              {key:'link',label:'Link (optional)'},
            ]}
          />
          <hr className="my-5 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-3">Page Background</p>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Background Color" hint="Leave empty to use the default page background.">
              <ColorPicker value={g('programs','bg_color','')} onChange={(v)=>set('programs','bg_color',v)} />
            </Field>
            <div>
              <CMSImageUpload label="Background Image" hint="Full-page background image (optional)." value={g('programs','bg_image','')} onChange={(v)=>set('programs','bg_image',v)} />
              <Field label="Image Overlay Opacity" hint="0 = fully transparent · 1 = fully opaque.">
                <div className="flex items-center gap-3">
                  <input type="range" min="0" max="1" step="0.05"
                    value={parseFloat(g('programs','bg_overlay_opacity','0.4'))}
                    onChange={(e)=>set('programs','bg_overlay_opacity',e.target.value)}
                    className="flex-1 h-2 rounded-lg accent-[#1A3C2E]" />
                  <span className="text-sm font-mono text-gray-600 w-8">{parseFloat(g('programs','bg_overlay_opacity','0.4')).toFixed(2)}</span>
                </div>
              </Field>
            </div>
          </div>
        </SectionCard>

        {/* Projects sub-card */}
        <SectionCard title="Our Projects (/projects page)" previewPath="/projects" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('programs', 'projects')}>
          <div className="grid md:grid-cols-2 gap-4 mb-5">
            <Field label="Section Eyebrow"><TInput value={g('projects','section_eye')} onChange={(v)=>set('projects','section_eye',v)} /></Field>
            <Field label="Headline Part 1"><TInput value={g('projects','title1')} onChange={(v)=>set('projects','title1',v)} /></Field>
            <Field label="Headline Part 2 (italic)"><TInput value={g('projects','title2')} onChange={(v)=>set('projects','title2',v)} /></Field>
            <Field label="Description"><RichTextEditor value={g('projects','description')} onChange={(v)=>set('projects','description',v)} rows={2}/></Field>
          </div>
          <hr className="my-4 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-4">Projects <span className="text-xs font-normal text-gray-400 ml-1">— Drag to reorder · Hover row to see Edit / Delete</span></p>
          <ProjectsEditor
            value={g('programs','projects','')}
            onChange={(v) => set('programs','projects',v)}
          />
          <hr className="my-5 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-3">Page Background</p>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Background Color" hint="Leave empty to use the default page background.">
              <ColorPicker value={g('projects','bg_color','')} onChange={(v)=>set('projects','bg_color',v)} />
            </Field>
            <div>
              <CMSImageUpload label="Background Image" hint="Full-page background image (optional)." value={g('projects','bg_image','')} onChange={(v)=>set('projects','bg_image',v)} />
              <Field label="Image Overlay Opacity" hint="0 = fully transparent · 1 = fully opaque.">
                <div className="flex items-center gap-3">
                  <input type="range" min="0" max="1" step="0.05"
                    value={parseFloat(g('projects','bg_overlay_opacity','0.4'))}
                    onChange={(e)=>set('projects','bg_overlay_opacity',e.target.value)}
                    className="flex-1 h-2 rounded-lg accent-[#1A3C2E]" />
                  <span className="text-sm font-mono text-gray-600 w-8">{parseFloat(g('projects','bg_overlay_opacity','0.4')).toFixed(2)}</span>
                </div>
              </Field>
            </div>
          </div>
        </SectionCard>

        {/* Projects CTA card */}
        <SectionCard title="Projects Page — Bottom CTA" previewPath="/projects" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('projects')}>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <Field label="Headline Part 1"><TInput value={g('projects','cta_title1')} onChange={(v)=>set('projects','cta_title1',v)} placeholder="e.g. Be Part of" /></Field>
            <Field label="Headline Part 2 (italic)"><TInput value={g('projects','cta_title2')} onChange={(v)=>set('projects','cta_title2',v)} placeholder="e.g. Something Great" /></Field>
            <Field label="Headline Part 3"><TInput value={g('projects','cta_title3')} onChange={(v)=>set('projects','cta_title3',v)} placeholder="(optional suffix)" /></Field>
            <Field label="Description"><RichTextEditor value={g('projects','cta_desc')} onChange={(v)=>set('projects','cta_desc',v)} rows={2}/></Field>
            <Field label="Donate Button Text"><TInput value={g('projects','cta_donate')} onChange={(v)=>set('projects','cta_donate',v)} placeholder="e.g. Donate Now" /></Field>
            <Field label="Partner Button Text"><TInput value={g('projects','cta_partner')} onChange={(v)=>set('projects','cta_partner',v)} placeholder="e.g. Partner With Us" /></Field>
          </div>
          <hr className="my-4 border-gray-200" />
          <Field label="CTA Background Color" hint="Leave empty for default thistle/cream background.">
            <ColorPicker value={g('projects','cta_bg_color','')} onChange={(v)=>set('projects','cta_bg_color',v)} />
          </Field>
        </SectionCard>
        </>
      )}

      {/* ── PROJECTS PAGE ── */}
      {activeTab === 'projects' && (
        <SectionCard title="Projects Page" previewPath="/projects" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('projects')}>
          <div className="grid md:grid-cols-2 gap-4 mb-5">
            <Field label="Hero Eyebrow"><TInput value={g('projects','eyebrow')} onChange={(v)=>set('projects','eyebrow',v)} placeholder="e.g. Our Work" /></Field>
            <Field label="Hero Headline Part 1"><TInput value={g('projects','headline1')} onChange={(v)=>set('projects','headline1',v)} placeholder="Our" /></Field>
            <Field label="Hero Headline Part 2 (italic)"><TInput value={g('projects','headline2')} onChange={(v)=>set('projects','headline2',v)} placeholder="Projects" /></Field>
            <Field label="Hero Subtitle"><RichTextEditor value={g('projects','subtitle')} onChange={(v)=>set('projects','subtitle',v)} rows={2}/></Field>
          </div>
          <hr className="my-4 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-4">Project Cards <span className="text-xs font-normal text-gray-400">(add/delete/reorder)</span></p>
          <ProjectsEditor
            value={g('projects','cards','')}
            onChange={(v)=>set('projects','cards',v)}
          />
          <hr className="my-4 border-gray-200" />
          <Field label="Bottom CTA Headline"><TInput value={g('projects','cta_headline')} onChange={(v)=>set('projects','cta_headline',v)} placeholder="Get Involved" /></Field>
          <Field label="Bottom CTA Subtext"><RichTextEditor value={g('projects','cta_subtext')} onChange={(v)=>set('projects','cta_subtext',v)} rows={2}/></Field>
          <Field label="Bottom CTA Button Text"><TInput value={g('projects','cta_btn_text')} onChange={(v)=>set('projects','cta_btn_text',v)} placeholder="Donate" /></Field>
          <Field label="Bottom CTA Button Link"><TInput value={g('projects','cta_btn_link')} onChange={(v)=>set('projects','cta_btn_link',v)} placeholder="/donate" /></Field>
          <hr className="my-5 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-3">Page Backgrounds</p>
          <div className="grid md:grid-cols-3 gap-4">
            <Field label="Top Section BG Color">
              <ColorPicker value={g('projects','top_bg_color')} onChange={(v)=>set('projects','top_bg_color',v)} />
            </Field>
            <Field label="Cards Section BG Color">
              <ColorPicker value={g('projects','cards_bg_color')} onChange={(v)=>set('projects','cards_bg_color',v)} />
            </Field>
            <Field label="Bottom CTA BG Color">
              <ColorPicker value={g('projects','cta_bg_color')} onChange={(v)=>set('projects','cta_bg_color',v)} />
            </Field>
          </div>
        </SectionCard>
      )}

      {/* ── OUR ORGANISATION ── */}
      {activeTab === 'organisation' && (
        <SectionCard title="Our Organisation Page" previewPath="/our-organisation" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('organisation')}>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <Field label="Hero Eyebrow"><TInput value={g('organisation','hero_eyebrow')} onChange={(v)=>set('organisation','hero_eyebrow',v)} /></Field>
            <Field label="Hero Headline"><TInput value={g('organisation','hero_headline')} onChange={(v)=>set('organisation','hero_headline',v)} /></Field>
            <Field label="Hero Subtitle"><RichTextEditor value={g('organisation','hero_subtitle')} onChange={(v)=>set('organisation','hero_subtitle',v)} rows={2}/></Field>
          </div>
          <hr className="my-4 border-gray-200" />
          <Field label="Mission Eyebrow"><TInput value={g('organisation','mission_eyebrow')} onChange={(v)=>set('organisation','mission_eyebrow',v)} /></Field>
          <Field label="Mission Headline"><TInput value={g('organisation','mission_headline')} onChange={(v)=>set('organisation','mission_headline',v)} /></Field>
          <Field label="Mission Body"><RichTextEditor value={g('organisation','mission_body')} onChange={(v)=>set('organisation','mission_body',v)} rows={4} /></Field>
          <Field label="Mission Image"><CMSImageUpload value={g('organisation','mission_image')} onChange={(v)=>set('organisation','mission_image',v)} /></Field>
          <hr className="my-4 border-gray-200" />
          <Field label="Vision Eyebrow"><TInput value={g('organisation','vision_eyebrow')} onChange={(v)=>set('organisation','vision_eyebrow',v)} /></Field>
          <Field label="Vision Headline"><TInput value={g('organisation','vision_headline')} onChange={(v)=>set('organisation','vision_headline',v)} /></Field>
          <Field label="Vision Body"><RichTextEditor value={g('organisation','vision_body')} onChange={(v)=>set('organisation','vision_body',v)} rows={4} /></Field>
          <Field label="Vision Image"><CMSImageUpload value={g('organisation','vision_image')} onChange={(v)=>set('organisation','vision_image',v)} /></Field>
          <hr className="my-4 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-4">Values Cards</p>
          <ArrayEditor
            value={g('organisation','values','[]')}
            onChange={(v)=>set('organisation','values',v)}
            addLabel="Add Value"
            fields={[
              {key:'icon',label:'Icon/Emoji',type:'text'},
              {key:'title',label:'Title'},
              {key:'description',label:'Description',type:'richtext'}
            ]}
          />
          <hr className="my-4 border-gray-200" />
          <Field label="Story Headline"><TInput value={g('organisation','story_headline')} onChange={(v)=>set('organisation','story_headline',v)} /></Field>
          <Field label="Story Body"><RichTextEditor value={g('organisation','story_body')} onChange={(v)=>set('organisation','story_body',v)} rows={6} /></Field>
          <p className="text-sm font-bold text-gray-700 mb-4 mt-6">Timeline Items</p>
          <ArrayEditor
            value={g('organisation','timeline','[]')}
            onChange={(v)=>set('organisation','timeline',v)}
            addLabel="Add Timeline Item"
            fields={[
              {key:'year',label:'Year'},
              {key:'event',label:'Event'},
              {key:'description',label:'Description',type:'richtext'}
            ]}
          />
          <hr className="my-4 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-4">Stats</p>
          <ArrayEditor
            value={g('organisation','stats','[]')}
            onChange={(v)=>set('organisation','stats',v)}
            addLabel="Add Stat"
            fields={[
              {key:'number',label:'Number'},
              {key:'label',label:'Label'}
            ]}
          />
          <hr className="my-4 border-gray-200" />
          <Field label="Bottom CTA Headline"><TInput value={g('organisation','cta_headline')} onChange={(v)=>set('organisation','cta_headline',v)} /></Field>
          <Field label="Bottom CTA Subtext"><RichTextEditor value={g('organisation','cta_subtext')} onChange={(v)=>set('organisation','cta_subtext',v)} rows={2}/></Field>
          <Field label="CTA Button Text"><TInput value={g('organisation','cta_btn_text')} onChange={(v)=>set('organisation','cta_btn_text',v)} /></Field>
          <Field label="CTA Button Link"><TInput value={g('organisation','cta_btn_link')} onChange={(v)=>set('organisation','cta_btn_link',v)} /></Field>
          <hr className="my-5 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-3">Section Background Colors</p>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Hero BG Color"><ColorPicker value={g('organisation','hero_bg_color')} onChange={(v)=>set('organisation','hero_bg_color',v)} /></Field>
            <Field label="Mission BG Color"><ColorPicker value={g('organisation','mission_bg_color')} onChange={(v)=>set('organisation','mission_bg_color',v)} /></Field>
            <Field label="Vision BG Color"><ColorPicker value={g('organisation','vision_bg_color')} onChange={(v)=>set('organisation','vision_bg_color',v)} /></Field>
            <Field label="Values BG Color"><ColorPicker value={g('organisation','values_bg_color')} onChange={(v)=>set('organisation','values_bg_color',v)} /></Field>
            <Field label="Story BG Color"><ColorPicker value={g('organisation','story_bg_color')} onChange={(v)=>set('organisation','story_bg_color',v)} /></Field>
            <Field label="Stats BG Color"><ColorPicker value={g('organisation','stats_bg_color')} onChange={(v)=>set('organisation','stats_bg_color',v)} /></Field>
            <Field label="CTA BG Color"><ColorPicker value={g('organisation','cta_bg_color')} onChange={(v)=>set('organisation','cta_bg_color',v)} /></Field>
          </div>
        </SectionCard>
      )}

      {/* ── SCHOLARSHIP ── */}
      {activeTab === 'scholarship' && (
        <SectionCard title="Scholarship Page" previewPath="/scholarships" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('scholarship')}>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <Field label="Hero Eyebrow"><TInput value={g('scholarship','hero_eyebrow')} onChange={(v)=>set('scholarship','hero_eyebrow',v)} /></Field>
            <Field label="Hero Headline"><TInput value={g('scholarship','hero_headline')} onChange={(v)=>set('scholarship','hero_headline',v)} /></Field>
            <Field label="Hero Subtitle"><RichTextEditor value={g('scholarship','hero_subtitle')} onChange={(v)=>set('scholarship','hero_subtitle',v)} rows={2}/></Field>
          </div>
          <hr className="my-4 border-gray-200" />
          <Field label="Intro Headline"><TInput value={g('scholarship','intro_headline')} onChange={(v)=>set('scholarship','intro_headline',v)} /></Field>
          <Field label="Intro Body"><RichTextEditor value={g('scholarship','intro_body')} onChange={(v)=>set('scholarship','intro_body',v)} rows={4} /></Field>
          <hr className="my-4 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-4">How It Works Steps</p>
          <ArrayEditor
            value={g('scholarship','steps','[]')}
            onChange={(v)=>set('scholarship','steps',v)}
            addLabel="Add Step"
            fields={[
              {key:'number',label:'Step Number (e.g. 01)'},
              {key:'title',label:'Title'},
              {key:'description',label:'Description',type:'richtext'},
              {key:'icon',label:'Icon (emoji)',type:'text'}
            ]}
          />
          <hr className="my-4 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-4">Eligibility Requirements</p>
          <ArrayEditor
            value={g('scholarship','requirements','[]')}
            onChange={(v)=>set('scholarship','requirements',v)}
            addLabel="Add Requirement"
            fields={[
              {key:'text',label:'Requirement Text',type:'richtext'}
            ]}
          />
          <hr className="my-4 border-gray-200" />
          <Field label="Application Process Headline"><TInput value={g('scholarship','process_headline')} onChange={(v)=>set('scholarship','process_headline',v)} /></Field>
          <Field label="Application Steps JSON"><TArea value={g('scholarship','process_steps')} onChange={(v)=>set('scholarship','process_steps',v)} rows={3} placeholder='[{"step":"1. Check eligibility","details":"..."}]' /></Field>
          <Field label="Deadlines Text"><RichTextEditor value={g('scholarship','deadlines')} onChange={(v)=>set('scholarship','deadlines',v)} rows={2}/></Field>
          <Field label="Application Link"><TInput value={g('scholarship','apply_link')} onChange={(v)=>set('scholarship','apply_link',v)} /></Field>
          <hr className="my-4 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-4">Available Scholarships</p>
          <ArrayEditor
            value={g('scholarship','scholarships','[]')}
            onChange={(v)=>set('scholarship','scholarships',v)}
            addLabel="Add Scholarship"
            fields={[
              {key:'name',label:'Name'},
              {key:'provider',label:'Provider'},
              {key:'amount',label:'Amount'},
              {key:'deadline',label:'Deadline'},
              {key:'description',label:'Description',type:'richtext'},
              {key:'apply_link',label:'Apply Link'}
            ]}
          />
          <hr className="my-4 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-4">Testimonials</p>
          <ArrayEditor
            value={g('scholarship','testimonials','[]')}
            onChange={(v)=>set('scholarship','testimonials',v)}
            addLabel="Add Testimonial"
            fields={[
              {key:'quote',label:'Quote',type:'richtext'},
              {key:'name',label:'Name'},
              {key:'photo',label:'Photo URL',type:'image'},
              {key:'year',label:'Year'}
            ]}
          />
          <hr className="my-4 border-gray-200" />
          <Field label="Bottom CTA Headline"><TInput value={g('scholarship','cta_headline')} onChange={(v)=>set('scholarship','cta_headline',v)} /></Field>
          <Field label="Bottom CTA Subtext"><RichTextEditor value={g('scholarship','cta_subtext')} onChange={(v)=>set('scholarship','cta_subtext',v)} rows={2}/></Field>
          <Field label="CTA Button Text"><TInput value={g('scholarship','cta_btn_text')} onChange={(v)=>set('scholarship','cta_btn_text',v)} /></Field>
          <Field label="CTA Button Link"><TInput value={g('scholarship','cta_btn_link')} onChange={(v)=>set('scholarship','cta_btn_link',v)} /></Field>
          <hr className="my-5 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-3">Section Background Colors</p>
          <div className="grid md:grid-cols-3 gap-4">
            <Field label="Hero BG"><ColorPicker value={g('scholarship','hero_bg_color')} onChange={(v)=>set('scholarship','hero_bg_color',v)} /></Field>
            <Field label="Intro BG"><ColorPicker value={g('scholarship','intro_bg_color')} onChange={(v)=>set('scholarship','intro_bg_color',v)} /></Field>
            <Field label="How It Works BG"><ColorPicker value={g('scholarship','how_bg_color')} onChange={(v)=>set('scholarship','how_bg_color',v)} /></Field>
            <Field label="Eligibility BG"><ColorPicker value={g('scholarship','eligibility_bg_color')} onChange={(v)=>set('scholarship','eligibility_bg_color',v)} /></Field>
            <Field label="Process BG"><ColorPicker value={g('scholarship','process_bg_color')} onChange={(v)=>set('scholarship','process_bg_color',v)} /></Field>
            <Field label="Scholarships BG"><ColorPicker value={g('scholarship','scholarships_bg_color')} onChange={(v)=>set('scholarship','scholarships_bg_color',v)} /></Field>
            <Field label="Testimonials BG"><ColorPicker value={g('scholarship','testimonials_bg_color')} onChange={(v)=>set('scholarship','testimonials_bg_color',v)} /></Field>
            <Field label="CTA BG"><ColorPicker value={g('scholarship','cta_bg_color')} onChange={(v)=>set('scholarship','cta_bg_color',v)} /></Field>
          </div>
        </SectionCard>
      )}

      {/* ── IMPACT ── */}
      {activeTab === 'impact' && (
        <SectionCard title="Impact Section" previewPath="/impact-stories" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('impact')}>
          <div className="grid md:grid-cols-2 gap-6 mb-4">
            <div>
              <Field label="Section Eyebrow"><TInput value={g('impact','section_eye')} onChange={(v)=>set('impact','section_eye',v)} /></Field>
              <Field label="Headline Part 1"><TInput value={g('impact','title1')} onChange={(v)=>set('impact','title1',v)} /></Field>
              <Field label="Headline Part 2 (italic)"><TInput value={g('impact','title2')} onChange={(v)=>set('impact','title2',v)} /></Field>
              <Field label="Quote"><RichTextEditor value={g('impact','quote')} onChange={(v)=>set('impact','quote',v)} rows={4} /></Field>
              <Field label="Quote Attribution"><TInput value={g('impact','quote_author')} onChange={(v)=>set('impact','quote_author',v)} /></Field>
            </div>
            <div>
              <p className="text-sm font-bold text-gray-700 mb-3">Impact Stats</p>
              {[1,2,3,4].map((n)=>(
                <div key={n} className="grid grid-cols-2 gap-2 mb-2">
                  <div><label className="block text-xs font-semibold text-gray-500 mb-1">Stat {n} Value</label><TInput value={g('impact',`stat${n}_value`)} onChange={(v)=>set('impact',`stat${n}_value`,v)} /></div>
                  <div><label className="block text-xs font-semibold text-gray-500 mb-1">Stat {n} Label</label><TInput value={g('impact',`stat${n}_label`)} onChange={(v)=>set('impact',`stat${n}_label`,v)} /></div>
                </div>
              ))}
            </div>
          </div>
          <hr className="my-4 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-4">Impact Stories</p>
          <ArrayEditor
            value={g('impact','stories','[]')}
            onChange={(v)=>set('impact','stories',v)}
            addLabel="Add Story"
            fields={[
              {key:'icon',label:'Icon (emoji, e.g. 🌱)'},
              {key:'type',label:'Category (e.g. EDUCATION)'},
              {key:'title',label:'Story Title'},
              {key:'image_url',label:'Story Image (optional)',type:'image'},
              {key:'description',label:'Story Text',type:'richtext'},
            ]}
          />
          <hr className="my-5 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-3">Page Background</p>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Background Color" hint="Leave empty to use the default page background.">
              <ColorPicker value={g('impact','bg_color','')} onChange={(v)=>set('impact','bg_color',v)} />
            </Field>
            <div>
              <CMSImageUpload label="Background Image" hint="Full-page background image (optional)." value={g('impact','bg_image','')} onChange={(v)=>set('impact','bg_image',v)} />
              <Field label="Image Overlay Opacity" hint="0 = fully transparent · 1 = fully opaque.">
                <div className="flex items-center gap-3">
                  <input type="range" min="0" max="1" step="0.05"
                    value={parseFloat(g('impact','bg_overlay_opacity','0.4'))}
                    onChange={(e)=>set('impact','bg_overlay_opacity',e.target.value)}
                    className="flex-1 h-2 rounded-lg accent-[#1A3C2E]" />
                  <span className="text-sm font-mono text-gray-600 w-8">{parseFloat(g('impact','bg_overlay_opacity','0.4')).toFixed(2)}</span>
                </div>
              </Field>
            </div>
          </div>
        </SectionCard>
      )}

      {/* ── GET INVOLVED ── */}
      {activeTab === 'involved' && (
        <>
          <SectionCard title="Volunteer Section" previewPath="/volunteer" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('volunteer')}>
            <div className="grid md:grid-cols-2 gap-6 mb-4">
              <div>
                <Field label="Section Eyebrow"><TInput value={g('volunteer','section_eye')} onChange={(v)=>set('volunteer','section_eye',v)} /></Field>
                <Field label="Headline Part 1"><TInput value={g('volunteer','title1')} onChange={(v)=>set('volunteer','title1',v)} /></Field>
                <Field label="Headline Part 2 (italic)"><TInput value={g('volunteer','title2')} onChange={(v)=>set('volunteer','title2',v)} /></Field>
                <Field label="Description"><RichTextEditor value={g('volunteer','description')} onChange={(v)=>set('volunteer','description',v)} rows={4} /></Field>
              </div>
            </div>
            <hr className="my-4 border-gray-200" />
            <p className="text-sm font-bold text-gray-700 mb-3">Roles Section Headings</p>
            <div className="grid md:grid-cols-2 gap-4 mb-2">
              <Field label="Roles Section Eyebrow"><TInput value={g('volunteer','roles_section_eye','OUR VOLUNTEER ROLES')} onChange={(v)=>set('volunteer','roles_section_eye',v)} /></Field>
              <Field label="Roles Headline Part 1"><TInput value={g('volunteer','roles_title1','Ways you can')} onChange={(v)=>set('volunteer','roles_title1',v)} /></Field>
              <Field label="Roles Headline Part 2 (italic)"><TInput value={g('volunteer','roles_title2','make a difference.')} onChange={(v)=>set('volunteer','roles_title2',v)} /></Field>
              <Field label="Roles Section Description"><RichTextEditor value={g('volunteer','roles_desc','')} onChange={(v)=>set('volunteer','roles_desc',v)} rows={2}/></Field>
            </div>
            <p className="text-sm font-bold text-gray-700 mb-4">Volunteer Roles</p>
            <ArrayEditor
              value={g('volunteer','roles','[]')}
              onChange={(v)=>set('volunteer','roles',v)}
              addLabel="Add Role"
              fields={[
                {key:'title',label:'Role Title'},
                {key:'commitment',label:'Time Commitment'},
                {key:'skills',label:'Skills Needed'},
                {key:'description',label:'Description',type:'richtext'},
              ]}
            />
            <hr className="my-4 border-gray-200" />
            <p className="text-sm font-bold text-gray-700 mb-3">Application Form Headings</p>
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="Apply Section Eyebrow"><TInput value={g('volunteer','apply_section_eye','APPLY NOW')} onChange={(v)=>set('volunteer','apply_section_eye',v)} /></Field>
              <Field label="Apply Headline Part 1"><TInput value={g('volunteer','apply_title1','Ready to')} onChange={(v)=>set('volunteer','apply_title1',v)} /></Field>
              <Field label="Apply Headline Part 2 (italic)"><TInput value={g('volunteer','apply_title2','join us?')} onChange={(v)=>set('volunteer','apply_title2',v)} /></Field>
              <Field label="Apply Section Description"><RichTextEditor value={g('volunteer','apply_desc','')} onChange={(v)=>set('volunteer','apply_desc',v)} rows={2}/></Field>
            </div>
            <hr className="my-5 border-gray-200" />
            <p className="text-sm font-bold text-gray-700 mb-3">Page Background</p>
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="Background Color" hint="Leave empty to use the default page background.">
                <ColorPicker value={g('volunteer','bg_color','')} onChange={(v)=>set('volunteer','bg_color',v)} />
              </Field>
              <div>
                <CMSImageUpload label="Background Image" hint="Full-page background image (optional)." value={g('volunteer','bg_image','')} onChange={(v)=>set('volunteer','bg_image',v)} />
                <Field label="Image Overlay Opacity" hint="0 = fully transparent · 1 = fully opaque.">
                  <div className="flex items-center gap-3">
                    <input type="range" min="0" max="1" step="0.05"
                      value={parseFloat(g('volunteer','bg_overlay_opacity','0.4'))}
                      onChange={(e)=>set('volunteer','bg_overlay_opacity',e.target.value)}
                      className="flex-1 h-2 rounded-lg accent-[#1A3C2E]" />
                    <span className="text-sm font-mono text-gray-600 w-8">{parseFloat(g('volunteer','bg_overlay_opacity','0.4')).toFixed(2)}</span>
                  </div>
                </Field>
              </div>
            </div>
          </SectionCard>
          <SectionCard title="Donate Section" previewPath="/donate" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('donate')}>
            <div className="grid md:grid-cols-2 gap-6 mb-4">
              <div>
                <Field label="Section Eyebrow"><TInput value={g('donate','section_eye')} onChange={(v)=>set('donate','section_eye',v)} /></Field>
                <Field label="Headline Part 1"><TInput value={g('donate','title1')} onChange={(v)=>set('donate','title1',v)} /></Field>
                <Field label="Headline Part 2 (italic)"><TInput value={g('donate','title2')} onChange={(v)=>set('donate','title2',v)} /></Field>
                <Field label="Description"><RichTextEditor value={g('donate','description')} onChange={(v)=>set('donate','description',v)} rows={4} /></Field>
              </div>
              <div>
                <Field label="MTN MoMo Number"><TInput value={g('donate','momo_number')} onChange={(v)=>set('donate','momo_number',v)} /></Field>
                <Field label="Bank Name (optional)"><TInput value={g('donate','bank_name')} onChange={(v)=>set('donate','bank_name',v)} /></Field>
                <Field label="Bank Account (optional)"><TInput value={g('donate','bank_account')} onChange={(v)=>set('donate','bank_account',v)} /></Field>
              </div>
            </div>
            <p className="text-sm font-bold text-gray-700 mb-4">Donation Impact Stats</p>
            <ArrayEditor
              value={g('donate','impact_stats','[]')}
              onChange={(v)=>set('donate','impact_stats',v)}
              addLabel="Add Impact Stat"
              fields={[
                {key:'value',label:'Amount (e.g. 5,000 RWF)'},
                {key:'label',label:'What it funds',type:'textarea'},
              ]}
            />
            <hr className="my-5 border-gray-200" />
            <p className="text-sm font-bold text-gray-700 mb-3">Page Background</p>
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="Background Color"><ColorPicker value={g('donate','bg_color','')} onChange={(v)=>set('donate','bg_color',v)} /></Field>
              <div>
                <CMSImageUpload label="Background Image" value={g('donate','bg_image','')} onChange={(v)=>set('donate','bg_image',v)} />
                <Field label="Image Overlay Opacity" hint="0 = fully transparent · 1 = fully opaque.">
                  <div className="flex items-center gap-3">
                    <input type="range" min="0" max="1" step="0.05"
                      value={parseFloat(g('donate','bg_overlay_opacity','0.4'))}
                      onChange={(e)=>set('donate','bg_overlay_opacity',e.target.value)}
                      className="flex-1 h-2 rounded-lg accent-[#1A3C2E]" />
                    <span className="text-sm font-mono text-gray-600 w-8">{parseFloat(g('donate','bg_overlay_opacity','0.4')).toFixed(2)}</span>
                  </div>
                </Field>
              </div>
            </div>
          </SectionCard>
        </>
      )}

      {/* ── CONTACT ── */}
      {activeTab === 'contact' && (
        <SectionCard title="Contact Page" previewPath="/contact" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('contact')}>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Field label="Email Address"><TInput value={g('contact','email')} onChange={(v)=>set('contact','email',v)} /></Field>
              <Field label="Phone Number"><TInput value={g('contact','phone')} onChange={(v)=>set('contact','phone',v)} /></Field>
              <Field label="WhatsApp Number" hint="Include country code, no spaces (e.g. +250792048080)."><TInput value={g('contact','whatsapp')} onChange={(v)=>set('contact','whatsapp',v)} /></Field>
              <Field label="Address"><TInput value={g('contact','address')} onChange={(v)=>set('contact','address',v)} /></Field>
              <Field label="Response Time"><TInput value={g('contact','response_time')} onChange={(v)=>set('contact','response_time',v)} /></Field>
            </div>
            <div>
              <Field label="Map Latitude" hint="e.g. -1.9441 for Kigali."><TInput value={g('contact','map_lat')} onChange={(v)=>set('contact','map_lat',v)} /></Field>
              <Field label="Map Longitude"><TInput value={g('contact','map_lng')} onChange={(v)=>set('contact','map_lng',v)} /></Field>
              <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-xl">
                <p className="text-xs font-semibold text-gray-600 mb-1">Live preview</p>
                <p className="text-sm text-gray-800">{g('contact','email','theguardfamilyf@gmail.com')}</p>
                <p className="text-sm text-gray-800">{g('contact','phone','+250 792 048 080')}</p>
                <p className="text-sm text-gray-800">{g('contact','address','Kigali, Rwanda')}</p>
              </div>
            </div>
          </div>
          <hr className="my-5 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-3">Page Background</p>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Background Color" hint="Leave empty to use the default page background.">
              <ColorPicker value={g('contact','bg_color','')} onChange={(v)=>set('contact','bg_color',v)} />
            </Field>
            <div>
              <CMSImageUpload label="Background Image" hint="Full-page background image (optional)." value={g('contact','bg_image','')} onChange={(v)=>set('contact','bg_image',v)} />
              <Field label="Image Overlay Opacity" hint="0 = fully transparent · 1 = fully opaque.">
                <div className="flex items-center gap-3">
                  <input type="range" min="0" max="1" step="0.05"
                    value={parseFloat(g('contact','bg_overlay_opacity','0.4'))}
                    onChange={(e)=>set('contact','bg_overlay_opacity',e.target.value)}
                    className="flex-1 h-2 rounded-lg accent-[#1A3C2E]" />
                  <span className="text-sm font-mono text-gray-600 w-8">{parseFloat(g('contact','bg_overlay_opacity','0.4')).toFixed(2)}</span>
                </div>
              </Field>
            </div>
          </div>
        </SectionCard>
      )}

      {/* ── FOOTER ── */}
      {activeTab === 'footer' && (
        <SectionCard title="Footer Editor" previewPath="/" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('footer')}>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Field label="Footer Tagline"><RichTextEditor value={g('footer','tagline')} onChange={(v)=>set('footer','tagline',v)} rows={4} /></Field>
              <Field label="Copyright Text"><TInput value={g('footer','copyright')} onChange={(v)=>set('footer','copyright',v)} /></Field>
              <Field label="Made With Text"><TInput value={g('footer','made_with')} onChange={(v)=>set('footer','made_with',v)} /></Field>
            </div>
            <div>
              <p className="text-sm font-bold text-gray-700 mb-3">Social Media URLs</p>
              {[
                ['facebook_url','Facebook'],['instagram_url','Instagram'],
                ['twitter_url','Twitter / X'],['linkedin_url','LinkedIn'],
                ['youtube_url','YouTube'],['tiktok_url','TikTok'],
              ].map(([key,label])=>(
                <Field key={key} label={label}><TInput value={g('footer',key)} onChange={(v)=>set('footer',key,v)} placeholder="https://..." /></Field>
              ))}
            </div>
          </div>
          <hr className="my-4 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-3">Footer Background</p>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Background Color"><ColorPicker value={g('footer','bg_color','')} onChange={(v)=>set('footer','bg_color',v)} /></Field>
            <CMSImageUpload label="Background Image" value={g('footer','bg_image','')} onChange={(v)=>set('footer','bg_image',v)} />
          </div>
        </SectionCard>
      )}

      {/* ── LEGAL ── */}
      {activeTab === 'legal' && (
        <div className="space-y-5">
          {[['terms','Terms & Conditions'],['privacy','Privacy Policy'],['cookie','Cookie Policy']].map(([key,label])=>(
            <SectionCard key={key} title={label} lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('legal')}>
              <Field label="Page Title"><TInput value={g('legal',`${key}_title`)} onChange={(v)=>set('legal',`${key}_title`,v)} /></Field>
              <Field label="Content" hint="Use the toolbar to format this legal page.">
                <RichTextEditor value={g('legal',`${key}_content`)} onChange={(v)=>set('legal',`${key}_content`,v)} rows={12} />
              </Field>
            </SectionCard>
          ))}
        </div>
      )}

      {/* ── NEWSLETTER ── */}
      {activeTab === 'newsletter' && (
        <SectionCard title="Newsletter Page" previewPath="/newsletter" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('newsletter')}>
          <div className="grid md:grid-cols-2 gap-6 mb-4">
            <div>
              <Field label="Page Title"><TInput value={g('newsletter','title','Subscribe to Our Newsletter')} onChange={(v)=>set('newsletter','title',v)} /></Field>
              <Field label="Subtitle / Description"><RichTextEditor value={g('newsletter','description')} onChange={(v)=>set('newsletter','description',v)} rows={4} /></Field>
              <Field label="Email Input Placeholder"><TInput value={g('newsletter','email_placeholder','Your email address')} onChange={(v)=>set('newsletter','email_placeholder',v)} /></Field>
              <Field label="Name Input Placeholder"><TInput value={g('newsletter','name_placeholder','Your name (optional)')} onChange={(v)=>set('newsletter','name_placeholder',v)} /></Field>
            </div>
            <div>
              <Field label="Subscribe Button Text"><TInput value={g('newsletter','cta_text','Subscribe Now')} onChange={(v)=>set('newsletter','cta_text',v)} /></Field>
              <Field label="Success Headline"><TInput value={g('newsletter','success_title','You\'re subscribed!')} onChange={(v)=>set('newsletter','success_title',v)} /></Field>
              <Field label="Success Message"><RichTextEditor value={g('newsletter','success_message','Thank you for subscribing. You\'ll receive updates about our work.')} onChange={(v)=>set('newsletter','success_message',v)} rows={2}/></Field>
            </div>
          </div>
          <hr className="my-4 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-3">Page Background</p>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Background Color"><ColorPicker value={g('newsletter','bg_color','')} onChange={(v)=>set('newsletter','bg_color',v)} /></Field>
            <CMSImageUpload label="Background Image" value={g('newsletter','bg_image','')} onChange={(v)=>set('newsletter','bg_image',v)} />
          </div>
          <hr className="my-4 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-1">Past Issues</p>
          <p className="text-xs text-gray-400 mb-3">Each issue appears on the Newsletter page in the "Past Issues" section.</p>
          <ArrayEditor
            value={g('newsletter','issues','[]')}
            onChange={(v)=>set('newsletter','issues',v)}
            addLabel="Add Newsletter Issue"
            fields={[
              { key: 'vol',         label: 'Volume / Issue Number (e.g. Vol. 1, Issue 3)' },
              { key: 'date',        label: 'Date (e.g. March 2025)' },
              { key: 'title',       label: 'Issue Title' },
              { key: 'summary',     label: 'Summary', type: 'richtext' },
              { key: 'cover_image', label: 'Cover Image', type: 'image' },
              { key: 'link',        label: 'Full Issue Link (URL, leave blank if not available)' },
            ]}
          />
        </SectionCard>
      )}

      {/* ── JOIN US ── */}
      {activeTab === 'joinus' && (
        <SectionCard title="Join Us Page" previewPath="/join" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('joinus')}>
          <div className="grid md:grid-cols-2 gap-6 mb-4">
            <div>
              <Field label="Page Title"><TInput value={g('joinus','title','Join Our Community')} onChange={(v)=>set('joinus','title',v)} /></Field>
              <Field label="Subtitle (italic)"><TInput value={g('joinus','subtitle','Be part of the change')} onChange={(v)=>set('joinus','subtitle',v)} /></Field>
              <Field label="Description"><RichTextEditor value={g('joinus','description')} onChange={(v)=>set('joinus','description',v)} rows={4} /></Field>
            </div>
            <div>
              <Field label="Submit Button Text"><TInput value={g('joinus','submit_text','Submit Application')} onChange={(v)=>set('joinus','submit_text',v)} /></Field>
              <Field label="Success Message"><RichTextEditor value={g('joinus','success_message','Thank you! We\'ll be in touch soon.')} onChange={(v)=>set('joinus','success_message',v)} rows={2}/></Field>
              <CMSImageUpload label="Page Banner Image (optional)" value={g('joinus','banner_image','')} onChange={(v)=>set('joinus','banner_image',v)} />
            </div>
          </div>
          <hr className="my-4 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-3">Page Background</p>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Background Color"><ColorPicker value={g('joinus','bg_color','')} onChange={(v)=>set('joinus','bg_color',v)} /></Field>
            <CMSImageUpload label="Background Image" value={g('joinus','bg_image','')} onChange={(v)=>set('joinus','bg_image',v)} />
          </div>
          <hr className="my-4 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-1">Role Cards</p>
          <p className="text-xs text-gray-400 mb-3">These cards appear on the left side of the Join Us page. Each card has an emoji, title, and description. Leave empty to use the default roles (Volunteer, Donor, Partner, Board Member).</p>
          <ArrayEditor
            value={g('joinus','roles','[]')}
            onChange={(v)=>set('joinus','roles',v)}
            addLabel="Add Role Card"
            fields={[
              { key: 'emoji',       label: 'Emoji Icon (e.g. 🙋, 💝, 🤝, ⭐)' },
              { key: 'label',       label: 'Role Title (e.g. Volunteer)' },
              { key: 'description', label: 'Short Description', type: 'richtext' },
              { key: 'value',       label: 'Form Value (unique slug, e.g. volunteer, donor)', },
            ]}
          />
        </SectionCard>
      )}

      {/* ── LIBRARY ── */}
      {activeTab === 'library' && (
        <>
        <SectionCard title="Library Page" previewPath="/library" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('library')}>
          <div className="grid md:grid-cols-2 gap-6 mb-4">
            <div>
              <Field label="Page Title"><TInput value={g('library','title','Free Library')} onChange={(v)=>set('library','title',v)} /></Field>
              <Field label="Subtitle (italic)"><TInput value={g('library','subtitle','Knowledge for all')} onChange={(v)=>set('library','subtitle',v)} /></Field>
              <Field label="Description"><RichTextEditor value={g('library','description')} onChange={(v)=>set('library','description',v)} rows={4} /></Field>
            </div>
            <div>
              <Field label="Search Placeholder"><TInput value={g('library','search_placeholder','Search books, articles…')} onChange={(v)=>set('library','search_placeholder',v)} /></Field>
              <Field label="Empty State Message"><TInput value={g('library','empty_message','No items found.')} onChange={(v)=>set('library','empty_message',v)} /></Field>
              <CMSImageUpload label="Page Banner Image (optional)" value={g('library','banner_image','')} onChange={(v)=>set('library','banner_image',v)} />
            </div>
          </div>
          <hr className="my-4 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-3">Page Background</p>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Background Color"><ColorPicker value={g('library','bg_color','')} onChange={(v)=>set('library','bg_color',v)} /></Field>
            <CMSImageUpload label="Background Image" value={g('library','bg_image','')} onChange={(v)=>set('library','bg_image',v)} />
          </div>
        </SectionCard>
        <SectionCard title="Library Resources (Supabase)" previewPath="/library" lastUpdated={null} saving={false} onSave={() => {}}>
          <p className="text-xs text-gray-400 mb-4">Add, edit, or delete library resources stored in the Supabase <code>library_items</code> table. Changes are saved immediately to the database — no need to click Save Changes.</p>
          <LibraryManager />
        </SectionCard>
        </>
      )}

      {/* ── OPPORTUNITIES ── */}
      {activeTab === 'opportunities' && (
        <>
        <SectionCard title="Opportunities Page" previewPath="/opportunities" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('opportunities')}>
          <div className="grid md:grid-cols-2 gap-6 mb-4">
            <div>
              <Field label="Page Title"><TInput value={g('opportunities','title','Opportunities')} onChange={(v)=>set('opportunities','title',v)} /></Field>
              <Field label="Subtitle (italic)"><TInput value={g('opportunities','subtitle','Grow with us')} onChange={(v)=>set('opportunities','subtitle',v)} /></Field>
              <Field label="Description"><RichTextEditor value={g('opportunities','description')} onChange={(v)=>set('opportunities','description',v)} rows={4} /></Field>
            </div>
            <div>
              <Field label="Empty State Message"><TInput value={g('opportunities','empty_message','No opportunities right now. Check back soon!')} onChange={(v)=>set('opportunities','empty_message',v)} /></Field>
              <Field label="Submit CTA Text (for organizations)"><TInput value={g('opportunities','submit_cta','Post an Opportunity')} onChange={(v)=>set('opportunities','submit_cta',v)} /></Field>
              <CMSImageUpload label="Page Banner Image (optional)" value={g('opportunities','banner_image','')} onChange={(v)=>set('opportunities','banner_image',v)} />
            </div>
          </div>
          <hr className="my-4 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-3">Page Background</p>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Background Color"><ColorPicker value={g('opportunities','bg_color','')} onChange={(v)=>set('opportunities','bg_color',v)} /></Field>
            <CMSImageUpload label="Background Image" value={g('opportunities','bg_image','')} onChange={(v)=>set('opportunities','bg_image',v)} />
          </div>
        </SectionCard>
        <SectionCard title="Manage Opportunities (Supabase)" previewPath="/opportunities" lastUpdated={null} saving={false} onSave={() => {}}>
          <p className="text-xs text-gray-400 mb-4">Add, edit, or delete opportunities from the Supabase <code>opportunities</code> table. Changes are live immediately — no Save needed.</p>
          <OpportunitiesManager />
        </SectionCard>
        </>
      )}

      {/* ── FAQ ── */}
      {activeTab === 'faq' && (
        <SectionCard title="FAQ Page" previewPath="/faq" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('faq')}>
          <div className="grid md:grid-cols-2 gap-6 mb-4">
            <div>
              <Field label="Section Eyebrow Label"><TInput value={g('faq','section_eye','FAQ')} onChange={(v)=>set('faq','section_eye',v)} /></Field>
              <Field label="Page Title (Part 1)"><TInput value={g('faq','title1','Frequently Asked')} onChange={(v)=>set('faq','title1',v)} /></Field>
              <Field label="Page Title (Part 2 — italic)"><TInput value={g('faq','title2','Questions')} onChange={(v)=>set('faq','title2',v)} /></Field>
              <Field label="Intro Description"><RichTextEditor value={g('faq','description','Find answers to the most common questions about our work, programmes, and how to get involved.')} onChange={(v)=>set('faq','description',v)} rows={3} /></Field>
            </div>
            <div>
              <Field label="CTA Box Title"><TInput value={g('faq','cta_title','Still have questions?')} onChange={(v)=>set('faq','cta_title',v)} /></Field>
              <Field label="CTA Box Description"><RichTextEditor value={g('faq','cta_description',"We're happy to help. Reach out via email or WhatsApp.")} onChange={(v)=>set('faq','cta_description',v)} rows={2}/></Field>
              <Field label="Contact Title"><TInput value={g('faq','contact_title','Get in touch')} onChange={(v)=>set('faq','contact_title',v)} /></Field>
              <Field label="Contact Email"><TInput value={g('faq','contact_email','theguardfamilyf@gmail.com')} onChange={(v)=>set('faq','contact_email',v)} /></Field>
              <Field label="Contact WhatsApp Number"><TInput value={g('faq','contact_whatsapp','+250 792 048 080')} onChange={(v)=>set('faq','contact_whatsapp',v)} /></Field>
              <Field label="Email Button Label"><TInput value={g('faq','email_button','Email Us')} onChange={(v)=>set('faq','email_button',v)} /></Field>
              <Field label="WhatsApp Button Label"><TInput value={g('faq','whatsapp_button','WhatsApp')} onChange={(v)=>set('faq','whatsapp_button',v)} /></Field>
            </div>
          </div>
          <hr className="my-4 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-3">Page Background</p>
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <Field label="Background Color"><ColorPicker value={g('faq','bg_color','')} onChange={(v)=>set('faq','bg_color',v)} /></Field>
            <CMSImageUpload label="Background Image" value={g('faq','bg_image','')} onChange={(v)=>set('faq','bg_image',v)} />
            <Field label="Background Overlay Opacity (0–1)"><TInput value={g('faq','bg_overlay_opacity','0.4')} onChange={(v)=>set('faq','bg_overlay_opacity',v)} placeholder="0.4" /></Field>
          </div>
          <hr className="my-4 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-1">FAQ Categories & Questions</p>
          <p className="text-xs text-gray-400 mb-3">Organize questions into categories. Each category has a title and a list of Q&A pairs. Leave empty to use the built-in defaults.</p>
          <FaqCategoriesEditor value={g('faq','categories','[]')} onChange={(v)=>set('faq','categories',v)} loaded={loaded} />
        </SectionCard>
      )}

      {/* ── GALLERY ── */}
      {activeTab === 'gallery' && (
        <SectionCard title="Gallery Page" previewPath="/gallery" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('gallery')}>
          <div className="grid md:grid-cols-2 gap-6 mb-4">
            <div>
              <Field label="Section Eyebrow Label"><TInput value={g('gallery','section_eye','OUR GALLERY')} onChange={(v)=>set('gallery','section_eye',v)} /></Field>
              <Field label="Page Title"><TInput value={g('gallery','title','Capturing our impact')} onChange={(v)=>set('gallery','title',v)} /></Field>
              <Field label="Description"><RichTextEditor value={g('gallery','description','Browse photos and moments from our events, projects, and community programmes.')} onChange={(v)=>set('gallery','description',v)} rows={3}/></Field>
            </div>
            <div>
              <p className="text-sm font-bold text-gray-700 mb-3">Page Background</p>
              <Field label="Background Color"><ColorPicker value={g('gallery','bg_color','')} onChange={(v)=>set('gallery','bg_color',v)} /></Field>
              <CMSImageUpload label="Background Image" value={g('gallery','bg_image','')} onChange={(v)=>set('gallery','bg_image',v)} />
              <Field label="Background Overlay Opacity (0–1)"><TInput value={g('gallery','bg_overlay_opacity','0.4')} onChange={(v)=>set('gallery','bg_overlay_opacity',v)} placeholder="0.4" /></Field>
            </div>
          </div>
          <hr className="my-4 border-gray-200" />
          <GalleryAlbumsEditor value={g('gallery','albums','[]')} onChange={(v)=>set('gallery','albums',v)} />
        </SectionCard>
      )}

      {/* ── PARTNERS PAGE ── */}
      {activeTab === 'partners' && (
        <>
        <SectionCard title="Partners Page — Content" previewPath="/partners" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('partners')}>
          <div className="grid md:grid-cols-2 gap-6 mb-4">
            <div>
              <Field label="Section Eyebrow Label"><TInput value={g('partners','section_eye','OUR PARTNERS')} onChange={(v)=>set('partners','section_eye',v)} /></Field>
              <Field label="Page Title"><TInput value={g('partners','title','The organisations we work with')} onChange={(v)=>set('partners','title',v)} /></Field>
              <Field label="Description"><RichTextEditor value={g('partners','description','We collaborate with a range of organisations committed to youth empowerment, education, and community development across Rwanda and beyond.')} onChange={(v)=>set('partners','description',v)} rows={3}/></Field>
            </div>
            <div>
              <Field label="CTA Headline"><TInput value={g('partners','cta_title','Become a Partner')} onChange={(v)=>set('partners','cta_title',v)} /></Field>
              <Field label="CTA Description"><RichTextEditor value={g('partners','cta_description','Interested in partnering with the Guard Family Foundation? We welcome organisations that share our vision.')} onChange={(v)=>set('partners','cta_description',v)} rows={3}/></Field>
              <Field label="CTA Button Label"><TInput value={g('partners','cta_button','Get in Touch')} onChange={(v)=>set('partners','cta_button',v)} /></Field>
              <Field label="Background Color"><ColorPicker value={g('partners','bg_color','')} onChange={(v)=>set('partners','bg_color',v)} /></Field>
            </div>
          </div>
        </SectionCard>
        <SectionCard title="Manage Partners (Supabase)" previewPath="/partners" lastUpdated={null} saving={false} onSave={() => {}}>
          <p className="text-xs text-gray-400 mb-4">Add, edit, or delete partners from the Supabase <code>partners</code> table. Changes are live immediately — no Save needed.</p>
          <PartnersManager />
        </SectionCard>
        </>
      )}

      {/* ── SUGGEST TO US ── */}
      {activeTab === 'suggest' && (
        <SectionCard title="Suggest To Us Page" previewPath="/suggest" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('suggest')}>
          <div className="grid md:grid-cols-2 gap-6 mb-4">
            <div>
              <Field label="Page Title"><TInput value={g('suggest','title','Share Your Thoughts')} onChange={(v)=>set('suggest','title',v)} /></Field>
              <Field label="Page Subtitle"><TInput value={g('suggest','subtitle','Help us improve by sharing your suggestions, questions, or feedback')} onChange={(v)=>set('suggest','subtitle',v)} /></Field>
              <Field label="Section Eyebrow Label"><TInput value={g('suggest','section_eye','SUGGEST TO US')} onChange={(v)=>set('suggest','section_eye',v)} /></Field>
              <Field label="Introduction / Description"><RichTextEditor value={g('suggest','description','Your voice matters. Share your ideas and help shape the future of The Guard Family Foundation.')} onChange={(v)=>set('suggest','description',v)} rows={3} /></Field>
            </div>
            <div>
              <Field label="Submit Button Text"><TInput value={g('suggest','submit_btn','Submit Suggestion')} onChange={(v)=>set('suggest','submit_btn',v)} /></Field>
              <Field label="Success Heading"><TInput value={g('suggest','success_heading','Thank you!')} onChange={(v)=>set('suggest','success_heading',v)} /></Field>
              <Field label="Success Message"><RichTextEditor value={g('suggest','success_message','Your suggestion has been submitted. We appreciate your feedback and will review it shortly.')} onChange={(v)=>set('suggest','success_message',v)} rows={2}/></Field>
            </div>
          </div>
          <hr className="my-4 border-gray-200" />
          <p className="text-sm font-bold text-gray-700 mb-3">Page Background</p>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Background Color"><ColorPicker value={g('suggest','bg_color','')} onChange={(v)=>set('suggest','bg_color',v)} /></Field>
            <CMSImageUpload label="Background Image" value={g('suggest','bg_image','')} onChange={(v)=>set('suggest','bg_image',v)} />
          </div>
        </SectionCard>
      )}

      {/* ── COLORS & TYPOGRAPHY ── */}
      {activeTab === 'typography' && (
        <>
          <SectionCard title="Brand Color Palette" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('global')}>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Field label="Primary Color (Sea Green)"><ColorPicker value={g('global','primary_color','#1A3C2E')} onChange={(v)=>set('global','primary_color',v)} /></Field>
                <Field label="Accent Color (Gold)"><ColorPicker value={g('global','accent_color','#C9974A')} onChange={(v)=>set('global','accent_color',v)} /></Field>
                <Field label="Secondary Color (Orchid)"><ColorPicker value={g('global','secondary_color','#cc60c8')} onChange={(v)=>set('global','secondary_color',v)} /></Field>
              </div>
              <div>
                <p className="text-sm font-bold text-gray-700 mb-3">Live Color Preview</p>
                <div className="flex gap-3 flex-wrap">
                  {[
                    {label:'Primary',  val: g('global','primary_color','#1A3C2E')},
                    {label:'Accent',   val: g('global','accent_color','#C9974A')},
                    {label:'Secondary',val: g('global','secondary_color','#cc60c8')},
                  ].map(({label,val})=>(
                    <div key={label} className="text-center">
                      <div className="w-16 h-16 rounded-xl border border-gray-200 shadow-sm" style={{backgroundColor:val}} />
                      <p className="text-xs text-gray-500 mt-1">{label}</p>
                      <p className="text-xs font-mono text-gray-400">{val}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Typography" lastUpdated={lastUpdated} saving={saving} onSave={() => handleSave('global')}>
            <div className="grid md:grid-cols-3 gap-4">
              <Field label="Heading Font"><Select value={g('global','heading_font','Libre Baskerville')} onChange={(v)=>set('global','heading_font',v)} options={FONT_OPTIONS} /></Field>
              <Field label="Body Font"><Select value={g('global','body_font','Inter')} onChange={(v)=>set('global','body_font',v)} options={FONT_OPTIONS} /></Field>
              <Field label="Font Size Scale"><Select value={g('global','font_size_scale','medium')} onChange={(v)=>set('global','font_size_scale',v)} options={FONT_SIZE_OPTIONS} /></Field>
            </div>
            <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
              <p className="text-xs text-gray-400 font-semibold mb-2">Font Preview</p>
              <p className="text-2xl font-bold mb-1" style={{fontFamily: g('global','heading_font','Libre Baskerville')}}>
                The Guard Family Foundation
              </p>
              <p className="text-sm text-gray-600" style={{fontFamily: g('global','body_font','Inter')}}>
                Empowering youth through education, mentorship and community.
              </p>
            </div>
          </SectionCard>
        </>
      )}

      {/* ── TRANSLATIONS ── */}
      {activeTab === 'translations' && (
        <TranslationsEditor showToast={showToast} />
      )}

      {/* Toast */}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}

// ── Translations Editor ───────────────────────────────────────────────────────
const LANG_CODES = ['EN', 'FR', 'SW', 'ES', 'AR', 'PT']
const LANG_NAMES = { EN: 'English', FR: 'Français', SW: 'Kiswahili', ES: 'Español', AR: 'العربية', PT: 'Português' }

const TRANSLATION_SECTIONS = [
  { key: 'nav',      label: 'Navigation',    source: NAV_TRANSLATIONS,      fields: ['home','organisation','team','impact','projects','newsletter','scholarships','volunteer','gallery','donate','contact'] },
  { key: 'hero',     label: 'Hero / Home',   source: HERO_TRANSLATIONS,     fields: ['tagline','title1','title2','title3','description','cta1','cta2','foundation','subtitle'] },
  { key: 'about',    label: 'About',         source: ABOUT_TRANSLATIONS,    fields: ['sectionEye','title1','title2','description','paragraph2','mission','vision','protectionTitle','protectionDesc','rootTitle','rootDesc','noLeftBehindTitle','noLeftBehindDesc'] },
  { key: 'programs', label: 'Programs',      source: PROGRAMS_TRANSLATIONS, fields: [] },
  { key: 'impact',   label: 'Impact',        source: IMPACT_TRANSLATIONS,   fields: [] },
  { key: 'team',     label: 'Team',          source: TEAM_TRANSLATIONS,     fields: [] },
  { key: 'contact',  label: 'Contact',       source: CONTACT_TRANSLATIONS,  fields: ['sectionEye','title1','title2','description','firstName','lastName','emailAddress','reachingOut','message','phone','emailLabel','whatsapp','responseTime','responseDesc'] },
  { key: 'footer',   label: 'Footer',        source: FOOTER_TRANSLATIONS,   fields: [] },
  { key: 'volunteer',label: 'Volunteer',     source: VOLUNTEER_TRANSLATIONS,fields: [] },
  { key: 'donate',   label: 'Donate',        source: DONATE_TRANSLATIONS,   fields: [] },
]

function TranslationsEditor({ showToast }) {
  const { saveBulk } = useSiteContent()
  const [activeLang, setActiveLang]   = useState('EN')
  const [activeSection, setActiveSection] = useState('nav')
  const [edits, setEdits]             = useState({}) // { 'nav.home.FR': 'Accueil', ... }
  const [saving, setSaving]           = useState(false)

  const section = TRANSLATION_SECTIONS.find((s) => s.key === activeSection)
  const source  = section?.source || {}
  // Get all keys present across all languages
  const allKeys = section?.fields?.length
    ? section.fields
    : Array.from(new Set(Object.values(source).flatMap(Object.keys))).filter(k => typeof source.EN?.[k] === 'string')

  const editKey = (field) => `${activeSection}.${field}.${activeLang}`
  const getValue = (field) => edits[editKey(field)] !== undefined
    ? edits[editKey(field)]
    : (source[activeLang]?.[field] ?? source.EN?.[field] ?? '')

  const handleChange = (field, val) => {
    setEdits((prev) => ({ ...prev, [editKey(field)]: val }))
  }

  const handleSave = async () => {
    const items = Object.entries(edits).map(([k, value]) => {
      const [sec, field, lang] = k.split('.')
      return { section: `translations_${lang.toLowerCase()}`, key: `${sec}_${field}`, value, type: 'text' }
    })
    if (!items.length) { showToast('No changes to save', 'error'); return }
    setSaving(true)
    try {
      await saveBulk(items)
      showToast(`Saved ${items.length} translation${items.length > 1 ? 's' : ''}`)
      setEdits({})
    } catch (err) {
      showToast(err.message || 'Save failed', 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Translations Editor</h2>
          <p className="text-xs text-gray-400 mt-0.5">Edit translation strings for each language. Changes are saved to Supabase and override the default strings.</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving || !Object.keys(edits).length}
          className="flex items-center gap-2 px-4 py-2 bg-[#1A3C2E] text-white text-sm font-semibold rounded-lg hover:bg-[#163827] transition disabled:opacity-40"
        >
          <Save size={14} /> {saving ? 'Saving…' : `Save Changes${Object.keys(edits).length ? ` (${Object.keys(edits).length})` : ''}`}
        </button>
      </div>

      {/* Language tabs */}
      <div className="flex gap-1.5 mb-5 p-1 bg-gray-100 rounded-xl w-fit">
        {LANG_CODES.map((code) => (
          <button
            key={code}
            onClick={() => setActiveLang(code)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${activeLang === code ? 'bg-[#1A3C2E] text-white shadow' : 'text-gray-500 hover:text-gray-800'}`}
          >
            {code}
          </button>
        ))}
      </div>

      <div className="flex gap-4">
        {/* Section sidebar */}
        <div className="w-36 flex-shrink-0 space-y-0.5">
          {TRANSLATION_SECTIONS.map((s) => (
            <button
              key={s.key}
              onClick={() => setActiveSection(s.key)}
              className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition ${activeSection === s.key ? 'bg-[#1A3C2E] text-white' : 'text-gray-600 hover:bg-gray-100'}`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Fields */}
        <div className="flex-1 bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm font-bold text-gray-800">{section?.label}</span>
            <span className="text-xs px-2 py-0.5 bg-[#1A3C2E] text-white rounded-full">{LANG_NAMES[activeLang]}</span>
            {activeLang === 'AR' && (
              <span className="text-xs px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full">RTL language</span>
            )}
          </div>

          {allKeys.length === 0 ? (
            <p className="text-sm text-gray-400 py-4 text-center">No string fields found for this section.</p>
          ) : (
            <div className="space-y-4">
              {allKeys.map((field) => (
                <div key={field}>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{field}</label>
                    {source.EN?.[field] && activeLang !== 'EN' && (
                      <span className="text-xs text-gray-300 italic truncate max-w-[200px]">{source.EN[field]}</span>
                    )}
                  </div>
                  {(source.EN?.[field] || '').length > 80 ? (
                    <textarea
                      dir={activeLang === 'AR' ? 'rtl' : 'ltr'}
                      value={getValue(field)}
                      onChange={(e) => handleChange(field, e.target.value)}
                      rows={3}
                      className={`${inputCls} resize-y ${edits[editKey(field)] !== undefined ? 'border-amber-400 bg-amber-50' : ''}`}
                    />
                  ) : (
                    <input
                      dir={activeLang === 'AR' ? 'rtl' : 'ltr'}
                      type="text"
                      value={getValue(field)}
                      onChange={(e) => handleChange(field, e.target.value)}
                      className={`${inputCls} ${edits[editKey(field)] !== undefined ? 'border-amber-400 bg-amber-50' : ''}`}
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
