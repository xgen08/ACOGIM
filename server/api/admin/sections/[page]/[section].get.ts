// Formulaire d'une section de page : définition des champs, contenu actuel et historique.
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  return chargerSection(getRouterParam(event, 'page') as string, getRouterParam(event, 'section') as string)
})
