import { useState, useCallback } from 'react'
import { applyTheme, getSavedTheme } from '../core/theme'

type Theme = 'light' | 'dark' | 'system'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getSavedTheme)

  const changeTheme = useCallback((next: Theme) => {
    applyTheme(next)
    setTheme(next)
  }, [])

  return { theme, changeTheme }
}
