import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertTriangle,
  Bell,
  Calendar,
  ChevronRight,
  Clock,
  Info,
} from 'lucide-react'
import { UPDATE_CATEGORIES, UP_UPDATES } from '../data/upUpdates'
import { getCategoryStyle, getStatusStyle } from '../utils/updateBadges'
import UpdateDetailModal from './UpdateDetailModal'

export default function UpdatesView({
  activeCategory,
  onSelectCategory,
  selectedUpdate,
  onSelectUpdate,
}) {
  const [toastMessage, setToastMessage] = useState('')
  const toastTimerRef = useRef(null)

  const categoryCounts = useMemo(() => {
    const counts = { all: UP_UPDATES.length }
    for (const item of UP_UPDATES) {
      counts[item.category] = (counts[item.category] || 0) + 1
    }
    return counts
  }, [])

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return UP_UPDATES
    return UP_UPDATES.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current)
      }
    }
  }, [])

  function showToast(message) {
    setToastMessage(message)
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('')
    }, 3200)
  }

  return (
    <div className="space-y-5">
      {/* Section Header */}
      <div>
        <h2 className="font-display flex items-center gap-2 text-lg font-bold text-[var(--text-primary)]">
          <Bell className="h-4.5 w-4.5 text-[var(--accent-text)]" />
          <span>Updates &amp; Official Portals</span>
        </h2>
        <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
          Tap any update card to view important dates, checklists, and official portal actions.
        </p>
      </div>

      {/* Interactive Category Filter Pills with Item Counts */}
      <div
        role="tablist"
        aria-label="Filter updates by category"
        className="flex flex-wrap gap-2"
      >
        {UPDATE_CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat.id
          const count = categoryCounts[cat.id] || 0

          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectCategory(cat.id)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                isSelected
                  ? 'border-transparent bg-[var(--accent-soft)] font-semibold text-[var(--accent-text)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                  isSelected
                    ? 'bg-[var(--bg-surface)]/80 text-[var(--accent-text)]'
                    : 'bg-[var(--bg-surface-muted)] text-[var(--text-muted)]'
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Rich Update Cards Grid */}
      <div className="grid gap-3.5 sm:grid-cols-2">
        {filteredItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectUpdate(item)}
            className="app-surface group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all hover:border-[var(--border-strong)] active:scale-[0.99] cursor-pointer"
          >
            <div>
              {/* Top Badges Row */}
              <div className="flex flex-wrap items-center justify-between gap-2">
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
                </div>

                <span
                  className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${getStatusStyle(
                    item.status
                  )}`}
                >
                  {item.status}
                </span>
              </div>

              {/* Title & Summary */}
              <h3 className="mt-3 flex items-start justify-between gap-2 text-sm font-semibold leading-snug text-[var(--text-primary)] sm:text-[15px]">
                <span>{item.title}</span>
                <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent-text)]" />
              </h3>

              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {item.summary}
              </p>
            </div>

            {/* Key Dates & Last Updated Footer */}
            <div className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-3">
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="flex items-center gap-1.5 text-[var(--text-secondary)]">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]" />
                  <span className="truncate">
                    <strong className="font-medium text-[var(--text-muted)]">Start:</strong>{' '}
                    {item.startDate}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[var(--text-secondary)]">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                  <span className="truncate">
                    <strong className="font-medium text-[var(--text-muted)]">Last:</strong>{' '}
                    {item.lastDate}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                <span>{item.authority}</span>
                <span>Updated: {item.lastUpdated}</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Verification Disclaimer Footer */}
      <footer className="app-surface-muted flex items-start gap-2.5 rounded-2xl border p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
        <p>
          <strong className="font-semibold text-[var(--text-primary)]">
            Student Verification Notice:
          </strong>{' '}
          Always verify official dates, seat matrices, eligibility rules, and notices on the
          respective official university or government portals (ABVMU, KGMU, UPSMF, DGME UP, and
          UP Scholarship) before applying or submitting fees.
        </p>
      </footer>

      {/* Detail Modal / Mobile Drawer */}
      <UpdateDetailModal
        item={selectedUpdate}
        onClose={() => onSelectUpdate(null)}
        onPlaceholderAction={() => showToast('Official link will be updated soon')}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] shadow-lg md:bottom-6"
        >
          <Info className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
          <span className="whitespace-nowrap">{toastMessage}</span>
        </div>
      )}
    </div>
  )
}
