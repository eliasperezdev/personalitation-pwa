type Theme = 'light' | 'dark' | 'system'

const STORAGE_KEY = 'pwa-theme'

function getSystemPreference(): 'light' | 'dark' {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function getSavedTheme(): Theme {
  return (localStorage.getItem(STORAGE_KEY) as Theme) ?? 'system'
}

export function getResolvedTheme(): 'light' | 'dark' {
  const saved = getSavedTheme()
  return saved === 'system' ? getSystemPreference() : saved
}

export function applyTheme(theme: Theme): void {
  const resolved = theme === 'system' ? getSystemPreference() : theme
  document.documentElement.classList.toggle('dark', resolved === 'dark')
  localStorage.setItem(STORAGE_KEY, theme)
}

export function initTheme(): void {
  applyTheme(getSavedTheme())

  // Actualizar si cambia la preferencia del sistema y el usuario tiene 'system'
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (getSavedTheme() === 'system') applyTheme('system')
  })
}
