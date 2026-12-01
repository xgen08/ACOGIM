// Sections de la page « Nos activités / Immobilier » éditables depuis /admin/site/immobilier.
// Les biens affichés viennent de data/phototheque.js (catégorie « Immobilier »).
import { sectionDevis, titres } from './champsCommuns.js'

const lignesBanniere = [
  ['Achat et vente de', 'parcelles.'],
  ['Construction', 'immobilière.'],
  ['Gestion et vente de', 'biens immobiliers.']
]

const accompagnement = [
  ['Pour les vendeurs', "Estimation, mise en valeur du bien, mise en relation avec des acquéreurs qualifiés et suivi jusqu'à la signature."],
  ['Pour les acquéreurs', 'Sélection de biens correspondant à votre budget et à votre projet, vérification des documents et accompagnement administratif.']
]

export const sectionsImmobilier = [
  {
    id: 'banniere',
    titre: 'Bannière',
    description: 'Photo de fond et titre sur trois lignes.',
    icon: 'camera',
    visible: true,
    champs: [
      { key: 'image', label: 'Photo de fond', type: 'image', defaut: '/images/placeholder/about-main.jpg' },
      { key: 'eyebrow', label: 'Surtitre', type: 'text', defaut: 'Nos activités / Immobilier' },
      ...lignesBanniere.flatMap(([texte, accent], i) => [
        { key: `ligne_${i + 1}`, label: 'Texte', type: 'text', groupe: `Ligne ${i + 1} du titre`, defaut: texte },
        { key: `ligne_${i + 1}_accent`, label: 'Partie en couleur', type: 'text', groupe: `Ligne ${i + 1} du titre`, defaut: accent }
      ])
    ]
  },
  {
    id: 'accompagnement',
    titre: 'Notre accompagnement',
    description: 'Deux cartes : pour les vendeurs et pour les acquéreurs.',
    icon: 'users',
    visible: true,
    champs: [
      ...titres('Notre accompagnement', 'Vendeurs comme acquéreurs,', 'un même suivi.'),
      ...accompagnement.flatMap(([titre, texte], i) => [
        { key: `carte_${i + 1}_titre`, label: 'Titre', type: 'text', groupe: titre, defaut: titre },
        { key: `carte_${i + 1}_texte`, label: 'Texte', type: 'textarea', groupe: titre, defaut: texte }
      ])
    ]
  },
  {
    id: 'biens',
    titre: 'Biens disponibles',
    description: 'Titre et bouton au-dessus des biens (biens : data/phototheque.js).',
    icon: 'home',
    visible: true,
    champs: [
      ...titres('Biens disponibles', 'Dans notre', 'photothèque.'),
      { key: 'bouton', label: 'Bouton', type: 'text', defaut: 'Toute la photothèque' }
    ]
  },
  sectionDevis({ titre: 'Un bien à vendre', accent: 'ou à acquérir ?', formulaire: 'Décrivez votre projet immobilier' })
]
