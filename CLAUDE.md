# CLAUDE.md — PWA Boilerplate

Documento vivo de memoria del proyecto. Actualizar cuando cambie arquitectura, convenciones o decisiones importantes.

---

## Estado actual — boilerplate implementado ✅

El boilerplate está **completo y funcional**. Todas las fases están implementadas:

| Fase | Qué se hizo | Estado |
|---|---|---|
| 1 | Scaffold Vite + React + TS + Tailwind v4 | ✅ |
| 2 | `pwa.config.ts` — archivo central de configuración | ✅ |
| 3 | Módulos `core/` — db, theme, backup, notifications, install | ✅ |
| 4 | Hooks de React — useTheme, useDB, useBackup, useInstallPrompt | ✅ |
| 5 | Banners — BackupBanner, InstallBanner, UpdateBanner, ConnectionStatus | ✅ |
| 6 | Pantalla de Ajustes — SettingsScreen, OtrasApps, AcercaDe | ✅ |
| 7 | PWA — manifest + service worker (Workbox, Cache First) | ✅ |
| 8 | `vercel.json` — headers de seguridad HTTP | ✅ |
| 9 | `App.tsx` shell final limpio | ✅ |

---

## ¿Qué es este proyecto?

Boilerplate base para construir PWAs pequeñas, offline-first, sin backend propio.
Cada app nueva se crea usando el botón **"Use this template"** en GitHub — este repo nunca es una app final.

**Filosofía:**
- Los datos viven en el dispositivo del usuario
- Internet es opcional, no requerido
- El backup es responsabilidad del usuario, pero la app lo facilita
- Sin servidor propio, sin costos, deploy en Vercel

---

## Stack

| Herramienta | Versión | Rol |
|---|---|---|
| Vite | 8.x | Bundler y dev server |
| TypeScript | 5.x | Lenguaje principal |
| Tailwind CSS | 4.x | Estilos (plugin `@tailwindcss/vite`, sin `tailwind.config.ts`) |
| React | 19.x | UI |
| idb | última | Wrapper liviano de IndexedDB |
| vite-plugin-pwa | 1.x | Service worker + manifest automático |
| Workbox | via vite-plugin-pwa | Estrategias de caché |

> **Tailwind v4:** No usa `tailwind.config.ts`. La configuración va directo en el CSS con directivas `@import "tailwindcss"` y `@custom-variant`. El dark mode usa la clase `.dark` en `<html>`, aplicada por `core/theme.ts` al arrancar.

> **vite-plugin-pwa con Vite 8:** Instalar con `--legacy-peer-deps` hasta que el plugin actualice su peer dependency.

> **Por qué React y no Preact:** Consistencia con el resto de proyectos (Nutriia). La diferencia de bundle no es crítica para apps que se instalan una vez y viven en el dispositivo.

---

## Estructura real del proyecto

```
boilerplate-pwa/
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── icons/
│       ├── icon-192x192.png    # Placeholder violeta — reemplazar
│       ├── icon-512x512.png    # Placeholder violeta — reemplazar
│       └── apple-touch-icon.png
├── src/
│   ├── config/
│   │   └── pwa.config.ts       # Re-export de ../../pwa.config.ts
│   ├── core/
│   │   ├── db.ts               # getDB(), clearDB() — stores vacíos, definir en la app
│   │   ├── theme.ts            # initTheme(), applyTheme(), getSavedTheme(), getResolvedTheme()
│   │   ├── backup.ts           # exportBackup(), importBackup(), shouldShowBackupWarning()
│   │   ├── notifications.ts    # getPermissionStatus(), requestPermission(), sendNotification()
│   │   └── install.ts          # initInstall(), canShowInstallPrompt(), showInstallPrompt()
│   ├── hooks/
│   │   ├── useTheme.ts         # { theme, changeTheme }
│   │   ├── useDB.ts            # { db, error }
│   │   ├── useBackup.ts        # { doExport, doImport, exporting, importing, showWarning, ... }
│   │   └── useInstallPrompt.ts # { available, triggerInstall }
│   ├── components/
│   │   ├── BackupBanner.tsx    # Amarillo, arriba — respeta FEATURES.BACKUP
│   │   ├── InstallBanner.tsx   # Violeta, abajo — respeta FEATURES.INSTALL_BANNER
│   │   ├── UpdateBanner.tsx    # Celeste, arriba — respeta FEATURES.UPDATE_BANNER
│   │   ├── ConnectionStatus.tsx # Gris, arriba — respeta FEATURES.CONNECTION_STATUS
│   │   └── settings/
│   │       ├── SettingsScreen.tsx  # Pantalla completa, se monta sobre todo
│   │       ├── OtrasApps.tsx       # Grilla — no renderiza si OTRAS_APPS está vacío
│   │       └── AcercaDe.tsx        # Versión + link portfolio
│   ├── App.tsx                 # Shell final — ver sección "Punto de entrada"
│   ├── main.tsx                # Llama initTheme() e initInstall() antes de montar React
│   └── index.css               # @import "tailwindcss" + @custom-variant dark
├── pwa.config.ts               # FUENTE DE VERDAD — leer antes de tocar cualquier módulo
├── vite.config.ts              # Vite + React + Tailwind + VitePWA configurado
├── vercel.json                 # Headers de seguridad HTTP
└── CLAUDE.md                   # Este archivo
```

