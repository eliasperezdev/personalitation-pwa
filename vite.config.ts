import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'prompt',       // El UpdateBanner controla cuándo se activa
      injectRegister: 'auto',

      manifest: {
        name: 'Mi App',
        short_name: 'Mi App',
        description: 'PWA offline-first',
        theme_color: '#7c3aed',
        background_color: '#ffffff',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        icons: [
          {
            src: '/icons/icon-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/icons/icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: '/icons/icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },

      workbox: {
        // Cache First para todos los assets — la app funciona 100% offline
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        runtimeCaching: [],
        cleanupOutdatedCaches: true,
        skipWaiting: false,         // El usuario decide cuándo actualizar (UpdateBanner)
        clientsClaim: true,
      },

      devOptions: {
        enabled: true,              // SW activo también en dev para probar
        type: 'module',
      },
    }),
  ],
})
