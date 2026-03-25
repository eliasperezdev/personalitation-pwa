import { useState, useEffect } from 'react'
import { PWA_CONFIG } from '../config/pwa.config'

export function ConnectionStatus() {
  const [online, setOnline] = useState(navigator.onLine)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    if (!PWA_CONFIG.FEATURES.CONNECTION_STATUS) return

    function handleOnline() { setOnline(true); setDismissed(false) }
    function handleOffline() { setOnline(false); setDismissed(false) }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  if (!PWA_CONFIG.FEATURES.CONNECTION_STATUS) return null
  if (online || dismissed) return null

  return (
    <div className="w-full bg-zinc-100 dark:bg-zinc-800 border-b border-zinc-300 dark:border-zinc-600 px-4 py-3 flex items-center justify-between gap-4 text-sm">
      <p className="text-zinc-600 dark:text-zinc-300">
        Sin conexión — la app sigue funcionando normalmente
      </p>
      <button
        onClick={() => setDismissed(true)}
        aria-label="Cerrar aviso"
        className="text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-200 text-lg leading-none"
      >
        ×
      </button>
    </div>
  )
}
