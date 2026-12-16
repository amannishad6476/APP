import {
  Bell,
  BookOpen,
  FileText,
  Home,
  PlayCircle,
} from 'lucide-react'
import { NAV_TABS } from '../data/mockData'

const TAB_ICONS = {
  home: Home,
  notes: BookOpen,
  pyqs: FileText,
  updates: Bell,
  lectures: PlayCircle,
}

export default function BottomNav({ activeTab, onSelectTab }) {
  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-subtle)] bg-[var(--bg-nav)] backdrop-blur-lg pb-safe md:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-5 px-1.5 pt-1.5">
        {NAV_TABS.map((tab) => {
          const Icon = TAB_ICONS[tab.id]
          const isActive = activeTab === tab.id

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className="group flex flex-col items-center justify-center gap-0.5 py-1 text-center cursor-pointer"
            >
              <span
                className={`flex h-8 w-12 items-center justify-center rounded-full transition-colors ${
                  isActive
                    ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                    : 'text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-[19px] w-[19px]" strokeWidth={isActive ? 2.4 : 1.9} />
              </span>
              <span
                className={`text-[11px] leading-tight transition-colors ${
                  isActive
                    ? 'font-semibold text-[var(--accent-text)]'
                    : 'font-medium text-[var(--text-secondary)]'
                }`}
              >
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
