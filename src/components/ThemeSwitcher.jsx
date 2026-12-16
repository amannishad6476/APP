import { Moon, Sparkles, Sun } from 'lucide-react'
import { THEMES, useTheme } from '../context/ThemeContext'

const THEME_ICONS = {
  light: Sun,
  dark: Moon,
  amoled: Sparkles,
}

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className="inline-flex shrink-0 items-center gap-0.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-0.5"
    >
      {THEMES.map((item) => {
        const Icon = THEME_ICONS[item.id]
        const isActive = theme === item.id

        return (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={`${item.label} theme`}
            title={`${item.label} mode`}
            onClick={() => setTheme(item.id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
              isActive
                ? 'bg-[var(--bg-surface)] text-[var(--accent-text)] shadow-xs ring-1 ring-[var(--border-subtle)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />
            <span className="hidden sm:inline">{item.label}</span>
          </button>
        )
      })}
    </div>
  )
}
