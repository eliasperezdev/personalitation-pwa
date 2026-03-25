import { useState, useEffect } from 'react'
import { PWA_CONFIG } from '../config/pwa.config'

export function UpdateBanner() {
  const [updateReady, setUpdateReady] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null)

  useEffect(() => {
    if (!PWA_CONFIG.FEATURES.UPDATE_BANNER) return
    if (!('serviceWorker' in navigator)) return

    navigator.serviceWorker.ready.then((reg) => {
      setRegistration(reg)

      reg.addEventListener('updatefound', () => {
        const newWorker = reg.installing
        if (!newWorker) return
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            setUpdateReady(true)
          }
        })
      })
    })
  }, [])

  if (!PWA_CONFIG.FEATURES.UPDATE_BANNER) return null
  if (!updateReady || dismissed) return null

  function applyUpdate() {
    registration?.waiting?.postMessage({ type: 'SKIP_WAITING' })
    window.location.reload()
  }

  return (
    <div className="w-full bg-sky-50 dark:bg-sky-950 border-b border-sky-200 dark:border-sky-800 px-4 py-3 flex items-center justify-between gap-4 text-sm">
      <p className="text-sky-800 dark:text-sky-200">
        Hay una nueva versión disponible
      </p>
      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={applyUpdate}
          className="px-3 py-1 rounded bg-sky-600 text-white hover:bg-sky-700 transition-colors"
        >
          Actualizar ahora
        </button>
        <button
          onClick={() => setDismissed(true)}
          aria-label="Cerrar aviso"
          className="text-sky-600 dark:text-sky-400 hover:text-sky-800 dark:hover:text-sky-200 text-lg leading-none"
        >
          ×
        </button>
      </div>
    </div>
  )
}
