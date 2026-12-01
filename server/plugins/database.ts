import { count } from 'drizzle-orm'
import * as schema from '../database/schema'

// Crée les tables au démarrage du serveur si elles n'existent pas encore.
export default defineNitroPlugin(async () => {
  // Pas de base pendant la génération statique (GitHub Pages).
  if (import.meta.prerender) return

  const sql = useSqlite()
  await sql.batch([
    `CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      nom TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      created_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS demandes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nom TEXT NOT NULL,
      telephone TEXT NOT NULL,
      email TEXT,
      activite TEXT,
      message TEXT NOT NULL,
      sujet TEXT,
      page TEXT,
      statut TEXT NOT NULL DEFAULT 'nouveau',
      notes TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS demandes_statut ON demandes (statut)`,
    `CREATE INDEX IF NOT EXISTS demandes_created ON demandes (created_at)`,
    `CREATE TABLE IF NOT EXISTS pages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      titre TEXT NOT NULL,
      description TEXT,
      updated_at TEXT NOT NULL,
      created_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS page_sections (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      page_id INTEGER NOT NULL,
      nom TEXT NOT NULL,
      type TEXT NOT NULL,
      ordre INTEGER NOT NULL DEFAULT 0,
      contenu TEXT,
      updated_at TEXT NOT NULL,
      created_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS page_assets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      page_section_id INTEGER NOT NULL,
      type TEXT NOT NULL,
      url TEXT NOT NULL,
      alt TEXT,
      titre TEXT,
      ordre INTEGER NOT NULL DEFAULT 0,
      uploaded_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS page_sections_page_id ON page_sections (page_id)`,
    `CREATE INDEX IF NOT EXISTS page_assets_section_id ON page_assets (page_section_id)`,
    `CREATE TABLE IF NOT EXISTS section_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      page_id TEXT NOT NULL,
      section_name TEXT NOT NULL,
      user_id INTEGER NOT NULL,
      change_type TEXT NOT NULL,
      field_name TEXT,
      old_value TEXT,
      new_value TEXT,
      created_at TEXT NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS section_history_page ON section_history (page_id, section_name)`,
    `CREATE TABLE IF NOT EXISTS section_contenus (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      page_id TEXT NOT NULL,
      section TEXT NOT NULL,
      contenu TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE UNIQUE INDEX IF NOT EXISTS section_contenus_unique ON section_contenus (page_id, section)`
  ], 'write')
  console.info(`[acogim] Base SQLite prête : ${cheminBase()}`)

  // En développement, crée un compte de test si aucun utilisateur n'existe
  if (process.env.NODE_ENV === 'development') {
    const db = useDb()
    const [{ total }] = await db.select({ total: count() }).from(schema.users)

    if (total === 0) {
      const passwordHash = await hashPassword('root1234')
      await db.insert(schema.users).values({
        nom: 'Test',
        email: 'test@test.com',
        passwordHash,
        role: 'admin',
        createdAt: new Date().toISOString()
      })
      console.info('[acogim] 👤 Compte de test créé : test@test.com / root1234')
    }
  }
})
