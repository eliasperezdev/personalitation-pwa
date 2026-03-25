import { useState, useEffect } from 'react'
import { type IDBPDatabase } from 'idb'
import { getDB } from '../core/db'

export function useDB() {
  const [db, setDb] = useState<IDBPDatabase | null>(null)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    getDB()
      .then(setDb)
      .catch(setError)
  }, [])

  return { db, error }
}
