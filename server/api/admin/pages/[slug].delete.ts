import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)

  const slug = getRouterParam(event, 'slug')
  if (!slug) throw createError({ statusCode: 400, statusMessage: 'slug manquant' })

  const db = useDb()
  const page = await db.query.pages.findFirst({ where: eq(schema.pages.slug, slug) })
  if (!page) throw createError({ statusCode: 404, statusMessage: 'Page non trouvée' })

  // Supprimer les assets
  const sections = await db.query.pageSections.findMany({
    where: eq(schema.pageSections.pageId, page.id)
  })

  for (const section of sections) {
    await db.delete(schema.pageAssets).where(eq(schema.pageAssets.pageSectionId, section.id))
  }

  // Supprimer les sections
  await db.delete(schema.pageSections).where(eq(schema.pageSections.pageId, page.id))

  // Supprimer la page
  await db.delete(schema.pages).where(eq(schema.pages.slug, slug))

  return { ok: true, message: 'Page supprimée' }
})
