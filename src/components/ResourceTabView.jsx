import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Bookmark,
  BookmarkCheck,
  BookOpen,
  FileText,
  Filter,
  PlayCircle,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import { LECTURES_PREVIEW } from '../data/mockData'
import {
  STUDY_COURSES,
  STUDY_ITEMS,
  STUDY_SUBJECTS,
  STUDY_TERMS,
} from '../data/studyData'
import { buildAskAiPrompt, copyTextToClipboard } from '../utils/studyHelpers'
import StudyReaderModal from './StudyReaderModal'
import Toast from './Toast'

function FilterRow({ label, options, value, onChange }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-16 shrink-0 text-[11px] font-semibold text-[var(--text-muted)] uppercase">
        {label}
      </span>
      <div className="flex flex-1 items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {options.map((option) => {
          const isActive = value === option
          return (
            <button
              key={option}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(option)}
              className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'border-transparent bg-[var(--accent-soft)] font-semibold text-[var(--accent-text)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
              }`}
            >
              {option}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function ResourceTabView({
  tabId,
  isSaved,
  onToggleSave,
  selectedStudyItem,
  onSelectStudyItem,
}) {
  const [courseFilter, setCourseFilter] = useState('All')
  const [termFilter, setTermFilter] = useState('All')
  const [subjectFilter, setSubjectFilter] = useState('All')
  const [savedOnly, setSavedOnly] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const toastTimerRef = useRef(null)

  useEffect(() => {
    setCourseFilter('All')
    setTermFilter('All')
    setSubjectFilter('All')
    setSavedOnly(false)
  }, [tabId])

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
    }, 3600)
  }

  async function handleAskAi(item) {
    const prompt = buildAskAiPrompt(item)
    const copied = await copyTextToClipboard(prompt)
    showToast(
      copied
        ? 'Study prompt copied — paste into ChatGPT or any AI to explore this topic'
        : 'Unable to access clipboard — please try again'
    )
  }

  const itemType = tabId === 'pyqs' ? 'pyq' : 'note'

  const tabItems = useMemo(
    () => STUDY_ITEMS.filter((item) => item.type === itemType),
    [itemType]
  )

  const savedTabCount = useMemo(
    () => tabItems.filter((item) => isSaved(item.id)).length,
    [tabItems, isSaved]
  )

  const termOptions = useMemo(() => {
    const base =
      courseFilter === 'All'
        ? tabItems
        : tabItems.filter((item) => item.course === courseFilter)
    const presentTerms = new Set(base.map((item) => item.term))
    return ['All', ...STUDY_TERMS.filter((t) => t !== 'All' && presentTerms.has(t))]
  }, [tabItems, courseFilter])

  useEffect(() => {
    if (!termOptions.includes(termFilter)) {
      setTermFilter('All')
    }
  }, [termOptions, termFilter])

  const filteredItems = useMemo(() => {
    return tabItems.filter((item) => {
      if (savedOnly && !isSaved(item.id)) return false
      if (courseFilter !== 'All' && item.course !== courseFilter) return false
      if (termFilter !== 'All' && item.term !== termFilter) return false
      if (subjectFilter !== 'All' && item.subject !== subjectFilter) return false
      return true
    })
  }, [tabItems, savedOnly, isSaved, courseFilter, termFilter, subjectFilter])

  const hasActiveFilters =
    courseFilter !== 'All' || termFilter !== 'All' || subjectFilter !== 'All' || savedOnly

  function resetFilters() {
    setCourseFilter('All')
    setTermFilter('All')
    setSubjectFilter('All')
    setSavedOnly(false)
  }

  // Lectures tab remains a clean Part 1 placeholder until Lectures Part
  if (tabId === 'lectures') {
    return (
      <div className="space-y-4">
        <div>
          <h2 className="font-display flex items-center gap-2 text-lg font-bold text-[var(--text-primary)]">
            <PlayCircle className="h-4.5 w-4.5 text-[var(--accent-text)]" />
            <span>Curated Video Lectures</span>
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
            Focused concept revisions &amp; UP CNET / semester exam playlists (placeholder data)
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LECTURES_PREVIEW.map((item) => (
            <article
              key={item.id}
              className="app-surface flex flex-col justify-between rounded-2xl border p-4"
            >
              <div>
                <p className="text-[11px] font-semibold text-[var(--accent-text)]">
                  {item.subject} • {item.level}
                </p>
                <h3 className="mt-1.5 text-sm font-semibold leading-snug text-[var(--text-primary)]">
                  {item.title}
                </h3>
              </div>
              <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs">
                <span className="text-[var(--text-secondary)]">Ad-free study playlist</span>
                <span className="rounded-lg bg-[var(--bg-surface-muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-primary)]">
                  {item.duration}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    )
  }

  const isPyq = tabId === 'pyqs'
  const HeaderIcon = isPyq ? FileText : BookOpen

  return (
    <div className="space-y-4">
      {/* Section Header + Saved Toggle Pill */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display flex items-center gap-2 text-lg font-bold text-[var(--text-primary)]">
            <HeaderIcon className="h-4.5 w-4.5 text-[var(--accent-text)]" />
            <span>{isPyq ? 'Previous Year Question Papers (PYQs)' : 'Free Nursing Notes'}</span>
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
            {isPyq
              ? 'ABVMU, KGMU & UPSMF solved question banks aligned with UP Nursing syllabus'
              : 'High-yield exam notes & clinical checklists aligned with ABVMU & KGMU syllabus'}
          </p>
        </div>

        <button
          type="button"
          aria-pressed={savedOnly}
          onClick={() => setSavedOnly((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
            savedOnly
              ? 'border-transparent bg-[var(--accent-soft)] text-[var(--accent-text)]'
              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
          }`}
        >
          {savedOnly ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
          <span>Saved</span>
          <span className="rounded-full bg-[var(--bg-surface-muted)] px-1.5 py-0.2 text-[10px] font-bold text-[var(--text-primary)]">
            {savedTabCount}
          </span>
        </button>
      </div>

      {/* Multi-Level Horizontal Filter Controls */}
      <div className="app-surface space-y-2.5 rounded-2xl border p-3.5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-secondary)]">
            <Filter className="h-3.5 w-3.5 text-[var(--accent-text)]" />
            <span>
              Showing {filteredItems.length} of {tabItems.length} {isPyq ? 'PYQs' : 'Notes'}
            </span>
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent-text)] hover:underline cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          )}
        </div>

        <FilterRow
          label="Course"
          options={STUDY_COURSES}
          value={courseFilter}
          onChange={setCourseFilter}
        />
        <FilterRow
          label="Term"
          options={termOptions}
          value={termFilter}
          onChange={setTermFilter}
        />
        <FilterRow
          label="Subject"
          options={STUDY_SUBJECTS}
          value={subjectFilter}
          onChange={setSubjectFilter}
        />
      </div>

      {/* Cards Grid or Empty Filter State */}
      {filteredItems.length === 0 ? (
        <div className="app-surface rounded-2xl border p-8 text-center">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            {savedOnly
              ? `No saved ${isPyq ? 'PYQs' : 'notes'} matching your current filters`
              : `No ${isPyq ? 'PYQs' : 'notes'} match this filter combination`}
          </p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            {savedOnly
              ? 'Tap "Save Offline" on any card to bookmark it for quick offline access.'
              : 'Try broadening the course, term, or subject filter.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-3.5 rounded-xl bg-[var(--accent-soft)] px-4 py-2 text-xs font-semibold text-[var(--accent-text)] cursor-pointer"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="grid gap-3.5 sm:grid-cols-2">
          {filteredItems.map((item) => {
            const bookmarked = isSaved(item.id)

            return (
              <article
                key={item.id}
                className="app-surface flex flex-col justify-between rounded-2xl border p-4 transition-colors hover:border-[var(--border-strong)]"
              >
                <div>
                  {/* Course/Term & Pattern Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-text)]">
                      {item.course} • {item.term}
                    </span>
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]">
                      {item.pattern}
                    </span>
                  </div>

                  {/* Topic Title & Summary */}
                  <button
                    type="button"
                    onClick={() => onSelectStudyItem(item)}
                    className="mt-2.5 block w-full text-left cursor-pointer"
                  >
                    <h3 className="text-sm font-semibold leading-snug text-[var(--text-primary)] hover:text-[var(--accent-text)] sm:text-[15px]">
                      {item.title}
                    </h3>
                  </button>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.summary}
                  </p>

                  {/* Subject & Size Metadata */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="rounded-md bg-[var(--bg-surface-muted)] px-2 py-0.5 font-medium text-[var(--text-primary)]">
                      {item.subject}
                    </span>
                    <span className="text-[var(--text-muted)]">{item.sizeInfo}</span>
                  </div>
                </div>

                {/* 3 Quick Action Buttons */}
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3">
                  <button
                    type="button"
                    onClick={() => onSelectStudyItem(item)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-teal-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-700 cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Read / View</span>
                  </button>

                  <button
                    type="button"
                    aria-pressed={bookmarked}
                    onClick={() => onToggleSave(item.id)}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      bookmarked
                        ? 'border-transparent bg-[var(--accent-soft)] text-[var(--accent-text)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {bookmarked ? (
                      <>
                        <BookmarkCheck className="h-3.5 w-3.5" />
                        <span>Saved</span>
                      </>
                    ) : (
                      <>
                        <Bookmark className="h-3.5 w-3.5" />
                        <span>Save Offline</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAskAi(item)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                    <span>Ask AI</span>
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {/* Distraction-Free Reader Modal */}
      <StudyReaderModal
        item={selectedStudyItem}
        isSaved={selectedStudyItem ? isSaved(selectedStudyItem.id) : false}
        onToggleSave={onToggleSave}
        onAskAi={handleAskAi}
        onClose={() => onSelectStudyItem(null)}
      />

      <Toast message={toastMessage} />
    </div>
  )
}
