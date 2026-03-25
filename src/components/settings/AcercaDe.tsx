import { PWA_CONFIG } from '../../config/pwa.config'

export function AcercaDe() {
  return (
    <section className="space-y-2">
      <h2 className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide">
        Acerca de
      </h2>
      <div className="rounded-xl bg-zinc-50 dark:bg-zinc-800 divide-y divide-zinc-100 dark:divide-zinc-700">
        <div className="flex items-center justify-between px-4 py-3">
          <span className="text-sm text-zinc-700 dark:text-zinc-300">{PWA_CONFIG.APP_NAME}</span>
          <span className="text-sm text-zinc-400">v{PWA_CONFIG.APP_VERSION}</span>
        </div>
        <a
          href={PWA_CONFIG.DEVELOPER.PORTFOLIO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between px-4 py-3 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors"
        >
          <span className="text-sm text-zinc-700 dark:text-zinc-300">
            Hecho por {PWA_CONFIG.DEVELOPER.NOMBRE}
          </span>
          <span className="text-zinc-400 text-sm">↗</span>
        </a>
      </div>
    </section>
  )
}
