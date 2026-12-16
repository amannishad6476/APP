import { BookOpen, FileText, PlayCircle } from 'lucide-react'
import { LECTURES_PREVIEW, NOTES_PREVIEW, PYQS_PREVIEW } from '../data/mockData'

const TAB_CONFIG = {
  notes: {
    title: 'Free Nursing Notes',
    subtitle: 'Semester-wise & year-wise PDF notes for B.Sc. Nursing, GNM & ANM (placeholder data)',
    icon: BookOpen,
    items: NOTES_PREVIEW.map((item) => ({
      id: item.id,
      eyebrow: `${item.program} • ${item.semester}`,
      title: item.title,
      meta: item.subject,
      badge: `${item.pages} • ${item.format}`,
    })),
  },
  pyqs: {
    title: 'Previous Year Question Papers',
    subtitle: 'ABVMU, KGMU, UPSMF & UP CNET solved and unsolved papers (placeholder data)',
    icon: FileText,
    items: PYQS_PREVIEW.map((item) => ({
      id: item.id,
      eyebrow: `${item.university} • ${item.course}`,
      title: item.title,
      meta: 'Question Bank & Solutions',
      badge: item.years,
    })),
  },
  lectures: {
    title: 'Curated Video Lectures',
    subtitle: 'Focused concept revisions & UP CNET / semester exam playlists (placeholder data)',
    icon: PlayCircle,
    items: LECTURES_PREVIEW.map((item) => ({
      id: item.id,
      eyebrow: `${item.subject} • ${item.level}`,
      title: item.title,
      meta: 'Ad-free study playlist',
      badge: item.duration,
    })),
  },
}

export default function ResourceTabView({ tabId }) {
  const config = TAB_CONFIG[tabId]
  if (!config) return null
  const Icon = config.icon

  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-display flex items-center gap-2 text-lg font-bold text-[var(--text-primary)]">
          <Icon className="h-4.5 w-4.5 text-[var(--accent-text)]" />
          <span>{config.title}</span>
        </h2>
        <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{config.subtitle}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {config.items.map((item) => (
          <article
            key={item.id}
            className="app-surface flex flex-col justify-between rounded-2xl border p-4"
          >
            <div>
              <p className="text-[11px] font-semibold text-[var(--accent-text)]">
                {item.eyebrow}
              </p>
              <h3 className="mt-1.5 text-sm font-semibold leading-snug text-[var(--text-primary)]">
                {item.title}
              </h3>
            </div>
            <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs">
              <span className="text-[var(--text-secondary)]">{item.meta}</span>
              <span className="rounded-lg bg-[var(--bg-surface-muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-primary)]">
                {item.badge}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
