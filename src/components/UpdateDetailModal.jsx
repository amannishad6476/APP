import { useEffect, useState } from 'react'
import {
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileCheck2,
  ListChecks,
  X,
} from 'lucide-react'
import { getCategoryStyle, getStatusStyle } from '../utils/updateBadges'

export default function UpdateDetailModal({ item, onClose, onPlaceholderAction }) {
  const [checkedDocs, setCheckedDocs] = useState({})

  useEffect(() => {
    setCheckedDocs({})
  }, [item?.id])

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

  function toggleDoc(index) {
    setCheckedDocs((prev) => ({
      ...prev,
      [index]: !prev[index],
    }))
  }

  function handleActionClick(event, action) {
    if (!action.url || action.url === '#') {
      event.preventDefault()
      onPlaceholderAction(action.label)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="update-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Responsive bottom drawer on mobile, centered modal on desktop */}
      <div className="app-surface relative z-10 flex max-h-[88dvh] w-full flex-col overflow-hidden rounded-t-3xl border shadow-2xl sm:max-h-[85vh] sm:max-w-2xl sm:rounded-3xl">
        {/* Mobile drawer drag handle */}
        <div className="flex justify-center pt-2.5 pb-1 sm:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-[var(--border-strong)]" />
        </div>

        {/* Sticky Modal Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] px-5 pt-3 pb-4 sm:pt-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${getCategoryStyle(
                  item.category
                )}`}
              >
                {item.categoryLabel}
              </span>
              <span className="rounded-full bg-[var(--bg-surface-muted)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                {item.course}
              </span>
              <span
                className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${getStatusStyle(
                  item.status
                )}`}
              >
                {item.status}
              </span>
            </div>

            <h3
              id="update-modal-title"
              className="font-display mt-2.5 text-base font-bold leading-snug text-[var(--text-primary)] sm:text-lg"
            >
              {item.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
          {/* Important Dates & Authority Grid */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="app-surface-muted rounded-xl border p-2.5">
              <span className="flex items-center gap-1 text-[10px] font-semibold tracking-wide text-[var(--text-muted)] uppercase">
                <Building2 className="h-3 w-3" />
                Authority
              </span>
              <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
                {item.authority}
              </p>
            </div>
            <div className="app-surface-muted rounded-xl border p-2.5">
              <span className="flex items-center gap-1 text-[10px] font-semibold tracking-wide text-[var(--text-muted)] uppercase">
                <Calendar className="h-3 w-3" />
                Start Date
              </span>
              <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
                {item.startDate}
              </p>
            </div>
            <div className="app-surface-muted rounded-xl border p-2.5">
              <span className="flex items-center gap-1 text-[10px] font-semibold tracking-wide text-[var(--text-muted)] uppercase">
                <Clock className="h-3 w-3" />
                Last Date
              </span>
              <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
                {item.lastDate}
              </p>
            </div>
            <div className="app-surface-muted rounded-xl border p-2.5">
              <span className="flex items-center gap-1 text-[10px] font-semibold tracking-wide text-[var(--text-muted)] uppercase">
                <CheckCircle2 className="h-3 w-3" />
                Updated
              </span>
              <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
                {item.lastUpdated}
              </p>
            </div>
          </div>

          {/* Overview */}
          <section>
            <h4 className="font-display text-xs font-bold tracking-wide text-[var(--text-muted)] uppercase">
              Overview
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {item.overview}
            </p>
          </section>

          {/* Step-by-Step Instructions */}
          {item.steps?.length > 0 && (
            <section>
              <h4 className="font-display flex items-center gap-1.5 text-xs font-bold tracking-wide text-[var(--text-muted)] uppercase">
                <ListChecks className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                <span>Step-by-Step Guide</span>
              </h4>
              <ol className="mt-2.5 space-y-2">
                {item.steps.map((step, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[11px] font-bold text-[var(--accent-text)]">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed text-[var(--text-secondary)]">{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Required Documents Checklist */}
          {item.documents?.length > 0 && (
            <section>
              <div className="flex items-center justify-between">
                <h4 className="font-display flex items-center gap-1.5 text-xs font-bold tracking-wide text-[var(--text-muted)] uppercase">
                  <FileCheck2 className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                  <span>Required Documents Checklist</span>
                </h4>
                <span className="text-[11px] text-[var(--text-muted)]">Tap to tick</span>
              </div>
              <ul className="mt-2.5 space-y-1.5">
                {item.documents.map((doc, index) => {
                  const isChecked = Boolean(checkedDocs[index])
                  return (
                    <li key={index}>
                      <button
                        type="button"
                        onClick={() => toggleDoc(index)}
                        className={`flex w-full items-start gap-2.5 rounded-xl border px-3 py-2 text-left text-xs transition-colors cursor-pointer sm:text-sm ${
                          isChecked
                            ? 'border-[var(--accent)]/35 bg-[var(--accent-soft)]/50 text-[var(--text-primary)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/60 text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                            isChecked
                              ? 'border-teal-600 bg-teal-600 text-white'
                              : 'border-[var(--border-strong)] bg-[var(--bg-surface)]'
                          }`}
                        >
                          {isChecked && <Check className="h-3 w-3" strokeWidth={3} />}
                        </span>
                        <span className={isChecked ? 'line-through opacity-75' : ''}>{doc}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </section>
          )}
        </div>

        {/* Sticky Modal Footer Actions */}
        <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5 pb-safe">
          {item.actions?.map((action) => (
            <a
              key={action.label}
              href={action.url}
              target={action.url && action.url !== '#' ? '_blank' : undefined}
              rel={action.url && action.url !== '#' ? 'noopener noreferrer' : undefined}
              onClick={(event) => handleActionClick(event, action)}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors sm:flex-initial sm:text-sm ${
                action.variant === 'primary'
                  ? 'bg-teal-600 text-white hover:bg-teal-700'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
              }`}
            >
              <span>{action.label}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
