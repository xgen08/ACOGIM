// Sections de la page « Photothèque » éditables depuis /admin/site/phototheque.
// Les éléments de la photothèque restent dans data/phototheque.js (partagés avec les activités).
import { sectionBanniere, sectionDevis, titres } from './champsCommuns.js'

export const sectionsPhototheque = [
  sectionBanniere({
    image: '/images/placeholder/construction-site.jpg',
    eyebrow: 'Photothèque',
    titre: 'Biens et services,',
    accent: 'sur devis.',
    introduction: "Chaque bien ou service peut faire l'objet d'une demande de devis directe : sélectionnez un élément et complétez le formulaire, notre équipe revient vers vous avec une proposition adaptée. Photos génériques à titre d'illustration."
  }),
  {
    id: 'catalogue',
    titre: 'Catalogue',
    description: 'Titre au-dessus des biens et services (éléments : data/phototheque.js).',
    icon: 'layers',
    visible: true,
    champs: titres('La photothèque', 'Sélectionnez,', 'nous chiffrons.')
  },
  sectionDevis({ titre: 'Recevez', accent: 'une proposition adaptée.' })
]
