// Sections de la page « Nos activités / Construction » éditables depuis /admin/site/construction.
// L'offre et les projets affichés viennent de data/phototheque.js et data/projets.js.
import { sectionBanniere, sectionDevis, titres } from './champsCommuns.js'

const etapes = [
  ['Étude & conception', 'Analyse du terrain, plans, budget prévisionnel et permis de construire.'],
  ['Réalisation', 'Suivi de chantier, contrôle qualité et respect des délais convenus.'],
  ['Gestion & vente', 'Mise en location, gestion locative ou mise en vente du bien livré.']
]

export const sectionsConstruction = [
  sectionBanniere({
    image: '/images/placeholder/construction-site.jpg',
    eyebrow: 'Nos activités / Construction',
    titre: 'Construction, gestion et vente de',
    accent: 'biens immobiliers.',
    introduction: 'Du terrain à la livraison, ACOGIM-CI pilote vos projets de construction et assure la gestion locative ou la revente des biens livrés.'
  }),
  {
    id: 'demarche',
    titre: 'Notre démarche',
    description: 'Les trois étapes, du terrain à la livraison.',
    icon: 'layers',
    visible: true,
    champs: [
      ...titres('Notre démarche', 'Du terrain', 'à la livraison.'),
      ...etapes.flatMap(([titre, texte], i) => [
        { key: `etape_${i + 1}_titre`, label: 'Titre', type: 'text', groupe: `Étape ${i + 1}`, defaut: titre },
        { key: `etape_${i + 1}_texte`, label: 'Texte', type: 'textarea', groupe: `Étape ${i + 1}`, defaut: texte }
      ])
    ]
  },
  {
    id: 'offre',
    titre: 'Offre et réalisations',
    description: 'Titre et bouton du bloc offre clé en main (offre et projets : data/phototheque.js, data/projets.js).',
    icon: 'home',
    visible: true,
    champs: [
      ...titres('Offre & réalisations', 'Clé en main,', 'du permis aux clés.'),
      { key: 'bouton', label: 'Bouton', type: 'text', defaut: 'Demander un devis' }
    ]
  },
  sectionDevis({ titre: 'Un terrain,', accent: 'un projet ?', formulaire: 'Parlez-nous de votre projet de construction' })
]
