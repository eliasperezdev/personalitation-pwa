export const PWA_CONFIG = {

  // Identidad
  APP_NAME: 'Mi App',
  APP_VERSION: '1.0.0',

  // Features — true activa, false desactiva sin borrar código
  FEATURES: {
    DARK_MODE: true,
    NOTIFICATIONS: true,
    BACKUP: true,
    INSTALL_BANNER: true,
    CONNECTION_STATUS: true,
    UPDATE_BANNER: true,
    RESET_DATA: true,
  },

  // Backup
  BACKUP: {
    AUTO: true,
    INTERVALO: 'semanal' as 'diario' | 'semanal' | 'mensual',
    AVISO_DIAS: 7,
    DRIVE_ENABLED: false,
  },

  // Instalación
  INSTALL: {
    DELAY_SEGUNDOS: 30,
    MOSTRAR_EN_SEGUNDA_VISITA: true,
  },

  // Base de datos
  DB: {
    NOMBRE: 'pwa-db',
    VERSION: 1,
  },

  // Notificaciones
  NOTIFICATIONS: {
    PEDIR_AL_INICIO: false,
  },

  // Desarrollador
  DEVELOPER: {
    NOMBRE: 'Eli',
    PORTFOLIO_URL: 'https://tu-web.com',
    OTRAS_APPS: [] as Array<{ nombre: string; icono: string; url: string }>,
  },

} as const
