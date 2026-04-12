import { useContext } from 'react'
import { ArrowRight } from 'lucide-react'
import { sanitize } from '../lib/sanitize'
import { LanguageContext } from '../contexts/LanguageContext'
import { PROJECTS_TRANSLATIONS } from '../i18n/translations'
import { useCMS } from '../hooks/useCMS'
import { useSEO } from '../hooks/useSEO'

const STATUS_BADGE = {
  'Live':         'bg-green-100 text-green-700',
  'Coming Soon':  'bg-yellow-100 text-yellow-700',
  'Completed':    'bg-blue-100 text-blue-700',
}

export default function Projects() {
  useSEO('Projects | Guard Family Foundation', 'Explore the Guard Family Foundation\'s active projects supporting displaced youth in Rwanda with education and mentorship.')
  const { language } = useContext(LanguageContext)
  const t = PROJECTS_TRANSLATIONS[language] || PROJECTS_TRANSLATIONS.EN
  const { data: projectsCms } = useCMS('projects')

  const isEN = language === 'EN'
  const c = (key, fallback) => isEN ? (projectsCms?.[key] || fallback) : fallback

  const sectionEye  = c('section_eye', t.sectionEye)
  const title1      = c('title1',      t.title1)
  const title2      = c('title2',      t.title2)
  const description = c('description', t.description)
  const ctaTitle1   = c('cta_title1',  t.ctaTitle1)
  const ctaTitle2   = c('cta_title2',  t.ctaTitle2)
  const ctaTitle3   = c('cta_title3',  t.ctaTitle3)
  const ctaDesc     = c('cta_desc',    t.ctaDesc)
  const ctaDonate   = c('cta_donate',  t.ctaDonate)
  const ctaPartner  = c('cta_partner', t.ctaPartner)
  const ctaBgColor  = projectsCms?.cta_bg_color || ''

  const bgColor   = projectsCms?.bg_color || ''
  const bgImage   = projectsCms?.bg_image || ''
  const bgOpacity = parseFloat(projectsCms?.bg_overlay_opacity || '0.4') || 0.4

  // Projects JSON: read from projects.cards (set via Projects CMS tab)
  // Falls back to projects.projects, then translation default
  let projects = t.projects || []
  if (isEN) {
    const raw = projectsCms?.cards || projectsCms?.projects || ''
    if (raw) try { const parsed = JSON.parse(raw); if (Array.isArray(parsed) && parsed.length) projects = parsed } catch {}
  }

  return (
    <div className="pt-16 relative">
      {/* Header */}
      <section
        className={`py-20 px-5 relative overflow-hidden ${!bgColor ? 'bg-white' : ''}`}
        style={bgColor ? { backgroundColor: bgColor } : {}}
      >
        {bgImage && (
          <div
            className="absolute inset-0 bg-cover bg-center pointer-events-none"
            style={{ backgroundImage: `url(${bgImage})`, opacity: bgOpacity }}
          />
        )}
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-16">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-8 h-0.5 bg-sea-green"></div>
              <span className="text-xs font-mono tracking-wider text-sea-green">{sectionEye}</span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
              <h1 className="text-5xl font-bold">
                {title1} <em className="italic text-orchid-dk font-light">{title2}</em>
              </h1>
              <p className="text-lg text-gray-700 prose max-w-none" dangerouslySetInnerHTML={{ __html: sanitize(description) }} />
            </div>
          </div>

          {projects.length === 0 ? (
            <p className="text-gray-500 italic text-center py-12">No projects yet — add some from the SuperAdmin CMS.</p>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {projects.map((project, idx) => (
                <ProjectCard key={idx} project={project} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 px-5"
        style={ctaBgColor ? { backgroundColor: ctaBgColor } : { backgroundColor: 'var(--thistle-lt)' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            {ctaTitle1} <em className="italic text-orchid-dk font-light">{ctaTitle2}</em> {ctaTitle3}
          </h2>
          <p className="text-gray-700 mb-8 prose max-w-none" dangerouslySetInnerHTML={{ __html: sanitize(ctaDesc) }} />
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="/donate" className="inline-flex items-center gap-2 px-7 py-3 bg-sea-green text-white rounded-full font-bold text-sm hover:bg-sea-green-lt transition">
              {ctaDonate} <ArrowRight size={16} />
            </a>
            <a href="/contact" className="inline-flex items-center gap-2 px-7 py-3 border-2 border-orchid text-orchid-dk rounded-full font-bold text-sm hover:bg-orchid hover:text-white transition">
              {ctaPartner}
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

function ProjectCard({ project }) {
  const status = project.status || 'Coming Soon'
  const badgeCls = STATUS_BADGE[status] || 'bg-gray-100 text-gray-600'
  const features = project.features || []

  return (
    <div
      className="border border-gray-300 rounded-xl hover:border-orchid-lt hover:shadow-lg transition overflow-hidden"
      style={project.card_bg_color ? { backgroundColor: project.card_bg_color } : { backgroundColor: 'var(--bg)' }}
    >
      {project.image && (
        <div className="w-full h-48 overflow-hidden">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div className="flex-1 min-w-0">
          <h3 className="text-2xl font-bold text-gray-900">{project.title}</h3>
          {project.subtitle && <p className="text-sm italic text-sea-green mt-1">{project.subtitle}</p>}
        </div>
        <span className={`text-xs font-mono tracking-wider px-3 py-1 rounded-full flex-shrink-0 ${badgeCls}`}>
          {status}
        </span>
      </div>

      {/* Description */}
      {project.description && (
        <div
          className="text-gray-700 leading-relaxed mb-6 prose max-w-none text-sm"
          dangerouslySetInnerHTML={{ __html: project.description }}
        />
      )}

      {/* Meta stats */}
      {(project.est_launch || project.seats || project.duration || project.cost) && (
        <div className="grid grid-cols-2 gap-3 mb-6">
          {project.est_launch && <StatPill label="Est. Launch" value={project.est_launch} />}
          {project.seats      && <StatPill label="Seats"       value={project.seats} />}
          {project.duration   && <StatPill label="Duration"    value={project.duration} />}
          {project.cost       && <StatPill label="Cost"        value={project.cost} />}
        </div>
      )}

      {/* Feature cards */}
      {features.length > 0 && (
        <div className="grid grid-cols-2 gap-3 mb-6">
          {features.map((f, i) => (
            <div key={i} className="p-3 bg-thistle-100 rounded-lg">
              {f.icon && <div className="text-2xl mb-1">{f.icon}</div>}
              <p className="text-xs font-bold text-gray-900 mb-0.5">{f.title}</p>
              <p className="text-xs text-gray-600 leading-snug">{f.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Learn more link */}
      {project.link && (
        <div className="pt-2">
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-sea-green text-white rounded-full font-bold text-sm hover:bg-sea-green-lt transition"
          >
            Learn More <ArrowRight size={14} />
          </a>
        </div>
      )}
      </div>
    </div>
  )
}

function StatPill({ label, value }) {
  return (
    <div className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg">
      <p className="text-[10px] font-mono tracking-wider text-gray-400 uppercase">{label}</p>
      <p className="text-sm font-bold text-gray-800 mt-0.5">{value}</p>
    </div>
  )
}
