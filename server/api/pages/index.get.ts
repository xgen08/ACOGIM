import { desc } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  const db = useDb()

  const pages = await db.query.pages.findMany({
    orderBy: desc(schema.pages.createdAt)
  })

  const pagesWithSections = await Promise.all(
    pages.map(async (page) => {
      const sections = await db.query.pageSections.findMany({
        where: (s) => s.pageId === page.id
      })
      return { ...page, sections }
    })
  )

  return pagesWithSections
})
