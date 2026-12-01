import { pageParDefaut } from '~/data/pagesEditables.js'

// Textes et images d'une page modifiable depuis /admin/site/<page> (voir data/pagesEditables.js).
// Valeurs par défaut complétées par les modifications enregistrées en base.
//   const c = await useContenuPage('accueil')
//   {{ c.banniere.titre }}
export async function useContenuPage(pageId) {
  const defauts = pageParDefaut(pageId)
  const { data } = await useFetch(`/api/contenus/${pageId}`, { key: `contenu-${pageId}`, default: () => ({}) })
  return computed(() =>
    Object.fromEntries(Object.entries(defauts).map(([id, valeurs]) => [id, { ...valeurs, ...(data.value?.[id] ?? {}) }]))
  )
}

// « **mot** » s'affiche en gras : découpe un texte en morceaux { texte, gras } (sans HTML injecté).
export const enGras = (texte) => (texte || '').split('**').map((t, i) => ({ texte: t, gras: i % 2 === 1 })).filter((m) => m.texte)
