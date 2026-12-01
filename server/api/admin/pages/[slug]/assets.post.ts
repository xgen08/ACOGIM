import { eq } from 'drizzle-orm'
import { z } from 'zod'
import { writeFile, mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'

const Corps = z.object({
  sectionId: z.number(),
  alt: z.string().trim().optional(),
  titre: z.string().trim().optional(),
  ordre: z.number().default(0)
})

export default defineEventHandler(async (event) => {
  await requireAdmin(event)

  const slug = getRouterParam(event, 'slug')
  if (!slug) throw createError({ statusCode: 400, statusMessage: 'slug manquant' })

  const db = useDb()
  const page = await db.query.pages.findFirst({ where: eq(schema.pages.slug, slug) })
  if (!page) throw createError({ statusCode: 404, statusMessage: 'Page non trouvée' })

  const form = await readMultipartFormData(event)
  if (!form) throw createError({ statusCode: 400, statusMessage: 'Pas de fichier' })

  const fileField = form.find((f) => f.name === 'file')
  if (!fileField?.data) throw createError({ statusCode: 400, statusMessage: 'Fichier vide' })

  const metaField = form.find((f) => f.name === 'meta')
  const meta = metaField ? JSON.parse(metaField.data.toString()) : {}
  const corps = Corps.parse(meta)

  // Vérifier que la section existe
  const section = await db.query.pageSections.findFirst({
    where: eq(schema.pageSections.id, corps.sectionId)
  })
  if (!section) throw createError({ statusCode: 404, statusMessage: 'Section non trouvée' })

  // Créer le dossier uploads s'il n'existe pas
  const uploadsDir = resolve('public/uploads')
  await mkdir(uploadsDir, { recursive: true })

  // Générer un nom unique
  const timestamp = Date.now()
  const filename = `${timestamp}-${slug.replace(/\//g, '-')}-${Math.random().toString(36).slice(2)}.jpg`
  const filepath = resolve(uploadsDir, filename)
  const url = `/uploads/${filename}`

  // Sauvegarder le fichier
  await writeFile(filepath, fileField.data)

  // Enregistrer en base
  const [asset] = await db.insert(schema.pageAssets).values({
    pageSectionId: corps.sectionId,
    type: 'image',
    url,
    alt: corps.alt || null,
    titre: corps.titre || null,
    ordre: corps.ordre,
    uploadedAt: maintenant()
  }).returning()

  return { ok: true, asset }
})
