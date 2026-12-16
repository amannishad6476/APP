import { useMemo, useState } from 'react'
import {
  BookOpen,
  Clock,
  ExternalLink,
  PlayCircle,
  Sparkles,
  Video,
} from 'lucide-react'
import {
  STUDY_COURSES,
  STUDY_ITEMS,
  STUDY_SUBJECTS,
} from '../data/studyData'

export default function LecturesView({ onOpenStudyItem, onSelectTab }) {
  const [courseFilter, setCourseFilter] = useState('All')

  const subjectPlaylists = useMemo(() => {
    const subjects = STUDY_SUBJECTS.filter((s) => s !== 'All')

    return subjects
      .map((subject) => {
        const items = STUDY_ITEMS.filter(
          (item) =>
            item.subject === subject &&
            (courseFilter === 'All' || item.course === courseFilter)
        )
        if (items.length === 0) return null

        const activeVideoItem = items.find((item) => Boolean(item.videoUrl))
        const activePlaylistItem = items.find((item) => Boolean(item.playlistId))
        const courses = [...new Set(items.map((item) => item.course))]
        const patterns = [...new Set(items.map((item) => item.pattern))]

        return {
          subject,
          items,
          courses,
          patterns,
          videoUrl: activeVideoItem?.videoUrl || null,
          playlistId: activePlaylistItem?.playlistId || null,
        }
      })
      .filter(Boolean)
  }, [courseFilter])

  const livePlaylistsCount = subjectPlaylists.filter(
    (p) => Boolean(p.videoUrl || p.playlistId)
  ).length

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display flex items-center gap-2 text-lg font-bold text-[var(--text-primary)]">
            <PlayCircle className="h-4.5 w-4.5 text-[var(--accent-text)]" />
            <span>Video Lectures — Coming Soon</span>
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
            Subject-wise UP Nursing playlists aligned with ABVMU &amp; KGMU syllabus patterns.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-[11px] font-semibold text-[var(--accent-text)]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>
            {livePlaylistsCount > 0
              ? `${livePlaylistsCount} Live Playlists`
              : 'Next Release Preview'}
          </span>
        </span>
      </div>

      {/* Encouraging Coming Soon Banner */}
      <section className="app-surface rounded-2xl border p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-text)]">
              <Video className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-[var(--text-primary)] sm:text-base">
                Ad-Free Nursing Video Lectures Coming in the Next Release
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                We&apos;re curating distraction-free, exam-focused video playlists for every ABVMU,
                KGMU, and UPSMF subject. While lectures are being finalized, you can revise every
                planned topic right away using our free Notes and solved PYQs.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectTab('notes')}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-teal-700 cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Explore Free Notes</span>
          </button>
        </div>
      </section>

      {/* Course Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {STUDY_COURSES.map((course) => {
          const isActive = courseFilter === course
          return (
            <button
              key={course}
              type="button"
              aria-pressed={isActive}
              onClick={() => setCourseFilter(course)}
              className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'border-transparent bg-[var(--accent-soft)] font-semibold text-[var(--accent-text)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
              }`}
            >
              {course}
            </button>
          )
        })}
      </div>

      {/* Subject-wise Playlist Cards */}
      {subjectPlaylists.length === 0 ? (
        <div className="app-surface rounded-2xl border p-8 text-center">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            No lecture playlists listed for {courseFilter} yet
          </p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Switch to All courses to view the complete planned subject roadmap.
          </p>
          <button
            type="button"
            onClick={() => setCourseFilter('All')}
            className="mt-3 rounded-xl bg-[var(--accent-soft)] px-4 py-2 text-xs font-semibold text-[var(--accent-text)] cursor-pointer"
          >
            Show all courses
          </button>
        </div>
      ) : (
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {subjectPlaylists.map((playlist) => {
            const hasLiveVideo = Boolean(playlist.videoUrl || playlist.playlistId)
            const resolvedUrl =
              playlist.videoUrl ||
              (playlist.playlistId
                ? `https://www.youtube.com/playlist?list=${playlist.playlistId}`
                : null)
            const leadItem = playlist.items[0]

            return (
              <article
                key={playlist.subject}
                className="app-surface flex flex-col justify-between rounded-2xl border p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--bg-surface-muted)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                      {playlist.courses.join(' • ')}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        hasLiveVideo
                          ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                          : 'bg-amber-500/12 text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      <Clock className="h-3 w-3" />
                      <span>{hasLiveVideo ? 'Available' : 'Coming Soon'}</span>
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-sm font-bold text-[var(--text-primary)] sm:text-[15px]">
                    {playlist.subject}
                  </h3>

                  <p className="mt-1 text-[11px] font-medium text-[var(--accent-text)]">
                    {playlist.patterns.slice(0, 2).join(' • ')} • {playlist.items.length}{' '}
                    {playlist.items.length === 1 ? 'Unit Ready' : 'Units Ready'}
                  </p>

                  <ul className="mt-2.5 space-y-1 text-xs text-[var(--text-secondary)]">
                    {playlist.items.slice(0, 2).map((item) => (
                      <li key={item.id} className="truncate">
                        • {item.title}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-3">
                  {resolvedUrl ? (
                    <a
                      href={resolvedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-700"
                    >
                      <span>Watch Playlist</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenStudyItem(leadItem)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                      <span>Read Linked {leadItem.type === 'pyq' ? 'PYQ' : 'Notes'}</span>
                    </button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
