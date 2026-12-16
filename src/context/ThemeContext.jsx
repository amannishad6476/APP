import { createContext, useContext, useEffect, useState } from 'react'

const THEME_STORAGE_KEY = 'upnh-theme'

export const THEMES = [
  { id: 'light', label: 'Light', metaColor: '#f8fafc' },
  { id: 'dark', label: 'Dark', metaColor: '#0b1120' },
  { id: 'amoled', label: 'AMOLED', metaColor: '#000000' },
]

const ThemeContext = createContext({
  theme: 'light',
  setTheme: () => {},
})

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light'
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'light' || saved === 'dark' || saved === 'amoled') {
      return saved
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    const meta = document.querySelector('meta[name="theme-color"]')
    const activeTheme = THEMES.find((t) => t.id === theme)
    if (meta && activeTheme) {
      meta.setAttribute('content', activeTheme.metaColor)
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
