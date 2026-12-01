import { eq } from 'drizzle-orm'

// Suppression réservée au rôle administrateur.
export default defineEventHandler(async (event) => {
  await requireAdmin(event, ['admin'])
  const id = Number(getRouterParam(event, 'id'))
  await useDb().delete(schema.demandes).where(eq(schema.demandes.id, id))
  return { ok: true }
})
