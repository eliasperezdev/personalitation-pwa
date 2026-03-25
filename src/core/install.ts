import { PWA_CONFIG } from '../config/pwa.config'

const VISIT_KEY = 'pwa-visit-count'

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

let deferredPrompt: BeforeInstallPromptEvent | null = null
let isReadyToShow = false

export function initInstall(): void {
  // Contar visitas
  const visits = parseInt(localStorage.getItem(VISIT_KEY) ?? '0') + 1
  localStorage.setItem(VISIT_KEY, String(visits))

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferredPrompt = e as BeforeInstallPromptEvent

    const delay = PWA_CONFIG.INSTALL.DELAY_SEGUNDOS * 1000
    const meetsVisitRequirement = !PWA_CONFIG.INSTALL.MOSTRAR_EN_SEGUNDA_VISITA || visits >= 2

    if (meetsVisitRequirement) {
      setTimeout(() => { isReadyToShow = true }, delay)
    }
  })
}

export function canShowInstallPrompt(): boolean {
  return deferredPrompt !== null && isReadyToShow
}

export async function showInstallPrompt(): Promise<'accepted' | 'dismissed' | 'unavailable'> {
  if (!deferredPrompt || !isReadyToShow) return 'unavailable'

  await deferredPrompt.prompt()
  const { outcome } = await deferredPrompt.userChoice
  deferredPrompt = null
  isReadyToShow = false
  return outcome
}
