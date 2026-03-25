import { useState } from 'react'
import { useBackup } from '../hooks/useBackup'
import { PWA_CONFIG } from '../config/pwa.config'

export function BackupBanner() {
  const { showWarning, daysSinceLastBackup, doExport, exporting } = useBackup()
  const [dismissed, setDismissed] = useState(false)

  if (!PWA_CONFIG.FEATURES.BACKUP) return null
  if (!showWarning || dismissed) return null

  const mensaje =
    daysSinceLastBackup === null
      ? 'Todavía no hiciste una copia de seguridad'
      : `Tu última copia de seguridad fue hace ${daysSinceLastBackup} días`

  return (
    <div className="w-full bg-amber-50 dark:bg-amber-950 border-b border-amber-200 dark:border-amber-800 px-4 py-3 flex items-center justify-between gap-4 text-sm">
      <p className="text-amber-800 dark:text-amber-200">{mensaje}</p>
      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={doExport}
          disabled={exporting}
          className="px-3 py-1 rounded bg-amber-600 text-white hover:bg-amber-700 disabled:opacity-50 transition-colors"
        >
          {exporting ? 'Guardando…' : 'Guardar copia'}
        </button>
        <button
          onClick={() => setDismissed(true)}
          aria-label="Cerrar aviso"
          className="text-amber-600 dark:text-amber-400 hover:text-amber-800 dark:hover:text-amber-200 text-lg leading-none"
        >
          ×
        </button>
      </div>
    </div>
  )
}
