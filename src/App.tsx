import { useState } from 'react'
import { PWA_CONFIG } from './config/pwa.config'
import { BackupBanner } from './components/BackupBanner'
import { InstallBanner } from './components/InstallBanner'
import { UpdateBanner } from './components/UpdateBanner'
import { ConnectionStatus } from './components/ConnectionStatus'
import { SettingsScreen } from './components/settings/SettingsScreen'

function App() {
  const [settingsOpen, setSettingsOpen] = useState(false)

  return (
    <div className="min-h-svh flex flex-col bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">

      {/* Banners superiores — se ocultan solos si la feature está desactivada */}
      {PWA_CONFIG.FEATURES.UPDATE_BANNER && <UpdateBanner />}
      {PWA_CONFIG.FEATURES.CONNECTION_STATUS && <ConnectionStatus />}
      {PWA_CONFIG.FEATURES.BACKUP && <BackupBanner />}

      {/* Header */}
      <header className="flex items-center justify-between px-4 py-4 border-b border-zinc-100 dark:border-zinc-800">
        <h1 className="text-lg font-semibold">{PWA_CONFIG.APP_NAME}</h1>
        <button
          onClick={() => setSettingsOpen(true)}
          aria-label="Abrir ajustes"
          className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 transition-colors text-xl"
        >
          ⚙
        </button>
      </header>

      {/* ↓ Contenido de la app — reemplazar este bloque al crear una app nueva */}
      <main className="flex-1 p-6">
        <p className="text-zinc-400 dark:text-zinc-500 text-sm">
          Reemplazá este bloque con el contenido de la app.
        </p>
      </main>
      {/* ↑ Fin del bloque a reemplazar */}

      {/* Banner de instalación — siempre abajo, no interrumpe el contenido */}
      {PWA_CONFIG.FEATURES.INSTALL_BANNER && <InstallBanner />}

      {/* Pantalla de ajustes */}
      {settingsOpen && <SettingsScreen onClose={() => setSettingsOpen(false)} />}
    </div>
  )
}

export default App
