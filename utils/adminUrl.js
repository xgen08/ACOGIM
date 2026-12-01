/* global __ADMIN_PATH__ */

// URL d'une page de l'administration. L'adresse de base vient de ADMIN_PATH (voir nuxt.config.ts).
// adminUrl()                 → '/gestion-k7x2q9'
// adminUrl('/demandes/12')   → '/gestion-k7x2q9/demandes/12'
export function adminUrl(sousChemin = '') {
  return __ADMIN_PATH__ + sousChemin
}
