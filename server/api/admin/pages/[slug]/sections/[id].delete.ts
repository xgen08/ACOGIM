import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)

  const slug = getRouterParam(event, 'slug')
  const sectionId = parseInt(getRouterParam(event, 'id') || '0')

  if (!slug || !sectionId) throw createError({ statusCode: 400, statusMessage: 'Paramètres manquants' })

  const db = useDb()
  const page = await db.query.pages.findFirst({ where: eq(schema.pages.slug, slug) })
  if (!page) throw createError({ statusCode: 404, statusMessage: 'Page non trouvée' })

  // Supprimer les assets de la section
  await db.delete(schema.pageAssets).where(eq(schema.pageAssets.pageSectionId, sectionId))

  // Supprimer la section
  const [section] = await db.delete(schema.pageSections)
    .where(eq(schema.pageSections.id, sectionId))
    .returning()

  if (!section) throw createError({ statusCode: 404, statusMessage: 'Section non trouvée' })

  return { ok: true, message: 'Section supprimée' }
})
