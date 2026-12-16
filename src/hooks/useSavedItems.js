import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'upnh-saved-study-ids'

function readSavedIds() {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function useSavedItems() {
  const [savedIds, setSavedIds] = useState(readSavedIds)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds))
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [savedIds])

  const isSaved = useCallback(
    (id) => savedIds.includes(id),
    [savedIds]
  )

  const toggleSaved = useCallback((id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }, [])

  return { savedIds, isSaved, toggleSaved }
}
