import { eq } from 'drizzle-orm'
import { unlink } from 'node:fs/promises'
import { resolve } from 'node:path'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)

  const slug = getRouterParam(event, 'slug')
  const assetId = parseInt(getRouterParam(event, 'id') || '0')

  if (!slug || !assetId) throw createError({ statusCode: 400, statusMessage: 'Paramètres manquants' })

  const db = useDb()
  const page = await db.query.pages.findFirst({ where: eq(schema.pages.slug, slug) })
  if (!page) throw createError({ statusCode: 404, statusMessage: 'Page non trouvée' })

  // Récupérer l'asset
  const asset = await db.query.pageAssets.findFirst({
    where: eq(schema.pageAssets.id, assetId)
  })
  if (!asset) throw createError({ statusCode: 404, statusMessage: 'Asset non trouvé' })

  // Supprimer le fichier physique
  if (asset.url.startsWith('/uploads/')) {
    try {
      const filepath = resolve('public', asset.url)
      await unlink(filepath)
    } catch (err) {
      console.warn(`Impossible de supprimer le fichier: ${asset.url}`, err)
    }
  }

  // Supprimer de la base
  await db.delete(schema.pageAssets).where(eq(schema.pageAssets.id, assetId))

  return { ok: true, message: 'Asset supprimé' }
})
