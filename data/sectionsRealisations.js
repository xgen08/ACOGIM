// Sections de la page « Réalisations » éditables depuis /admin/site/realisations.
// La liste des projets elle-même reste dans data/projets.js (partagée avec l'accueil et les activités).
import { sectionBanniere, titres } from './champsCommuns.js'

export const sectionsRealisations = [
  sectionBanniere({
    image: '/images/placeholder/hero-construction.jpg',
    eyebrow: 'Réalisations',
    titre: 'Nos projets, réalisés,',
    accent: 'en cours et à venir.',
    introduction: 'Les visuels ci-dessous sont des illustrations provisoires : les photos réelles de chaque chantier viendront les remplacer au fil des livraisons.'
  }),
  {
    id: 'projets',
    titre: 'Liste des projets',
    description: 'Titre au-dessus des projets et de leurs filtres (projets : data/projets.js).',
    icon: 'award',
    visible: true,
    champs: titres('Nos projets', 'Présentés', "tels qu'ils sont.")
  }
]
