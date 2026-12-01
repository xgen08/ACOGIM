// Sections de la page d'accueil éditables depuis /admin/site/accueil (déclarée dans data/pagesEditables.js).
//
// Chaque section décrit ses champs (type « text », « textarea » ou « image ») et leur
// valeur par défaut, reprise du contenu actuel de pages/index.vue.
// Les modifications faites dans l'admin sont enregistrées en base (table section_contenus)
// et tracées dans section_history.
//
// « visible » reprend les interrupteurs afficherRealisations / afficherChiffres /
// afficherOpportunites de pages/index.vue.

const titres = (eyebrow, titre, accent) => [
  { key: 'eyebrow', label: 'Surtitre', type: 'text', defaut: eyebrow },
  { key: 'titre', label: 'Titre', type: 'text', defaut: titre },
  { key: 'titre_accent', label: 'Titre (partie en couleur)', type: 'text', defaut: accent }
]

// Photos d'origine de la bannière et leur description (texte alternatif, non modifiable dans l'admin).
export const slides = [
  ['/images/hero/industrie-plan-technique.webp', 'Plan technique d’une pièce mécanique'],
  ['/images/hero/immobilier-plans-villa.avif', 'Plans et façades d’une villa'],
  ['/images/hero/immobilier-plan-rdc.jpg', 'Plan du rez-de-chaussée d’une maison'],
  ['/images/hero/immobilier-plan-maison.webp', 'Plan d’une maison de plain-pied'],
  ['/images/hero/chantier-villa.webp', 'Construction d’une villa R+1'],
  ['/images/hero/industrie-tablette.avif', 'Technicien contrôlant une installation industrielle sur tablette'],
  ['/images/hero/chantier-grues.avif', 'Chantier de plusieurs immeubles avec grues'],
  ['/images/hero/industrie-maintenance-ligne.webp', 'Technicien en maintenance sur une ligne de production'],
  ['/images/hero/chantier-coffrage.jpeg', 'Coffrage d’une dalle sur un chantier'],
  ['/images/hero/industrie-courroie.jpeg', 'Technicien réglant la courroie d’une machine']
]

const poles = [
  {
    titre: 'Pôle immobilier',
    image: '/images/placeholder/projet-immobilier.jpg',
    texte: 'Terrains, biens immobiliers, projets de construction : nous accompagnons particuliers, entreprises et investisseurs à chaque étape.',
    services: ['Acquisition de terrains et de biens immobiliers', 'Construction civile et industrielle', 'Gestion immobilière', 'Vente de biens immobiliers'],
    bouton: 'Découvrir nos services immobiliers'
  },
  {
    titre: 'Pôle industriel',
    image: '/images/placeholder/stats-bg.jpg',
    texte: "Des prestations techniques pour les entreprises, les industries et les organismes, de l'étude à l'amélioration continue.",
    services: ['Études techniques et ingénierie', 'Réalisation de projets industriels', 'Maintenance industrielle', 'Conseil et accompagnement', 'Formation professionnelle', 'Accompagnement à la certification ISO'],
    bouton: 'Découvrir nos services industriels'
  }
]

const engagements = [
  {
    titre: 'Qualité',
    desc: 'Des solutions fiables, durables et performantes, suivies avec rigueur de l’étude à la livraison.',
    points: [['De l’étude à la livraison', 'Chaque projet est suivi avec la même rigueur, à chaque étape.'], ['Des solutions durables', 'Des réalisations fiables et performantes, pensées pour durer.']]
  },
  {
    titre: 'Sécurité',
    desc: 'La sécurité des personnes, des sites et des équipements est intégrée à chacune de nos interventions.',
    points: [['Les personnes d’abord', 'La sécurité des équipes et des usagers guide chaque intervention.'], ['Sites et équipements', 'Protection des sites, des installations et des équipements.']]
  },
  {
    titre: 'Satisfaction client',
    desc: "L'écoute de vos besoins guide nos propositions, avec un interlocuteur dédié tout au long du projet.",
    points: [['Un interlocuteur dédié', 'Un contact unique pour suivre votre projet du début à la fin.'], ['À l’écoute de vos besoins', 'Des propositions adaptées à vos attentes et à votre secteur.']]
  }
]

const chiffres = [
  ['2026', 'Année de référence'],
  ['2', "Pôles d'activité"],
  ['10', 'Services proposés'],
  ['3', 'Projets présentés']
]

