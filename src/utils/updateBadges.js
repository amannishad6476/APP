export const STATUS_STYLES = {
  New: 'bg-teal-500/12 text-teal-700 dark:text-teal-300 border-teal-500/20',
  Active: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/20',
  'Closing Soon': 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/25',
  Declared: 'bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-500/20',
}

export const CATEGORY_STYLES = {
  counseling: 'bg-teal-500/10 text-teal-700 dark:text-teal-300',
  scholarship: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  results: 'bg-sky-500/10 text-sky-700 dark:text-sky-300',
  admissions: 'bg-amber-500/10 text-amber-700 dark:text-amber-300',
}

export function getStatusStyle(status) {
  return (
    STATUS_STYLES[status] ||
    'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
  )
}

export function getCategoryStyle(category) {
  return CATEGORY_STYLES[category] || 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
}
