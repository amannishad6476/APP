import { Bell } from 'lucide-react'
import { UPDATES_DATA } from '../data/mockData'

const UPDATE_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'counseling', label: 'UP Counseling' },
  { id: 'scholarship', label: 'UP Scholarship' },
  { id: 'results', label: 'Results' },
  { id: 'admissions', label: 'Admissions' },
]

export default function UpdatesView({ activeCategory, onSelectCategory }) {
  const items =
    activeCategory === 'all'
      ? UPDATES_DATA
      : UPDATES_DATA.filter((item) => item.category === activeCategory)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-display flex items-center gap-2 text-lg font-bold text-[var(--text-primary)]">
            <Bell className="h-4.5 w-4.5 text-[var(--accent-text)]" />
            <span>Updates &amp; Official Portals</span>
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
            Counseling, scholarship, exam results &amp; UP nursing admission notices (Part 1 placeholder feed)
          </p>
        </div>
      </div>

      {/* Category filter pills */}
      <div
        role="tablist"
        aria-label="Filter updates by category"
        className="flex flex-wrap gap-2"
      >
        {UPDATE_CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat.id
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectCategory(cat.id)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                isSelected
                  ? 'border-transparent bg-[var(--accent-soft)] font-semibold text-[var(--accent-text)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat.label}
            </button>
          )
        })}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <article
            key={item.id}
            className="app-surface flex flex-col justify-between rounded-2xl border p-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-text)]">
                  {item.categoryLabel}
                </span>
                <span className="text-[11px] text-[var(--text-muted)]">{item.date}</span>
              </div>
              <h3 className="mt-2.5 text-sm font-semibold leading-snug text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {item.summary}
              </p>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-[var(--bg-surface-muted)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="text-[11px] font-semibold text-[var(--accent-text)]">
                {item.status}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
