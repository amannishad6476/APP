import {
  ArrowRight,
  Bell,
  BookOpen,
  CalendarClock,
  ChevronRight,
  FileText,
  ShieldCheck,
} from 'lucide-react'
import { COURSE_FULL_NAMES, STUDY_ITEMS } from '../data/studyData'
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
  onOpenStudyItem,
  onOpenAbout,
}) {
  const trimmed = searchQuery.trim()

  const allNotes = STUDY_ITEMS.filter((item) => item.type === 'note')
  const allPyqs = STUDY_ITEMS.filter((item) => item.type === 'pyq')

  const matchedUpdates = UP_UPDATES.filter((item) =>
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

  const matchedNotes = allNotes.filter((item) =>
    matchesQuery(
      [
        item.title,
        item.course,
        COURSE_FULL_NAMES[item.course],
        item.term,
        item.subject,
        item.pattern,
        item.summary,
      ],
      trimmed
    )
  )

  const matchedPyqs = allPyqs.filter((item) =>
    matchesQuery(
      [
        item.title,
        item.course,
        COURSE_FULL_NAMES[item.course],
        item.term,
        item.subject,
        item.pattern,
        item.summary,
      ],
      trimmed
    )
  )

  const totalMatches = matchedUpdates.length + matchedNotes.length + matchedPyqs.length

  return (
    <div className="space-y-6">
      <SearchBar value={searchQuery} onChange={onSearchChange} />

      {trimmed ? (
        <section aria-label="Global search results" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-medium text-[var(--text-secondary)]">
              Found <strong className="text-[var(--text-primary)]">{totalMatches}</strong>{' '}
              {totalMatches === 1 ? 'result' : 'results'} across Notes, PYQs &amp; Updates for
              &ldquo;{trimmed}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="text-xs font-semibold text-[var(--accent-text)] hover:underline cursor-pointer"
            >
              Clear search
            </button>
          </div>

          {totalMatches === 0 ? (
            <div className="app-surface rounded-2xl border p-6 text-center">
              <p className="text-sm font-medium text-[var(--text-primary)]">
                No matching study notes, PYQs, or updates found
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Try searching for Anatomy, MSN, OBG, ABVMU, KGMU, CNET, Scholarship, or GNM.
              </p>
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="mt-3 rounded-xl bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-text)] cursor-pointer"
              >
                Reset search
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {matchedNotes.length > 0 && (
                <div className="app-surface rounded-2xl border p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <h2 className="font-display flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                      <BookOpen className="h-4 w-4 text-[var(--accent-text)]" />
                      <span>Notes ({matchedNotes.length})</span>
                    </h2>
                    <button
                      type="button"
                      onClick={() => onSelectTab('notes')}
                      className="text-xs font-semibold text-[var(--accent-text)] hover:underline cursor-pointer"
                    >
                      Open Notes Hub
                    </button>
                  </div>
                  <ul className="divide-y divide-[var(--border-subtle)]">
                    {matchedNotes.map((note) => (
                      <li key={note.id} className="py-2 first:pt-0 last:pb-0">
                        <button
                          type="button"
                          onClick={() => onOpenStudyItem(note)}
                          className="group flex w-full items-center justify-between gap-3 py-1 text-left cursor-pointer"
                        >
                          <div className="min-w-0">
                            <p className="text-[11px] font-medium text-[var(--accent-text)]">
                              {note.course} • {note.term} • {note.subject}
                            </p>
                            <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-text)]">
                              {note.title}
                            </p>
                          </div>
                          <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-text)]" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {matchedPyqs.length > 0 && (
                <div className="app-surface rounded-2xl border p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <h2 className="font-display flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                      <FileText className="h-4 w-4 text-[var(--accent-text)]" />
                      <span>PYQs ({matchedPyqs.length})</span>
                    </h2>
                    <button
                      type="button"
                      onClick={() => onSelectTab('pyqs')}
                      className="text-xs font-semibold text-[var(--accent-text)] hover:underline cursor-pointer"
                    >
                      Open PYQs Hub
                    </button>
                  </div>
                  <ul className="divide-y divide-[var(--border-subtle)]">
                    {matchedPyqs.map((pyq) => (
                      <li key={pyq.id} className="py-2 first:pt-0 last:pb-0">
                        <button
                          type="button"
                          onClick={() => onOpenStudyItem(pyq)}
                          className="group flex w-full items-center justify-between gap-3 py-1 text-left cursor-pointer"
                        >
                          <div className="min-w-0">
                            <p className="text-[11px] font-medium text-[var(--accent-text)]">
                              {pyq.course} • {pyq.term} • {pyq.pattern}
                            </p>
                            <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-text)]">
                              {pyq.title}
                            </p>
                          </div>
                          <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-text)]" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {matchedUpdates.length > 0 && (
                <div className="app-surface rounded-2xl border p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <h2 className="font-display flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                      <Bell className="h-4 w-4 text-[var(--accent-text)]" />
                      <span>Updates &amp; Portals ({matchedUpdates.length})</span>
                    </h2>
                    <button
                      type="button"
                      onClick={() => onOpenUpdateCategory('all')}
                      className="text-xs font-semibold text-[var(--accent-text)] hover:underline cursor-pointer"
                    >
                      Open Updates
                    </button>
                  </div>
                  <ul className="divide-y divide-[var(--border-subtle)]">
                    {matchedUpdates.map((upd) => (
                      <li key={upd.id} className="py-2 first:pt-0 last:pb-0">
                        <button
                          type="button"
                          onClick={() => onOpenUpdateItem(upd)}
                          className="group flex w-full items-center justify-between gap-3 py-1 text-left cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${getCategoryStyle(
                                  upd.category
                                )}`}
                              >
                                {upd.categoryLabel}
                              </span>
                              <span className="text-[11px] text-[var(--text-muted)]">
                                {upd.course} • {upd.authority}
                              </span>
                            </div>
                            <p className="mt-1 text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-text)]">
                              {upd.title}
                            </p>
                          </div>
                          <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-text)]" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </section>
      ) : (
        <>
          <QuickActionsGrid onOpenCategory={onOpenUpdateCategory} />

          {/* Latest Updates Preview */}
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
              {UP_UPDATES.slice(0, 4).map((item) => (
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

          {/* Notes & PYQs Quick Previews */}
          <div className="grid gap-4 md:grid-cols-2">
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
                  All Notes ({allNotes.length})
                </button>
              </div>
              <ul className="divide-y divide-[var(--border-subtle)]">
                {allNotes.slice(0, 3).map((note) => (
                  <li key={note.id} className="py-2 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => onOpenStudyItem(note)}
                      className="group flex w-full items-start justify-between gap-2 py-0.5 text-left cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-[var(--text-muted)]">
                          {note.course} • {note.term} • {note.subject}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-text)]">
                          {note.title}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-lg bg-[var(--bg-surface-muted)] px-2 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                        {note.pattern}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>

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
                  All PYQs ({allPyqs.length})
                </button>
              </div>
              <ul className="divide-y divide-[var(--border-subtle)]">
                {allPyqs.slice(0, 3).map((pyq) => (
                  <li key={pyq.id} className="py-2 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => onOpenStudyItem(pyq)}
                      className="group flex w-full items-start justify-between gap-2 py-0.5 text-left cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-[var(--text-muted)]">
                          {pyq.course} • {pyq.term} • {pyq.subject}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-text)]">
                          {pyq.title}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-lg bg-[var(--bg-surface-muted)] px-2 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                        {pyq.pattern}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </>
      )}

      {/* Clean Ad-Free Promise & About/Share Footer */}
      <footer className="app-surface-muted flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-xs text-[var(--text-secondary)]">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
          <span>
            UP Nursing Hub — 100% Free &amp; Ad-Free study hub for UP Nursing students.
          </span>
        </div>
        <button
          type="button"
          onClick={onOpenAbout}
          className="font-semibold text-[var(--accent-text)] hover:underline cursor-pointer"
        >
          About &amp; Share
        </button>
      </footer>
    </div>
  )
}
