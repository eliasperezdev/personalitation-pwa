import { useState } from 'react'
import { exportBackup, importBackup, getDaysSinceLastBackup, shouldShowBackupWarning } from '../core/backup'

export function useBackup() {
  const [exporting, setExporting] = useState(false)
  const [importing, setImporting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function doExport() {
    setExporting(true)
    setError(null)
    try {
      await exportBackup()
    } catch (e) {
      setError('No se pudo guardar la copia de seguridad')
      console.error(e)
    } finally {
      setExporting(false)
    }
  }

  async function doImport(file: File) {
    setImporting(true)
    setError(null)
    try {
      await importBackup(file)
    } catch (e) {
      setError('El archivo no es una copia de seguridad válida')
      console.error(e)
    } finally {
      setImporting(false)
    }
  }

  return {
    exporting,
    importing,
    error,
    daysSinceLastBackup: getDaysSinceLastBackup(),
    showWarning: shouldShowBackupWarning(),
    doExport,
    doImport,
  }
}
