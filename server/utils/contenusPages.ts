import { resolve } from 'node:path'
import { and, desc, eq } from 'drizzle-orm'
import { pageEditable, sectionDePage, valeursParDefaut, pageParDefaut } from '~/data/pagesEditables.js'

// Textes et images des pages modifiables depuis /admin/site (voir data/pagesEditables.js).
// Contenu modifié : table section_contenus ; historique : table section_history.

export { valeursParDefaut }

// Dossier des images envoyées depuis l'admin, servies par server/routes/uploads/[...chemin].get.ts.
// À côté de la base (hors de public/, qui n'est servi tel quel qu'en développement).
export function dossierUploads() {
  return resolve(process.env.NUXT_UPLOADS_PATH || '.data/uploads')
}

// Retrouve une page modifiable, ou renvoie une 404.
export function definitionPage(pageId: string | undefined) {
  const page = pageId ? pageEditable(pageId) : undefined
  if (!page) throw createError({ statusCode: 404, statusMessage: 'Page introuvable' })
  return page
}

// Retrouve une section d'une page modifiable, ou renvoie une 404.
export function definitionSection(pageId: string | undefined, sectionId: string | undefined) {
  definitionPage(pageId)
  const section = sectionId ? sectionDePage(pageId as string, sectionId) : undefined
  if (!section) throw createError({ statusCode: 404, statusMessage: 'Section introuvable' })
  return section
}

// Contenu actuel d'une section : valeurs par défaut + valeurs modifiées en base.
export async function contenuSection(pageId: string, sectionId: string) {
  const section = definitionSection(pageId, sectionId)
  const ligne = await useDb().query.sectionContenus.findFirst({
    where: and(eq(schema.sectionContenus.pageId, pageId), eq(schema.sectionContenus.section, sectionId))
  })
  const enregistre = ligne ? JSON.parse(ligne.contenu) : {}
  return { ...valeursParDefaut(section), ...enregistre } as Record<string, string>
}

// Contenu de toute une page (valeurs par défaut + modifications en base).
// Sans base disponible (génération statique), renvoie les valeurs par défaut.
export async function contenuPageComplet(pageId: string) {
  definitionPage(pageId)
  const contenu: Record<string, Record<string, string>> = pageParDefaut(pageId)
  try {
    const lignes = await useDb().select().from(schema.sectionContenus).where(eq(schema.sectionContenus.pageId, pageId))
    for (const l of lignes) {
      if (contenu[l.section]) Object.assign(contenu[l.section], JSON.parse(l.contenu))
    }
  } catch (e) {
    console.warn(`[acogim] Contenu de « ${pageId} » indisponible, valeurs par défaut utilisées :`, (e as Error).message)
  }
  return contenu
}

// Section complète pour l'admin : page, définition, contenu et historique (100 dernières modifications).
export async function chargerSection(pageId: string, sectionId: string) {
  const page = definitionPage(pageId)
  const section = definitionSection(pageId, sectionId)
  const historique = await useDb()
    .select({
      id: schema.sectionHistory.id,
      champ: schema.sectionHistory.fieldName,
      type: schema.sectionHistory.changeType,
      ancienne: schema.sectionHistory.oldValue,
      nouvelle: schema.sectionHistory.newValue,
      date: schema.sectionHistory.createdAt,
      auteur: schema.users.nom
    })
    .from(schema.sectionHistory)
    .leftJoin(schema.users, eq(schema.users.id, schema.sectionHistory.userId))
    .where(and(eq(schema.sectionHistory.pageId, pageId), eq(schema.sectionHistory.sectionName, sectionId)))
    .orderBy(desc(schema.sectionHistory.id))
    .limit(100)

  return {
    page: { id: page.id, titre: page.titre, url: page.url },
    section,
    contenu: await contenuSection(pageId, sectionId),
    historique
  }
}
