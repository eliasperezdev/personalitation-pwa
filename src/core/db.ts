import { openDB, type IDBPDatabase } from 'idb'
import { PWA_CONFIG } from '../config/pwa.config'

// Tipo base para el schema — cada app extiende esto
export interface AppDBSchema {
  // Los stores específicos de cada app se definen aquí al crear la app
  // Ejemplo:
  // notas: { key: number; value: { id: number; texto: string; fecha: number } }
}

let dbInstance: IDBPDatabase | null = null

export async function getDB(): Promise<IDBPDatabase> {
  if (dbInstance) return dbInstance

  dbInstance = await openDB(PWA_CONFIG.DB.NOMBRE, PWA_CONFIG.DB.VERSION, {
    upgrade(_db) {
      // Los stores se crean aquí al inicializar cada app
      // Ejemplo: db.createObjectStore('notas', { keyPath: 'id', autoIncrement: true })
      console.log('[db] upgrade ejecutado — definir stores de la app aquí')
    },
  })

  return dbInstance
}

export async function clearDB(): Promise<void> {
  const db = await getDB()
  const stores = Array.from(db.objectStoreNames)
  const tx = db.transaction(stores, 'readwrite')
  await Promise.all(stores.map((store) => tx.objectStore(store).clear()))
  await tx.done
}
