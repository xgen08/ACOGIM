import { count, desc } from 'drizzle-orm'

// Chiffres du tableau de bord.
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const db = useDb()
  const d = schema.demandes

  const parStatut = await db.select({ statut: d.statut, total: count() }).from(d).groupBy(d.statut)
  const totaux = Object.fromEntries(parStatut.map((r) => [r.statut, r.total]))
  const dernieres = await db.select().from(d).orderBy(desc(d.createdAt)).limit(5)

  return {
    total: parStatut.reduce((s, r) => s + r.total, 0),
    nouveau: totaux.nouveau ?? 0,
    en_cours: totaux.en_cours ?? 0,
    traite: totaux.traite ?? 0,
    sans_suite: totaux.sans_suite ?? 0,
    dernieres
  }
})
