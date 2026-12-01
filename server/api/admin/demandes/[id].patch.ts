import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { STATUTS } from '../../../database/schema'

const Corps = z.object({
  statut: z.enum(STATUTS).optional(),
  notes: z.string().max(5000).optional()
})

// Changement de statut et notes internes.
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = Number(getRouterParam(event, 'id'))
  const corps = await readValidatedBody(event, Corps.parse)

  const [demande] = await useDb().update(schema.demandes)
    .set({ ...corps, updatedAt: maintenant() })
    .where(eq(schema.demandes.id, id))
    .returning()
  if (!demande) throw createError({ statusCode: 404, statusMessage: 'Demande introuvable' })
  return demande
})