---

## Archivo de configuración central — estado actual

`pwa.config.ts` en la raíz es la fuente de verdad. `src/config/pwa.config.ts` solo re-exporta.
**Siempre leer este archivo antes de tocar cualquier módulo.**

```ts
export const PWA_CONFIG = {
  APP_NAME: 'Mi App',          // ← cambiar al crear la app
  APP_VERSION: '1.0.0',

  FEATURES: {
    DARK_MODE: true,
    NOTIFICATIONS: true,
    BACKUP: true,
    INSTALL_BANNER: true,
    CONNECTION_STATUS: true,
    UPDATE_BANNER: true,
    RESET_DATA: true,
  },

  BACKUP: {
    AUTO: true,
    INTERVALO: 'semanal',      // 'diario' | 'semanal' | 'mensual'
    AVISO_DIAS: 7,
    DRIVE_ENABLED: false,
  },

  INSTALL: {
    DELAY_SEGUNDOS: 30,
    MOSTRAR_EN_SEGUNDA_VISITA: true,
  },

  DB: {
    NOMBRE: 'pwa-db',          // ← cambiar al crear la app
    VERSION: 1,
  },

  NOTIFICATIONS: {
    PEDIR_AL_INICIO: false,
  },

  DEVELOPER: {
    NOMBRE: 'Eli',
    PORTFOLIO_URL: 'https://tu-web.com',   // ← cambiar
    OTRAS_APPS: [],            // ← llenar con las apps del dev
  },
} as const
```

**También actualizar en `vite.config.ts`:** `manifest.name`, `manifest.short_name` y `manifest.theme_color` no se leen de `pwa.config.ts` — están hardcodeados en el plugin. Sincronizarlos a mano.

---

## Punto de entrada — `App.tsx`

El shell está listo. El único bloque que se modifica al crear una app nueva está marcado con comentarios:

```tsx
{/* ↓ Contenido de la app — reemplazar este bloque al crear una app nueva */}
<main className="flex-1 p-6">
  <p>Reemplazá este bloque con el contenido de la app.</p>
</main>
{/* ↑ Fin del bloque a reemplazar */}
```

El resto del shell (banners, header con botón de ajustes, InstallBanner abajo, SettingsScreen) **no se toca**.

---

## Qué hacer al crear una nueva app desde este template

1. Crear repo con "Use this template" en GitHub
2. En `pwa.config.ts`: cambiar `APP_NAME`, `APP_VERSION`, `DB.NOMBRE`, `DEVELOPER.PORTFOLIO_URL`, `DEVELOPER.OTRAS_APPS`
3. En `vite.config.ts`: sincronizar `manifest.name`, `manifest.short_name`, `manifest.description`, `manifest.theme_color`
4. En `src/core/db.ts`: definir los stores de IndexedDB dentro del callback `upgrade(_db)` y tipear el schema
5. Reemplazar íconos en `public/icons/` (192x192, 512x512, apple-touch-icon 180x180)
6. Reemplazar el bloque marcado en `App.tsx` con el contenido de la app
7. Activar/desactivar features en `FEATURES` según necesite la app
8. Actualizar este `CLAUDE.md` con el propósito de la app hija

---

## Cómo extender la DB en la app hija

Editar `src/core/db.ts`. El boilerplate deja el callback `upgrade` vacío:

```ts
upgrade(_db) {
  // Definir stores aquí
  // Ejemplo:
  // _db.createObjectStore('notas', { keyPath: 'id', autoIncrement: true })
}
```

