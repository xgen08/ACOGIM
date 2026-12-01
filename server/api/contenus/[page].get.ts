// Contenu public d'une page modifiable (textes et images modifiés depuis /admin/site/<page>).
export default defineEventHandler((event) => contenuPageComplet(getRouterParam(event, 'page') as string))
