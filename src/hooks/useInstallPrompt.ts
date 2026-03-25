import { useState, useEffect } from 'react'
import { canShowInstallPrompt, showInstallPrompt } from '../core/install'

export function useInstallPrompt() {
  const [available, setAvailable] = useState(false)

  useEffect(() => {
    // Polling liviano — el evento beforeinstallprompt puede llegar tarde
    const interval = setInterval(() => {
      const ready = canShowInstallPrompt()
      if (ready) {
        setAvailable(true)
        clearInterval(interval)
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  async function triggerInstall() {
    const outcome = await showInstallPrompt()
    if (outcome !== 'unavailable') setAvailable(false)
    return outcome
  }

  return { available, triggerInstall }
}