Al agregar stores, incrementar `DB.VERSION` en `pwa.config.ts` — IndexedDB dispara `upgrade` automáticamente.

---

## Cómo funciona el dark mode

1. `main.tsx` llama `initTheme()` antes de montar React
2. `initTheme()` lee `localStorage['pwa-theme']` (`'light' | 'dark' | 'system'`)
3. Aplica o quita la clase `.dark` en `<html>`
4. Escucha cambios en `prefers-color-scheme` para actualizar si el usuario tiene `'system'`
5. `useTheme()` expone `{ theme, changeTheme }` — `changeTheme` llama `applyTheme()` y actualiza el estado React
6. Tailwind usa `@custom-variant dark (&:where(.dark, .dark *))` — las clases `dark:` responden a la clase en `<html>`

---

## Cómo funciona el backup

El archivo se descarga como `{app-name}-backup-{fecha}.json` con esta estructura:

```json
{
  "app": "Mi App",
  "version": "1.0.0",
  "fecha": "2026-03-22T...",
  "datos": {
    "nombreDelStore": [ ...registros ]
  }
}
```

`importBackup()` valida que exista `datos`, limpia cada store existente e inserta los registros. Si el store del backup no existe en la DB actual, lo ignora (compatibilidad hacia adelante).

`localStorage['pwa-last-backup']` guarda la fecha del último backup. `shouldShowBackupWarning()` compara con `BACKUP.AVISO_DIAS`.

---

## Cómo funciona el install prompt

`initInstall()` se llama en `main.tsx` antes de React. Captura el evento `beforeinstallprompt` y lo guarda. Cuenta visitas en `localStorage['pwa-visit-count']`.

`useInstallPrompt()` hace polling cada segundo con `canShowInstallPrompt()`. Cuando el prompt está disponible y se cumple el delay y la condición de visitas, `available` pasa a `true` y `InstallBanner` aparece.

`showInstallPrompt()` dispara el prompt nativo del browser y devuelve `'accepted' | 'dismissed' | 'unavailable'`.

**Limitación conocida:** `beforeinstallprompt` no se dispara en iOS (Safari no lo implementa). En iOS la instalación es manual desde el menú de compartir.

---

## Cómo funciona el UpdateBanner

`vite-plugin-pwa` está configurado con `registerType: 'prompt'` (no `autoUpdate`). Esto significa:
- El SW nuevo se instala pero queda en estado `waiting`
- `UpdateBanner` detecta ese estado y muestra el aviso
- El usuario hace clic en "Actualizar ahora"
- Se envía `{ type: 'SKIP_WAITING' }` al SW en espera
- La página recarga y activa el nuevo SW

Para que `SKIP_WAITING` funcione, el SW generado por Workbox lo maneja automáticamente — no necesita código extra.

---

## LocalStorage — claves en uso

| Clave | Módulo | Valor |
|---|---|---|
| `pwa-theme` | `core/theme.ts` | `'light' \| 'dark' \| 'system'` |
| `pwa-last-backup` | `core/backup.ts` | ISO date string |
| `pwa-visit-count` | `core/install.ts` | número como string |

No agregar más claves de `localStorage` para datos de usuario — usar IndexedDB.

---

## Convenciones

### Feature flags
- Nunca leer directamente `navigator`, `window.localStorage`, etc. en componentes.
- Pasar siempre por los módulos en `core/`.
- Antes de usar una feature, verificar que esté activada en `PWA_CONFIG.FEATURES`.
- Los banners ya hacen esta verificación internamente — si la feature está en `false`, retornan `null`.

### Base de datos
- Usar **IndexedDB** vía `idb`, nunca `localStorage` para datos del usuario.
- `localStorage` solo para preferencias simples (tema, última visita, contador de visitas).
- Cada app define sus propios stores en `core/db.ts`.

### Componentes de aviso (banners)
- Nunca bloqueantes — siempre dismissibles con `×`.
- No usar `alert()`, `confirm()` ni modales para avisos de sistema.
- Excepción aceptada: `confirm()` para "Borrar todos mis datos" — acción destructiva irreversible.
- El `BackupBanner` va arriba. El `InstallBanner` va abajo.

### Dark mode
- La clase `.dark` en `<html>` es la fuente de verdad — no `localStorage` directamente.
- `initTheme()` debe llamarse antes de que React monte para evitar flash.

