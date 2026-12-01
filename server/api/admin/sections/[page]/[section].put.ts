import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

// Enregistre une section d'une page modifiable (envoi multipart) :
//  - « contenu » : JSON { cle: texte } des champs texte ;
//  - « image:<cle> » : nouveau fichier pour un champ image.
// Chaque champ réellement modifié est ajouté à l'historique.

const TYPES_IMAGE: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
  'image/gif': 'gif'
}
const TAILLE_MAX = 8 * 1024 * 1024 // 8 Mo
const LONGUEUR_MAX = 5000

export default defineEventHandler(async (event) => {
  const user = await requireAdmin(event)
  const pageId = getRouterParam(event, 'page') as string
  const id = getRouterParam(event, 'section') as string
  const section = definitionSection(pageId, id)
  const champs = new Map(section.champs.map((c: any) => [c.key, c]))

  const form = await readMultipartFormData(event)
  if (!form) throw createError({ statusCode: 400, statusMessage: 'Formulaire vide' })

  const actuel = await contenuSection(pageId, id)
  const nouveau = { ...actuel }
  const changements: { champ: string, type: string, ancienne: string, nouvelle: string }[] = []

  // Champs texte
  const partieContenu = form.find((p) => p.name === 'contenu')
  let textes: Record<string, unknown> = {}
  try {
    textes = partieContenu ? JSON.parse(partieContenu.data.toString('utf8')) : {}
  } catch {
    throw createError({ statusCode: 400, statusMessage: 'Contenu illisible' })
  }
  for (const [cle, valeur] of Object.entries(textes)) {
    const champ = champs.get(cle)
    if (!champ || champ.type === 'image') continue
    if (typeof valeur !== 'string' || valeur.length > LONGUEUR_MAX) {
      throw createError({ statusCode: 400, statusMessage: `Valeur invalide pour « ${champ.label} »` })
    }
    const texte = valeur.trim()
    if (texte !== actuel[cle]) {
      changements.push({ champ: cle, type: 'text_edit', ancienne: actuel[cle] ?? '', nouvelle: texte })
      nouveau[cle] = texte
    }
  }

  // Images
  const dossier = resolve(dossierUploads(), pageId)
  for (const partie of form) {
    if (!partie.name?.startsWith('image:') || !partie.data?.length) continue
    const cle = partie.name.slice('image:'.length)
    const champ = champs.get(cle)
    if (!champ || champ.type !== 'image') continue

    const extension = TYPES_IMAGE[partie.type ?? '']
    if (!extension) throw createError({ statusCode: 400, statusMessage: `Format non accepté pour « ${champ.label} » (JPG, PNG, WebP, AVIF ou GIF)` })
    if (partie.data.length > TAILLE_MAX) throw createError({ statusCode: 400, statusMessage: `« ${champ.label} » dépasse 8 Mo` })

    await mkdir(dossier, { recursive: true })
    const nom = `${id}-${cle.replace(/[^a-z0-9_]/gi, '')}-${Date.now()}.${extension}`
    await writeFile(resolve(dossier, nom), partie.data)

    const url = `/uploads/${pageId}/${nom}`
    changements.push({ champ: cle, type: 'image_upload', ancienne: actuel[cle] ?? '', nouvelle: url })
    nouveau[cle] = url
  }

  if (changements.length) {
    const db = useDb()
    const date = maintenant()
    // On ne garde en base que les champs différents de la valeur par défaut :
    // les autres suivent les valeurs par défaut (data/pagesEditables.js).
    const defauts = valeursParDefaut(section)
    const contenu = JSON.stringify(Object.fromEntries(Object.entries(nouveau).filter(([cle, valeur]) => valeur !== defauts[cle])))
    await db
      .insert(schema.sectionContenus)
      .values({ pageId, section: id, contenu, updatedAt: date })
      .onConflictDoUpdate({
        target: [schema.sectionContenus.pageId, schema.sectionContenus.section],
        set: { contenu, updatedAt: date }
      })
    await db.insert(schema.sectionHistory).values(
      changements.map((c) => ({
        pageId,
        sectionName: id,
        userId: user.id,
        changeType: c.type,
        fieldName: c.champ,
        oldValue: c.ancienne,
        newValue: c.nouvelle,
        createdAt: date
      }))
    )
  }

  return { ...(await chargerSection(pageId, id)), modifies: changements.length }
})
