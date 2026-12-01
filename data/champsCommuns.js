// Champs réutilisés par les sections des pages modifiables (voir data/pagesEditables.js).

// Surtitre + titre + partie du titre en couleur (orange italique).
export const titres = (eyebrow, titre, accent) => [
  { key: 'eyebrow', label: 'Surtitre', type: 'text', defaut: eyebrow },
  { key: 'titre', label: 'Titre', type: 'text', defaut: titre },
  { key: 'titre_accent', label: 'Titre (partie en couleur)', type: 'text', defaut: accent }
]

// Bannière en haut de page (composant PageHero).
export const sectionBanniere = ({ image, eyebrow, titre, accent, introduction }) => ({
  id: 'banniere',
  titre: 'Bannière',
  description: 'Photo de fond, titre et texte d’introduction de la page.',
  icon: 'camera',
  visible: true,
  champs: [
    { key: 'image', label: 'Photo de fond', type: 'image', defaut: image },
    { key: 'eyebrow', label: 'Surtitre', type: 'text', defaut: eyebrow },
    { key: 'titre', label: 'Titre', type: 'text', defaut: titre },
    { key: 'titre_accent', label: 'Titre (partie en couleur)', type: 'text', defaut: accent },
    ...(introduction !== undefined ? [{ key: 'introduction', label: 'Introduction', type: 'textarea', defaut: introduction }] : [])
  ]
})

// Bloc « Demande de devis » en bas de page (composant DevisSection).
export const INTRO_DEVIS = 'Décrivez-nous votre besoin : nous revenons vers vous pour en discuter et vous proposer un devis.'
export const sectionDevis = ({ eyebrow = 'Demande de devis', titre, accent, intro = INTRO_DEVIS, formulaire }) => ({
  id: 'devis',
  titre: 'Demande de devis',
  description: 'Texte à côté du formulaire de demande de devis, en bas de page.',
  icon: 'clipboard',
  visible: true,
  champs: [
    ...titres(eyebrow, titre, accent),
    { key: 'intro', label: 'Texte', type: 'textarea', defaut: intro },
    ...(formulaire !== undefined ? [{ key: 'titre_formulaire', label: 'Titre du formulaire', type: 'text', defaut: formulaire }] : [])
  ]
})

// Lien « tel: » à partir d'un numéro affiché (« +225 07 07 00 02 07 » → « +2250707000207 »).
export const lienTelephone = (numero) => (numero || '').replace(/[^\d+]/g, '')
