import { getDB } from './db'
import { PWA_CONFIG } from '../config/pwa.config'

const LAST_BACKUP_KEY = 'pwa-last-backup'

export function getLastBackupDate(): Date | null {
  const stored = localStorage.getItem(LAST_BACKUP_KEY)
  return stored ? new Date(stored) : null
}

export function getDaysSinceLastBackup(): number | null {
  const last = getLastBackupDate()
  if (!last) return null
  const diff = Date.now() - last.getTime()
  return Math.floor(diff / (1000 * 60 * 60 * 24))
}

export function shouldShowBackupWarning(): boolean {
  const days = getDaysSinceLastBackup()
  if (days === null) return true // nunca hizo backup
  return days >= PWA_CONFIG.BACKUP.AVISO_DIAS
}

export async function exportBackup(): Promise<void> {
  const db = await getDB()
  const stores = Array.from(db.objectStoreNames)
  const data: Record<string, unknown[]> = {}

  for (const store of stores) {
    data[store] = await db.getAll(store)
  }

  const payload = {
    app: PWA_CONFIG.APP_NAME,
    version: PWA_CONFIG.APP_VERSION,
    fecha: new Date().toISOString(),
    datos: data,
  }

  const json = JSON.stringify(payload, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)

  const fecha = new Date().toLocaleDateString('es-AR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).replace(/ /g, '-')

  const a = document.createElement('a')
  a.href = url
  a.download = `${PWA_CONFIG.APP_NAME.toLowerCase().replace(/ /g, '-')}-backup-${fecha}.json`
  a.click()
  URL.revokeObjectURL(url)

  localStorage.setItem(LAST_BACKUP_KEY, new Date().toISOString())
}

export async function importBackup(file: File): Promise<void> {
  const text = await file.text()
  const payload = JSON.parse(text) as {
    app: string
    version: string
    fecha: string
    datos: Record<string, unknown[]>
  }

  if (!payload.datos || typeof payload.datos !== 'object') {
    throw new Error('Archivo de copia de seguridad inválido')
  }

  const db = await getDB()
  const stores = Array.from(db.objectStoreNames)

  for (const store of stores) {
    if (!payload.datos[store]) continue
    const tx = db.transaction(store, 'readwrite')
    await tx.objectStore(store).clear()
    for (const item of payload.datos[store]) {
      await tx.objectStore(store).add(item)
    }
    await tx.done
  }

  localStorage.setItem(LAST_BACKUP_KEY, new Date().toISOString())
}