### Notificaciones
- Nunca pedir permiso en `onMount` o al entrar a la app.
- Solo pedir cuando el usuario activa una feature que las requiere.
- Si el usuario niega, la feature degrada sin romper nada.

### Lenguaje hacia el usuario (UX copy)
- **Nunca mencionar términos técnicos:** nada de "JSON", "IndexedDB", "caché", "service worker".
- El backup se llama siempre **"copia de seguridad"**.
- Los botones usan lenguaje de acción claro:
  - ✅ "Guardar copia de seguridad" / "Restaurar mis datos"
  - ❌ "Exportar JSON" / "Import file"
- El banner de aviso usa lenguaje tranquilo:
  - ✅ *"Tu última copia de seguridad fue hace 12 días"*
  - ❌ *"¡Advertencia! Tus datos están en riesgo"*

### TypeScript
- Strict mode activado.
- No usar `any`. Si algo es desconocido, tipar como `unknown` y narrowear.
- Los tipos compartidos van en `src/types/` — no inline en los archivos.

---

## Seguridad

### `vercel.json` — ya incluido en el boilerplate

```json
{
  "headers": [{
    "source": "/(.*)",
    "headers": [
      { "key": "X-Frame-Options", "value": "DENY" },
      { "key": "X-Content-Type-Options", "value": "nosniff" },
      { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
      { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" },
      { "key": "Content-Security-Policy",
        "value": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; worker-src 'self'" }
    ]
  }]
}
```

`worker-src 'self'` es necesario para que el service worker funcione con CSP activo — no estaba en el template original del CLAUDE.md, se corrigió en la implementación.

### Riesgos residuales aceptados
- IndexedDB visible desde DevTools con acceso físico al dispositivo
- Archivo de backup en texto plano — si el usuario lo comparte, los datos quedan expuestos
- Dependencias npm — mantener pocas y actualizadas, revisar `npm audit` antes de cada deploy

---

## Comportamiento offline

- La app carga y funciona **100% sin conexión** después de la primera visita.
- Estrategia: **Cache First** para todos los assets (`globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}']`).
- El SW se registra con `registerType: 'prompt'` — el usuario controla las actualizaciones.
- `ConnectionStatus` aparece solo si `FEATURES.CONNECTION_STATUS` está activo y el usuario pierde conexión.

---

## Deploy

- **Plataforma:** Vercel (gratuito)
- **Build command:** `vite build`
- **Output dir:** `dist`
- Cada app tiene su propio repo y su propio proyecto en Vercel.
- Este boilerplate no se deployea — solo se usa como template.

---

## Backend futuro — decisiones ya tomadas

Cuando una app específica requiera backend, **no crear un servidor por app**. Usar un único backend compartido con módulos por app.

```
mi-backend/
├── core/          # auth, seguridad, validaciones — compartido
├── apps/
│   ├── notas/
│   └── habitos/
└── server.ts
```

Una sola instancia PostgreSQL (Railway o Supabase), schemas separados por app.
No activar antes de que una app genuinamente lo necesite.

---

## Analytics — Umami

Script externo en el `index.html` de **cada app hija** (no en el boilerplate). Cada app decide si lo activa.

- Sin datos personales, sin cookies, sin banner de consentimiento
- Open source, plan gratuito en umami.is
- No mide eventos offline (limitación aceptada)

---

## Historial de decisiones importantes

| Fecha | Decisión | Razón |
|---|---|---|
| 2026-03 | React sobre Preact | Consistencia con Nutriia, curva cero |
| 2026-03 | IndexedDB sobre localStorage | Capacidad, estructura y async |
| 2026-03 | Backup JSON antes que Drive | Sin OAuth, sin dependencias externas, más simple |
| 2026-03 | Template de GitHub sobre ramas | Apps son proyectos independientes, no features temporales |
| 2026-03 | Backend compartido (futuro) | Un servidor para todas las apps, módulos por app, core reutilizable |
| 2026-03 | Umami sobre Google Analytics | Sin datos personales, sin cookies, sin mantenimiento |
| 2026-03 | `registerType: 'prompt'` sobre `autoUpdate` | El usuario decide cuándo actualizar — no interrumpir el uso |
| 2026-03 | `worker-src 'self'` en CSP | Sin esto el SW falla con CSP activo en Vercel |
| 2026-03 | `--legacy-peer-deps` para vite-plugin-pwa | El plugin no declaró soporte para Vite 8 aún |
