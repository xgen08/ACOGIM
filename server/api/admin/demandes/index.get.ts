import { and, desc, eq, like, or } from 'drizzle-orm'
import { STATUTS } from '../../../database/schema'

// Liste des demandes, avec filtre par statut et recherche texte.
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const { statut, q } = getQuery(event) as { statut?: string, q?: string }
  const d = schema.demandes

  const conditions = []
  if (statut && (STATUTS as readonly string[]).includes(statut)) conditions.push(eq(d.statut, statut as typeof STATUTS[number]))
  if (q && q.trim()) {
    const motif = `%${q.trim()}%`
    conditions.push(or(like(d.nom, motif), like(d.telephone, motif), like(d.email, motif), like(d.message, motif), like(d.activite, motif)))
  }

  return useDb().select().from(d)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(d.createdAt))
    .limit(1000)
})
