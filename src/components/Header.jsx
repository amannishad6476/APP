import {
  Bell,
  BookOpen,
  FileText,
  Home,
  PlayCircle,
  Share2,
} from 'lucide-react'
import { NAV_TABS } from '../data/mockData'
import ThemeSwitcher from './ThemeSwitcher'

const TAB_ICONS = {
  home: Home,
  notes: BookOpen,
  pyqs: FileText,
  updates: Bell,
  lectures: PlayCircle,
}

export default function Header({ activeTab, onSelectTab, onOpenAbout }) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md">
      <div className="mx-auto max-w-5xl px-4 py-3 sm:px-6">
        <div className="flex items-start justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="group flex min-w-0 items-center gap-3 text-left cursor-pointer"
          >
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white shadow-xs transition-transform group-hover:scale-[1.03]"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 5v14" />
                <path d="M5 12h14" />
                <rect x="3" y="3" width="18" height="18" rx="4" strokeOpacity="0.35" />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-display truncate text-base font-bold tracking-tight text-[var(--text-primary)] sm:text-lg">
                  UP Nursing Hub
                </h1>
                <span className="hidden rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[var(--accent-text)] uppercase sm:inline-block">
                  Ad-Free
                </span>
              </div>
              <p className="mt-0.5 text-xs leading-snug text-[var(--text-secondary)] sm:text-[13px]">
                Free Notes, PYQs, Counseling &amp; Scholarship Updates for UP Nursing Students
              </p>
            </div>
          </button>

          <div className="flex shrink-0 items-center gap-1.5 pt-0.5">
            <button
              type="button"
              onClick={onOpenAbout}
              aria-label="About and Share App"
              title="About & Share App"
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] px-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <Share2 className="h-3.5 w-3.5 text-[var(--accent-text)]" />
              <span className="hidden sm:inline">Share</span>
            </button>
            <ThemeSwitcher />
          </div>
        </div>

        {/* Desktop navigation tabs */}
        <nav
          aria-label="Primary navigation"
          className="mt-3 hidden items-center gap-1 border-t border-[var(--border-subtle)] pt-2.5 md:flex"
        >
          {NAV_TABS.map((tab) => {
            const Icon = TAB_ICONS[tab.id]
            const isActive = activeTab === tab.id

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] font-semibold'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-4 w-4" strokeWidth={isActive ? 2.3 : 1.9} />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
