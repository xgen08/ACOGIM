import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = Number(getRouterParam(event, 'id'))
  const [demande] = await useDb().select().from(schema.demandes).where(eq(schema.demandes.id, id)).limit(1)
  if (!demande) throw createError({ statusCode: 404, statusMessage: 'Demande introuvable' })
  return demande
})
