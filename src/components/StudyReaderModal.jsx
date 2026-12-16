import { useEffect, useState } from 'react'
import {
  Bookmark,
  BookmarkCheck,
  BookOpen,
  FileText,
  Lightbulb,
  Sparkles,
  X,
} from 'lucide-react'
import { COURSE_FULL_NAMES } from '../data/studyData'

const FONT_SCALES = [
  { id: 'sm', label: 'A-', title: 'Compact text', bodyClass: 'text-sm leading-relaxed' },
  { id: 'base', label: 'A', title: 'Standard text', bodyClass: 'text-[15px] leading-7' },
  { id: 'lg', label: 'A+', title: 'Large text', bodyClass: 'text-[17px] leading-8' },
]

export default function StudyReaderModal({
  item,
  isSaved,
  onToggleSave,
  onAskAi,
  onClose,
}) {
  const [fontScale, setFontScale] = useState('base')

  useEffect(() => {
    if (!item) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [item, onClose])

  if (!item) return null

  const activeScale = FONT_SCALES.find((s) => s.id === fontScale) || FONT_SCALES[1]
  const TypeIcon = item.type === 'pyq' ? FileText : BookOpen

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="study-reader-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Distraction-free Reader Container */}
      <div className="app-surface relative z-10 flex h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl border shadow-2xl sm:h-auto sm:max-h-[88vh] sm:max-w-3xl sm:rounded-3xl">
        {/* Top Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-text)]">
              <TypeIcon className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[11px] font-semibold text-[var(--accent-text)]">
                {COURSE_FULL_NAMES[item.course] || item.course} • {item.term}
              </p>
              <p className="text-[11px] text-[var(--text-muted)]">
                {item.subject} • {item.pattern}
              </p>
            </div>
          </div>

          {/* Font-Size Controls & Close */}
          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label="Reader font size"
              className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-0.5"
            >
              {FONT_SCALES.map((scale) => {
                const isActive = fontScale === scale.id
                return (
                  <button
                    key={scale.id}
                    type="button"
                    title={scale.title}
                    aria-pressed={isActive}
                    onClick={() => setFontScale(scale.id)}
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[var(--bg-surface)] text-[var(--accent-text)] shadow-xs'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {scale.label}
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close reader"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Distraction-Free Reading Body */}
        <article className="flex-1 overflow-y-auto bg-[var(--bg-app)] px-5 py-5 sm:px-8 sm:py-6">
          <div className="mx-auto max-w-2xl space-y-6">
            <header className="border-b border-[var(--border-subtle)] pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-text)]">
                  {item.type === 'pyq' ? 'Solved PYQ Guide' : 'High-Yield Study Notes'}
                </span>
                <span className="text-xs text-[var(--text-muted)]">{item.sizeInfo}</span>
              </div>
              <h2
                id="study-reader-title"
                className="font-display mt-2.5 text-lg font-bold leading-snug text-[var(--text-primary)] sm:text-xl"
              >
                {item.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.summary}
              </p>
            </header>

            {item.sections?.map((section, idx) => (
              <section
                key={idx}
                className="app-surface rounded-2xl border p-4 sm:p-5"
              >
                <h3 className="font-display text-sm font-bold text-[var(--text-primary)] sm:text-base">
                  {section.heading}
                </h3>
                <ul className={`mt-3 space-y-2.5 text-[var(--text-secondary)] ${activeScale.bodyClass}`}>
                  {section.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5">
                      <span
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            {item.examTips?.length > 0 && (
              <aside className="rounded-2xl border border-amber-500/25 bg-amber-500/10 p-4">
                <h3 className="font-display flex items-center gap-1.5 text-xs font-bold tracking-wide text-amber-700 uppercase dark:text-amber-300">
                  <Lightbulb className="h-4 w-4 shrink-0" />
                  <span>UP University Exam Strategy</span>
                </h3>
                <ul className={`mt-2 space-y-1.5 text-[var(--text-primary)] ${activeScale.bodyClass}`}>
                  {item.examTips.map((tip, tIdx) => (
                    <li key={tIdx}>{tip}</li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        </article>

        {/* Bottom Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 pb-safe sm:px-6">
          <button
            type="button"
            onClick={() => onToggleSave(item.id)}
            aria-pressed={isSaved}
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors sm:flex-initial sm:text-sm cursor-pointer ${
              isSaved
                ? 'border-transparent bg-[var(--accent-soft)] text-[var(--accent-text)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
            }`}
          >
            {isSaved ? (
              <>
                <BookmarkCheck className="h-4 w-4" />
                <span>Saved Offline</span>
              </>
            ) : (
              <>
                <Bookmark className="h-4 w-4" />
                <span>Save Offline</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onAskAi(item)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-teal-700 sm:flex-initial sm:text-sm cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>Ask AI</span>
          </button>
        </div>
      </div>
    </div>
  )
}
