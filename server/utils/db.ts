import { mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { createClient, type Client } from '@libsql/client'
import { drizzle } from 'drizzle-orm/libsql'
import * as schema from '../database/schema'

// Base SQLite locale : un seul fichier, par défaut .data/acogim.sqlite
// (modifiable avec la variable d'environnement NUXT_DATABASE_PATH).
let client: Client | null = null
let db: ReturnType<typeof drizzle<typeof schema>> | null = null

export function cheminBase() {
  return resolve(process.env.NUXT_DATABASE_PATH || '.data/acogim.sqlite')
}

export function useSqlite() {
  if (!client) {
    const chemin = cheminBase()
    mkdirSync(dirname(chemin), { recursive: true })
    client = createClient({ url: `file:${chemin}` })
  }
  return client
}

export function useDb() {
  if (!db) db = drizzle(useSqlite(), { schema })
  return db
}

export { schema }
