import { ArrowRight, BookOpen, CalendarClock, FileText, ShieldCheck } from 'lucide-react'
import { NOTES_PREVIEW, PYQS_PREVIEW } from '../data/mockData'
import { UP_UPDATES } from '../data/upUpdates'
import { getCategoryStyle, getStatusStyle } from '../utils/updateBadges'
import QuickActionsGrid from './QuickActionsGrid'
import SearchBar from './SearchBar'

function matchesQuery(fields, query) {
  if (!query) return true
  const q = query.toLowerCase()
  return fields.some((field) => String(field).toLowerCase().includes(q))
}

export default function HomeView({
  searchQuery,
  onSearchChange,
  onSelectTab,
  onOpenUpdateCategory,
  onOpenUpdateItem,
}) {
  const trimmed = searchQuery.trim()

  const filteredUpdates = UP_UPDATES.filter((item) =>
    matchesQuery(
      [
        item.title,
        item.categoryLabel,
        item.course,
        item.status,
        item.authority,
        item.summary,
        ...item.tags,
      ],
      trimmed
    )
  )
  const visibleUpdates = trimmed ? filteredUpdates : filteredUpdates.slice(0, 4)

  const filteredNotes = NOTES_PREVIEW.filter((item) =>
    matchesQuery([item.title, item.subject, item.program, item.semester], trimmed)
  )
  const filteredPyqs = PYQS_PREVIEW.filter((item) =>
    matchesQuery([item.title, item.university, item.course, item.years], trimmed)
  )

  const totalMatches = filteredUpdates.length + filteredNotes.length + filteredPyqs.length

  return (
    <div className="space-y-6">
      <SearchBar value={searchQuery} onChange={onSearchChange} />

      <QuickActionsGrid onOpenCategory={onOpenUpdateCategory} />

      {trimmed && totalMatches === 0 ? (
        <div className="app-surface rounded-2xl border p-6 text-center">
          <p className="text-sm font-medium text-[var(--text-primary)]">
            No matching items found for &ldquo;{trimmed}&rdquo;
          </p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Try searching for CNET, Scholarship, B.Sc. Nursing, GNM, ANM, or ABVMU.
          </p>
          <button
            type="button"
            onClick={() => onSearchChange('')}
            className="mt-3 rounded-xl bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-text)] cursor-pointer"
          >
            Clear search
          </button>
        </div>
      ) : (
        <>
          {/* Latest Updates Preview */}
          {visibleUpdates.length > 0 && (
            <section aria-labelledby="latest-updates-heading">
              <div className="mb-3 flex items-center justify-between">
                <h2
                  id="latest-updates-heading"
                  className="font-display text-sm font-bold tracking-tight text-[var(--text-primary)] sm:text-base"
                >
                  Latest Updates &amp; Notices
                </h2>
                <button
                  type="button"
                  onClick={() => onOpenUpdateCategory('all')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-text)] hover:underline cursor-pointer"
                >
                  <span>View all ({UP_UPDATES.length})</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {visibleUpdates.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onOpenUpdateItem(item)}
                    className="app-surface flex flex-col justify-between rounded-2xl border p-4 text-left transition-all hover:border-[var(--border-strong)] active:scale-[0.99] cursor-pointer"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${getCategoryStyle(
                              item.category
                            )}`}
                          >
                            {item.categoryLabel}
                          </span>
                          <span className="rounded-full bg-[var(--bg-surface-muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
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
                      <h3 className="mt-2.5 text-sm font-semibold leading-snug text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {item.summary}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2.5 text-[11px] text-[var(--text-muted)]">
                      <span>{item.authority}</span>
                      <span className="inline-flex items-center gap-1 font-medium text-[var(--text-secondary)]">
                        <CalendarClock className="h-3 w-3" />
                        <span>{item.lastDate}</span>
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Notes & PYQs Quick Previews */}
          <div className="grid gap-4 md:grid-cols-2">
            {filteredNotes.length > 0 && (
              <section
                aria-labelledby="featured-notes-heading"
                className="app-surface rounded-2xl border p-4"
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-[var(--accent-text)]" />
                    <h2
                      id="featured-notes-heading"
                      className="font-display text-sm font-bold text-[var(--text-primary)]"
                    >
                      Featured Free Notes
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectTab('notes')}
                    className="text-xs font-semibold text-[var(--accent-text)] hover:underline cursor-pointer"
                  >
                    All Notes
                  </button>
                </div>
                <ul className="divide-y divide-[var(--border-subtle)]">
                  {filteredNotes.map((note) => (
                    <li key={note.id} className="py-2.5 first:pt-0 last:pb-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-[var(--text-muted)]">
                            {note.program} • {note.semester} • {note.subject}
                          </p>
                          <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                            {note.title}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-lg bg-[var(--bg-surface-muted)] px-2 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                          {note.pages}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {filteredPyqs.length > 0 && (
              <section
                aria-labelledby="recent-pyqs-heading"
                className="app-surface rounded-2xl border p-4"
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-[var(--accent-text)]" />
                    <h2
                      id="recent-pyqs-heading"
                      className="font-display text-sm font-bold text-[var(--text-primary)]"
                    >
                      Recent PYQs
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectTab('pyqs')}
                    className="text-xs font-semibold text-[var(--accent-text)] hover:underline cursor-pointer"
                  >
                    All PYQs
                  </button>
                </div>
                <ul className="divide-y divide-[var(--border-subtle)]">
                  {filteredPyqs.map((pyq) => (
                    <li key={pyq.id} className="py-2.5 first:pt-0 last:pb-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-[var(--text-muted)]">
                            {pyq.university} • {pyq.course}
                          </p>
                          <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                            {pyq.title}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-lg bg-[var(--bg-surface-muted)] px-2 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                          {pyq.years}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </>
      )}

      {/* Clean Ad-Free Promise Banner */}
      <footer className="app-surface-muted flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-center text-xs text-[var(--text-secondary)]">
        <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
        <span>
          UP Nursing Hub — 100% Free &amp; Ad-Free study hub for B.Sc. Nursing, GNM, ANM &amp; Post Basic students.
        </span>
      </footer>
    </div>
  )
}