export const sectionsAccueil = [
  {
    id: 'banniere',
    titre: 'Bannière',
    description: 'Carrousel de photos en plein écran avec le titre et les boutons principaux.',
    icon: 'camera',
    visible: true,
    champs: [
      { key: 'eyebrow', label: 'Surtitre', type: 'text', defaut: "ACOGIM-CI · Bingerville, Côte d'Ivoire" },
      { key: 'titre', label: 'Titre', type: 'text', defaut: 'Des solutions intégrées pour vos projets' },
      { key: 'titre_accent', label: 'Titre (partie en couleur)', type: 'text', defaut: 'immobiliers et industriels.' },
      { key: 'sous_titre', label: 'Sous-titre', type: 'textarea', defaut: 'Immobilier et industrie : deux pôles une même exigence de qualité,\nde professionnalisme et de satisfaction client.' },
      { key: 'bouton_principal', label: 'Bouton principal', type: 'text', defaut: 'Parlons de votre projet' },
      { key: 'bouton_secondaire', label: 'Bouton secondaire', type: 'text', defaut: 'Nos deux pôles' },
      ...slides.map(([src], i) => ({ key: `photo_${i + 1}`, label: `Photo ${i + 1}`, type: 'image', defaut: src }))
    ]
  },
  {
    id: 'presentation',
    titre: 'Présentation',
    description: "Présentation d'ACOGIM-CI SARL avec photo et encart « 02 pôles d'activité ».",
    icon: 'book',
    visible: true,
    champs: [
      { key: 'image', label: 'Photo', type: 'image', defaut: '/images/placeholder/about-main.jpg' },
      { key: 'encart_nombre', label: 'Encart : nombre', type: 'text', defaut: '02' },
      { key: 'encart_texte', label: 'Encart : texte', type: 'text', defaut: "Pôles d'activité" },
      ...titres("Présentation d'ACOGIM-CI SARL", "Bâtir l'avenir,", 'optimiser la performance.'),
      { key: 'paragraphe_1', label: 'Paragraphe 1 (**mot** = en gras)', type: 'textarea', defaut: "ACOGIM-CI SARL est une société à responsabilité limitée spécialisée dans deux domaines d'activités stratégiques : **l'immobilier** et **l'industrie**. Elle accompagne les particuliers, les entreprises et les partenaires institutionnels dans la réalisation de leurs projets." },
      { key: 'paragraphe_2', label: 'Paragraphe 2 (**mot** = en gras)', type: 'textarea', defaut: "Guidée par la qualité, le professionnalisme, l'innovation et la satisfaction client, ACOGIM-CI ambitionne de devenir un partenaire de référence, en apportant des solutions fiables, durables et performantes." },
      { key: 'bouton', label: 'Bouton', type: 'text', defaut: 'Découvrir ACOGIM-CI' }
    ]
  },
  {
    id: 'poles',
    titre: 'Nos activités',
    description: 'Les deux pôles : immobilier et industriel.',
    icon: 'layers',
    visible: true,
    champs: [
      ...titres('Nos activités', 'Deux pôles,', 'une même exigence.'),
      ...poles.flatMap((p, i) => {
        const g = p.titre
        return [
          { key: `pole_${i + 1}_titre`, label: 'Titre', type: 'text', groupe: g, defaut: p.titre },
          { key: `pole_${i + 1}_image`, label: 'Photo', type: 'image', groupe: g, defaut: p.image },
          { key: `pole_${i + 1}_texte`, label: 'Texte', type: 'textarea', groupe: g, defaut: p.texte },
          { key: `pole_${i + 1}_services`, label: 'Services (un par ligne)', type: 'textarea', groupe: g, defaut: p.services.join('\n') },
          { key: `pole_${i + 1}_bouton`, label: 'Bouton', type: 'text', groupe: g, defaut: p.bouton }
        ]
      })
    ]
  },
  {
    id: 'engagements',
    titre: 'Nos engagements',
    description: 'Qualité, sécurité et satisfaction client, présentés en onglets.',
    icon: 'shield',
    visible: true,
    champs: [
      { key: 'image', label: 'Photo de fond', type: 'image', defaut: '/images/placeholder/construction-site.jpg' },
      ...titres('Nos engagements', 'Qualité, sécurité', 'satisfaction client.'),
      ...engagements.flatMap((e, i) => {
        const g = e.titre
        return [
          { key: `engagement_${i + 1}_titre`, label: 'Titre', type: 'text', groupe: g, defaut: e.titre },
          { key: `engagement_${i + 1}_texte`, label: 'Description', type: 'textarea', groupe: g, defaut: e.desc },
          ...e.points.flatMap(([nom, detail], j) => [
            { key: `engagement_${i + 1}_point_${j + 1}`, label: `Point ${j + 1} : titre`, type: 'text', groupe: g, defaut: nom },
            { key: `engagement_${i + 1}_point_${j + 1}_detail`, label: `Point ${j + 1} : détail`, type: 'textarea', groupe: g, defaut: detail }
          ])
        ]
      })
    ]
  },
  {
    id: 'realisations',
    titre: 'Réalisations et références',
    description: 'Projets sur le terrain, filtrables par catégorie.',
    icon: 'award',
    visible: true,
    champs: [...titres('Réalisations et références', 'Nos projets', 'sur le terrain.')]
  },
  {
    id: 'chiffres',
    titre: 'Chiffres clés',
    description: 'Bandeau de quatre chiffres clés.',
    icon: 'check',
    visible: false,
    champs: [
      { key: 'date', label: 'Chiffres arrêtés au (AAAA-MM-JJ)', type: 'text', defaut: '2026-11-12' },
      ...chiffres.flatMap(([valeur, label], i) => [
        { key: `chiffre_${i + 1}_valeur`, label: 'Valeur', type: 'text', groupe: `Chiffre ${i + 1}`, defaut: valeur },
        { key: `chiffre_${i + 1}_label`, label: 'Libellé', type: 'text', groupe: `Chiffre ${i + 1}`, defaut: label }
      ])
    ]
  },
  {
    id: 'opportunites',
    titre: 'Actualités et opportunités',
    description: 'Annonces immobilières du moment (data/annonces.js).',
    icon: 'home',
    visible: false,
    champs: [
      ...titres('Actualités et opportunités', 'Les opportunités', 'immobilières du moment.'),
      { key: 'lien', label: 'Lien vers les services', type: 'text', defaut: 'Tous nos services immobiliers →' }
    ]
  }
]
