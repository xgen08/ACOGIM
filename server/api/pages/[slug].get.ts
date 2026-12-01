import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  if (!slug) throw createError({ statusCode: 400, statusMessage: 'slug manquant' })

  const db = useDb()
  const page = await db.query.pages.findFirst({ where: eq(schema.pages.slug, slug) })

  if (!page) throw createError({ statusCode: 404, statusMessage: 'Page non trouvée' })

  // Récupérer les sections avec leurs assets
  const sections = await db.query.pageSections.findMany({
    where: eq(schema.pageSections.pageId, page.id),
    orderBy: (s) => s.ordre
  })

  const sectionsWithAssets = await Promise.all(
    sections.map(async (section) => {
      const assets = await db.query.pageAssets.findMany({
        where: eq(schema.pageAssets.pageSectionId, section.id),
        orderBy: (a) => a.ordre
      })
      return {
        ...section,
        contenu: section.contenu ? JSON.parse(section.contenu) : {},
        assets
      }
    })
  )

  return {
    ...page,
    sections: sectionsWithAssets
  }
})
