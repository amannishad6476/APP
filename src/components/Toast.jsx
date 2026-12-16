import { Info } from 'lucide-react'

export default function Toast({ message }) {
  if (!message) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-1/2 z-[60] flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] shadow-lg md:bottom-6"
    >
      <Info className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
      <span className="truncate">{message}</span>
    </div>
  )
}
