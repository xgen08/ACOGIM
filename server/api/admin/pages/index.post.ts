import { z } from 'zod'

const Corps = z.object({
  slug: z.string().trim().toLowerCase().regex(/^[a-z0-9\/-]+$/, 'Slug invalide'),
  titre: z.string().trim().min(2).max(200),
  description: z.string().trim().max(500).optional()
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)

  const corps = await readValidatedBody(event, Corps.parse)
  const db = useDb()

  const [page] = await db.insert(schema.pages).values({
    slug: corps.slug,
    titre: corps.titre,
    description: corps.description || null,
    createdAt: maintenant(),
    updatedAt: maintenant()
  }).returning()

  return { ok: true, page }
})
