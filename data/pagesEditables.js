// Pages du site dont les textes et les images se modifient depuis l'admin (/admin/site/<page>).
// Pour rendre une nouvelle page modifiable : décrire ses sections (comme data/sectionsAccueil.js),
// l'ajouter ici, puis lire son contenu dans la page avec `await useContenuPage('<id>')`.
import { sectionsAccueil } from './sectionsAccueil.js'
import { sectionsQuiSommesNous } from './sectionsQuiSommesNous.js'
import { sectionsConstruction } from './sectionsConstruction.js'
import { sectionsImmobilier } from './sectionsImmobilier.js'
import { sectionsIndustrie } from './sectionsIndustrie.js'
import { sectionsRealisations } from './sectionsRealisations.js'
import { sectionsPhototheque } from './sectionsPhototheque.js'
import { sectionsContact } from './sectionsContact.js'

// Dans l'ordre du menu du site.
export const pagesEditables = [
  { id: 'accueil', titre: 'Accueil', url: '/', icon: 'home', sections: sectionsAccueil },
  { id: 'qui-sommes-nous', titre: 'Qui sommes-nous', url: '/qui-sommes-nous', icon: 'users', sections: sectionsQuiSommesNous },
  { id: 'construction', titre: 'Construction', url: '/activites/construction', icon: 'layers', sections: sectionsConstruction },
  { id: 'immobilier', titre: 'Immobilier', url: '/activites/immobilier', icon: 'map-pin', sections: sectionsImmobilier },
  { id: 'industrie', titre: 'Industrie', url: '/activites/industrie', icon: 'settings', sections: sectionsIndustrie },
  { id: 'realisations', titre: 'Réalisations', url: '/realisations', icon: 'award', sections: sectionsRealisations },
  { id: 'phototheque', titre: 'Photothèque', url: '/phototheque', icon: 'camera', sections: sectionsPhototheque },
  { id: 'contact', titre: 'Contact', url: '/contact', icon: 'clipboard', sections: sectionsContact }
]

export const pageEditable = (id) => pagesEditables.find((p) => p.id === id)

export const sectionDePage = (pageId, sectionId) => pageEditable(pageId)?.sections.find((s) => s.id === sectionId)

// Valeurs par défaut d'une section : { cle: valeur }.
export const valeursParDefaut = (section) => Object.fromEntries(section.champs.map((c) => [c.key, c.defaut ?? '']))

// Valeurs par défaut de toute une page : { section: { cle: valeur } }.
export const pageParDefaut = (pageId) =>
  Object.fromEntries((pageEditable(pageId)?.sections ?? []).map((s) => [s.id, valeursParDefaut(s)]))
