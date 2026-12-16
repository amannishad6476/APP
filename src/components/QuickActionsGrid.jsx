import {
  Award,
  Building2,
  ChevronRight,
  Compass,
  GraduationCap,
} from 'lucide-react'
import { QUICK_ACTIONS } from '../data/mockData'

const ACTION_STYLES = {
  counseling: {
    icon: Compass,
    iconBox: 'bg-teal-500/12 text-teal-600 dark:text-teal-400',
    badge: 'bg-teal-500/10 text-teal-700 dark:text-teal-300',
  },
  scholarship: {
    icon: GraduationCap,
    iconBox: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400',
    badge: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  },
  results: {
    icon: Award,
    iconBox: 'bg-sky-500/12 text-sky-600 dark:text-sky-400',
    badge: 'bg-sky-500/10 text-sky-700 dark:text-sky-300',
  },
  admissions: {
    icon: Building2,
    iconBox: 'bg-amber-500/12 text-amber-600 dark:text-amber-400',
    badge: 'bg-amber-500/10 text-amber-700 dark:text-amber-300',
  },
}

export default function QuickActionsGrid({ onOpenCategory }) {
  return (
    <section aria-labelledby="quick-actions-heading">
      <div className="mb-3 flex items-center justify-between">
        <h2
          id="quick-actions-heading"
          className="font-display text-sm font-bold tracking-tight text-[var(--text-primary)] sm:text-base"
        >
          Priority Quick Actions
        </h2>
        <span className="text-xs font-medium text-[var(--text-muted)]">
          Quick Student Portals
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {QUICK_ACTIONS.map((action) => {
          const style = ACTION_STYLES[action.id]
          const Icon = style.icon

          return (
            <button
              key={action.id}
              type="button"
              onClick={() => onOpenCategory(action.id)}
              className="app-surface group flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all hover:border-[var(--border-strong)] active:scale-[0.98] sm:p-4 cursor-pointer"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${style.iconBox}`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={2.1} />
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide ${style.badge}`}
                  >
                    {action.badge}
                  </span>
                </div>

                <h3 className="font-display mt-3 flex items-center justify-between gap-1 text-sm font-bold text-[var(--text-primary)] sm:text-[15px]">
                  <span>{action.title}</span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent-text)]" />
                </h3>

                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {action.description}
                </p>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}
