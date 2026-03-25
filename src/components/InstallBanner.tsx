import { useState } from 'react'
import { useInstallPrompt } from '../hooks/useInstallPrompt'
import { PWA_CONFIG } from '../config/pwa.config'

export function InstallBanner() {
  const { available, triggerInstall } = useInstallPrompt()
  const [dismissed, setDismissed] = useState(false)

  if (!PWA_CONFIG.FEATURES.INSTALL_BANNER) return null
  if (!available || dismissed) return null

  return (
    <div className="w-full bg-violet-50 dark:bg-violet-950 border-t border-violet-200 dark:border-violet-800 px-4 py-3 flex items-center justify-between gap-4 text-sm">
      <p className="text-violet-800 dark:text-violet-200">
        Instalá la app para usarla sin internet, siempre a mano
      </p>
      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={triggerInstall}
          className="px-3 py-1 rounded bg-violet-600 text-white hover:bg-violet-700 transition-colors"
        >
          Instalar
        </button>
        <button
          onClick={() => setDismissed(true)}
          aria-label="Cerrar aviso"
          className="text-violet-600 dark:text-violet-400 hover:text-violet-800 dark:hover:text-violet-200 text-lg leading-none"
        >
          ×
        </button>
      </div>
    </div>
  )
}
