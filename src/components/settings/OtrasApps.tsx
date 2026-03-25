import { PWA_CONFIG } from '../../config/pwa.config'

export function OtrasApps() {
  const apps = PWA_CONFIG.DEVELOPER.OTRAS_APPS

  if (apps.length === 0) return null

  return (
    <section className="space-y-2">
      <h2 className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wide">
        Otras apps
      </h2>
      <div className="grid grid-cols-3 gap-3">
        {apps.map((app) => (
          <a
            key={app.url}
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-2 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors"
          >
            <img
              src={app.icono}
              alt={app.nombre}
              className="w-12 h-12 rounded-xl object-cover"
            />
            <span className="text-xs text-zinc-600 dark:text-zinc-400 text-center leading-tight">
              {app.nombre}
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
