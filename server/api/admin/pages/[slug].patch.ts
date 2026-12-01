import { eq } from 'drizzle-orm'
import { z } from 'zod'

const Corps = z.object({
  titre: z.string().trim().min(2).max(200).optional(),
  description: z.string().trim().max(500).optional()
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)

  const slug = getRouterParam(event, 'slug')
  if (!slug) throw createError({ statusCode: 400, statusMessage: 'slug manquant' })

  const corps = await readValidatedBody(event, Corps.parse)
  const db = useDb()

  const [page] = await db.update(schema.pages)
    .set({
      ...(corps.titre && { titre: corps.titre }),
      ...(corps.description !== undefined && { description: corps.description }),
      updatedAt: maintenant()
    })
    .where(eq(schema.pages.slug, slug))
    .returning()

  if (!page) throw createError({ statusCode: 404, statusMessage: 'Page non trouvée' })

  return { ok: true, page }
})
