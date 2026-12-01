import { eq, and } from 'drizzle-orm'
import { z } from 'zod'

const Corps = z.object({
  id: z.number().optional(), // Si présent, c'est une mise à jour
  nom: z.string().trim().min(2).max(100),
  type: z.string().trim().min(2).max(50), // ex: "hero", "richtext", "gallery"
  ordre: z.number().default(0),
  contenu: z.record(z.any()).optional() // JSON flexible
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)

  const slug = getRouterParam(event, 'slug')
  if (!slug) throw createError({ statusCode: 400, statusMessage: 'slug manquant' })

  const corps = await readValidatedBody(event, Corps.parse)
  const db = useDb()

  // Vérifier que la page existe
  const page = await db.query.pages.findFirst({ where: eq(schema.pages.slug, slug) })
  if (!page) throw createError({ statusCode: 404, statusMessage: 'Page non trouvée' })

  const contenuJson = corps.contenu ? JSON.stringify(corps.contenu) : null

  if (corps.id) {
    // Mise à jour
    const [section] = await db.update(schema.pageSections)
      .set({
        nom: corps.nom,
        type: corps.type,
        ordre: corps.ordre,
        contenu: contenuJson,
        updatedAt: maintenant()
      })
      .where(eq(schema.pageSections.id, corps.id))
      .returning()

    if (!section) throw createError({ statusCode: 404, statusMessage: 'Section non trouvée' })
    return { ok: true, section }
  } else {
    // Création
    const [section] = await db.insert(schema.pageSections).values({
      pageId: page.id,
      nom: corps.nom,
      type: corps.type,
      ordre: corps.ordre,
      contenu: contenuJson,
      createdAt: maintenant(),
      updatedAt: maintenant()
    }).returning()

    return { ok: true, section }
  }
})
