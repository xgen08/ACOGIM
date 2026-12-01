// Sections de la page « Contact » éditables depuis /admin/site/contact.
import { sectionBanniere, sectionDevis } from './champsCommuns.js'

export const sectionsContact = [
  sectionBanniere({
    image: '/images/placeholder/cta-bg.jpg',
    eyebrow: 'Contact',
    titre: 'Parlons de',
    accent: 'votre projet.',
    introduction: 'Un projet immobilier, une construction ou un besoin de maintenance : écrivez-nous ou appelez-nous directement.'
  }),
  {
    id: 'coordonnees',
    titre: 'Coordonnées',
    description: 'Les trois cartes adresse, agence et contact projet, sous la bannière.',
    icon: 'map-pin',
    visible: true,
    champs: [
      { key: 'adresse_titre', label: 'Titre', type: 'text', groupe: 'Adresse', defaut: 'Adresse' },
      { key: 'adresse_lignes', label: 'Adresse (une ligne par ligne)', type: 'textarea', groupe: 'Adresse', defaut: 'Ayopoumin Ex-Mittérand, Villa n° 356\nBingerville\nBP : 705 CIDEX 03 Abidjan' },
      { key: 'agence_titre', label: 'Titre', type: 'text', groupe: 'Agence', defaut: 'Agence' },
      { key: 'agence_telephones', label: 'Téléphones (un par ligne)', type: 'textarea', groupe: 'Agence', defaut: '+225 27 24 45 14 22' },
      { key: 'projet_titre', label: 'Titre', type: 'text', groupe: 'Contact projet', defaut: 'Contact projet — M. YEO Nandielè' },
      { key: 'projet_telephones', label: 'Téléphones (un par ligne)', type: 'textarea', groupe: 'Contact projet', defaut: '+225 07 07 00 02 07\n+225 01 05 00 01 50' }
    ]
  },
  sectionDevis({ eyebrow: 'Écrivez-nous', titre: 'Envoyez-nous', accent: 'un message.', formulaire: 'Envoyez-nous un message' })
]
