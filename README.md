# PWA Boilerplate

Template base para construir PWAs pequeñas, offline-first, sin backend propio.

**Filosofía:** los datos viven en el dispositivo del usuario. Internet es opcional. Sin servidor, sin costos, deploy en Vercel.

---

## Usar este template

Hacé clic en **"Use this template"** en GitHub para crear un repo nuevo. No clonar — cada app es un proyecto independiente.

---

## Stack

- **Vite 8** + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **IndexedDB** via `idb`
- **Service worker** via `vite-plugin-pwa` + Workbox

---

## Inicio rápido

```bash
npm install
npm run dev
```

---

## Configurar la app

Todo se configura desde un único archivo: [`pwa.config.ts`](pwa.config.ts)

```ts
export const PWA_CONFIG = {
  APP_NAME: 'Mi App',        // nombre de la app
  APP_VERSION: '1.0.0',

  FEATURES: {
    DARK_MODE: true,         // toggle de tema claro/oscuro
    BACKUP: true,            // copia de seguridad JSON
    INSTALL_BANNER: true,    // banner de instalación PWA
    CONNECTION_STATUS: true, // indicador sin conexión
    UPDATE_BANNER: true,     // aviso de nueva versión
    RESET_DATA: true,        // botón borrar datos en ajustes
    NOTIFICATIONS: true,     // notificaciones push
  },

  BACKUP: {
    AVISO_DIAS: 7,           // días sin backup para mostrar aviso
  },

  DEVELOPER: {
    NOMBRE: 'Eli',
    PORTFOLIO_URL: 'https://tu-web.com',
    OTRAS_APPS: [            // grilla en pantalla de ajustes
      { nombre: 'Notas', icono: '/icons/notas.png', url: 'https://notas.vercel.app' },
    ],
  },
}
```

Desactivar una feature con `false` la oculta sin borrar código.

---

## Pasos al crear una app nueva

1. **`pwa.config.ts`** — cambiar `APP_NAME`, `APP_VERSION`, `DB.NOMBRE`, `DEVELOPER`
2. **`vite.config.ts`** — sincronizar `manifest.name`, `manifest.short_name`, `manifest.theme_color`
3. **`src/core/db.ts`** — definir los stores de IndexedDB en el callback `upgrade`
4. **`public/icons/`** — reemplazar los íconos placeholder (192×192, 512×512, 180×180)
5. **`src/App.tsx`** — reemplazar el bloque marcado con el contenido de la app
6. **`CLAUDE.md`** — actualizar con el propósito de la app hija

---

## Estructura

```
src/
├── config/pwa.config.ts        # re-export del archivo central
├── core/
│   ├── db.ts                   # IndexedDB — definir stores aquí
│   ├── theme.ts                # dark mode
│   ├── backup.ts               # exportar / importar JSON
│   ├── notifications.ts        # permisos y envío
│   └── install.ts              # beforeinstallprompt
├── hooks/
│   ├── useTheme.ts
│   ├── useDB.ts
│   ├── useBackup.ts
│   └── useInstallPrompt.ts
├── components/
│   ├── BackupBanner.tsx        # aviso de backup pendiente (arriba)
│   ├── InstallBanner.tsx       # instalar PWA (abajo)
│   ├── UpdateBanner.tsx        # nueva versión disponible (arriba)
│   ├── ConnectionStatus.tsx    # sin conexión (arriba)
│   └── settings/
│       ├── SettingsScreen.tsx  # pantalla completa de ajustes
│       ├── OtrasApps.tsx       # grilla de otras apps
│       └── AcercaDe.tsx        # versión + portfolio
└── App.tsx                     # shell — reemplazar el bloque marcado
```

---

## Agregar stores a la DB

Editar [`src/core/db.ts`](src/core/db.ts):

```ts
upgrade(_db) {
  _db.createObjectStore('notas', { keyPath: 'id', autoIncrement: true })
}
```

Al agregar o modificar stores, incrementar `DB.VERSION` en `pwa.config.ts`.

---

## Copia de seguridad

El archivo descargado se llama `{app-name}-backup-{fecha}.json`. El usuario puede guardarlo en Drive, enviarlo por WhatsApp o donde quiera. Al restaurar, la app valida la estructura e importa los datos store por store.

---

## Deploy

```bash
npm run build   # genera dist/
```

Conectar el repo a [Vercel](https://vercel.com). Build command: `vite build`. Output: `dist`.

Los headers de seguridad HTTP (CSP, X-Frame-Options, etc.) están configurados en [`vercel.json`](vercel.json).

---

## Lo que este template NO hace

- Sin backend ni API propia
- Sin autenticación de usuarios
- Sin sincronización entre dispositivos
- Sin Google Drive automático (requiere OAuth — agregar por app si se necesita)
