import { useRef } from 'react'
import { PWA_CONFIG } from '../../config/pwa.config'
import { useTheme } from '../../hooks/useTheme'
import { useBackup } from '../../hooks/useBackup'
import { OtrasApps } from './OtrasApps'
import { AcercaDe } from './AcercaDe'

interface Props {
  onClose: () => void
}

export function SettingsScreen({ onClose }: Props) {
  const { theme, changeTheme } = useTheme()
  const { doExport, doImport, exporting, importing, error } = useBackup()
  const fileInputRef = useRef<HTMLInputElement>(null)

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) doImport(file)
    e.target.value = ''
  }

  return (
    <div className="fixed inset-0 z-50 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 flex flex-col">

      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-zinc-100 dark:border-zinc-800">
        <h1 className="text-lg font-semibold">Ajustes</h1>
        <button
          onClick={onClose}
          aria-label="Cerrar ajustes"
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 transition-colors"
        >
          ×
        </button>
      </div>

      {/* Contenido scrollable */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">

        {/* General */}
        <section className="space-y-2">
          <h2 className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide">
            General
          </h2>
          {PWA_CONFIG.FEATURES.DARK_MODE && (
            <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800 px-4 py-3 flex items-center justify-between">
              <span className="text-sm text-zinc-700 dark:text-zinc-300">Tema</span>
              <div className="flex gap-1">
                {([
                  { value: 'light', label: 'Claro' },
                  { value: 'dark', label: 'Oscuro' },
                  { value: 'system', label: 'Sistema' },
                ] as const).map(({ value, label }) => (
                  <button
                    key={value}
                    onClick={() => changeTheme(value)}
                    className={`px-3 py-1 rounded-lg text-xs transition-colors ${
                      theme === value
                        ? 'bg-violet-600 text-white'
                        : 'text-zinc-500 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Datos */}
        {PWA_CONFIG.FEATURES.BACKUP && (
          <section className="space-y-2">
            <h2 className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide">
              Datos
            </h2>
            <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800 divide-y divide-zinc-100 dark:divide-zinc-700">
              <button
                onClick={doExport}
                disabled={exporting}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors disabled:opacity-50"
              >
                <span className="text-sm text-zinc-700 dark:text-zinc-300">
                  {exporting ? 'Guardando…' : 'Guardar copia de seguridad'}
                </span>
                <span className="text-zinc-400">↓</span>
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={importing}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors disabled:opacity-50"
              >
                <span className="text-sm text-zinc-700 dark:text-zinc-300">
                  {importing ? 'Restaurando…' : 'Restaurar mis datos'}
                </span>
                <span className="text-zinc-400">↑</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                className="hidden"
                onChange={handleFileChange}
              />

              {PWA_CONFIG.FEATURES.RESET_DATA && (
                <button
                  onClick={() => {
                    if (confirm('¿Borrar todos los datos? Esta acción no se puede deshacer.')) {
                      // clearDB se llama desde la app hija — aquí solo el punto de entrada
                      console.warn('[settings] borrar datos — implementar en la app hija')
                    }
                  }}
                  className="w-full flex items-center justify-between px-4 py-3 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors"
                >
                  <span className="text-sm text-red-500">Borrar todos mis datos</span>
                  <span className="text-red-400">⚠</span>
                </button>
              )}
            </div>

            {error && (
              <p className="text-sm text-red-500 px-1">{error}</p>
            )}
          </section>
        )}

        {/* Otras apps */}
        <OtrasApps />

        {/* Acerca de */}
        <AcercaDe />
      </div>
    </div>
  )
}
