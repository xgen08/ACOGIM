// Sections de la page « Qui sommes-nous » éditables depuis /admin/site/qui-sommes-nous.
// Même principe que data/sectionsAccueil.js : champs « text », « textarea » ou « image »,
// valeurs par défaut reprises du contenu d'origine de pages/qui-sommes-nous.vue et data/entreprise.js.
import { histoire, equipe } from './entreprise.js'

const titres = (eyebrow, titre, accent) => [
  { key: 'eyebrow', label: 'Surtitre', type: 'text', defaut: eyebrow },
  { key: 'titre', label: 'Titre', type: 'text', defaut: titre },
  { key: 'titre_accent', label: 'Titre (partie en couleur)', type: 'text', defaut: accent }
]

const fiche = [
  ['SARL', 'Forme juridique'],
  ['02', "Pôles d'activité"],
  ['Bingerville', 'Siège, Abidjan']
]

const valeurs = [
  ['Professionnalisme', 'Maîtrise technique et rigueur dans chaque intervention.'],
  ['Intégrité', 'Transparence avec nos clients, nos partenaires et nos équipes.'],
  ['Qualité', 'Des solutions fiables, durables et performantes.'],
  ['Innovation', 'La recherche constante de meilleures façons de faire.'],
  ['Sécurité', 'La protection des personnes, des sites et des équipements.']
]

const poles = [
  ['Pôle immobilier', 'Acquisition de terrains et de biens, construction civile et industrielle, gestion et vente de biens immobiliers.'],
  ['Pôle industriel', 'Études techniques, réalisation, maintenance, conseil, formation et accompagnement à la certification ISO.']
]

export const sectionsQuiSommesNous = [
  {
    id: 'banniere',
    titre: 'Bannière',
    description: 'Photo de fond, titre et texte d’introduction de la page.',
    icon: 'camera',
    visible: true,
    champs: [
      { key: 'image', label: 'Photo de fond', type: 'image', defaut: '/images/placeholder/cta-bg.jpg' },
      { key: 'eyebrow', label: 'Surtitre', type: 'text', defaut: 'Qui sommes-nous' },
      { key: 'titre', label: 'Titre', type: 'text', defaut: 'Une entreprise,' },
      { key: 'titre_accent', label: 'Titre (partie en couleur)', type: 'text', defaut: "deux pôles d'expertise." },
      { key: 'introduction', label: 'Introduction', type: 'textarea', defaut: 'ACOGIM-CI SARL accompagne particuliers, entreprises et partenaires institutionnels dans leurs projets immobiliers et industriels.' }
    ]
  },
  {
    id: 'fiche',
    titre: "Fiche d'identité",
    description: 'Les trois chiffres à cheval sous la bannière (forme juridique, pôles, siège).',
    icon: 'clipboard',
    visible: true,
    champs: fiche.flatMap(([valeur, label], i) => [
      { key: `fiche_${i + 1}_valeur`, label: 'Valeur', type: 'text', groupe: `Élément ${i + 1}`, defaut: valeur },
      { key: `fiche_${i + 1}_label`, label: 'Libellé', type: 'text', groupe: `Élément ${i + 1}`, defaut: label }
    ])
  },
  {
    id: 'presentation',
    titre: 'Présentation générale',
    description: 'Texte de présentation, avec deux photos.',
    icon: 'book',
    visible: true,
    champs: [
      { key: 'image', label: 'Photo principale', type: 'image', defaut: '/images/placeholder/about-main.jpg' },
      { key: 'image_secondaire', label: 'Photo secondaire', type: 'image', defaut: '/images/placeholder/about-overlay.jpg' },
      ...titres('Présentation générale', 'ACOGIM-CI SARL,', 'immobilier et industrie.'),
      { key: 'paragraphe_1', label: 'Paragraphe 1 (**mot** = en gras)', type: 'textarea', defaut: "ACOGIM-CI est une société à responsabilité limitée (SARL) dont le siège est à Bingerville, Abidjan. Elle est spécialisée dans deux domaines d'activités stratégiques : l'immobilier et l'industrie." },
      { key: 'paragraphe_2', label: 'Paragraphe 2 (**mot** = en gras)', type: 'textarea', defaut: 'Elle accompagne les particuliers, les entreprises et les partenaires institutionnels en proposant des solutions adaptées à leurs besoins et aux exigences de leur secteur.' }
    ]
  },
  {
    id: 'histoire',
    titre: 'Notre histoire',
    description: 'Les étapes clés de l’entreprise (contenu provisoire).',
    icon: 'flame',
    visible: true,
    champs: [
      ...titres('Notre histoire', 'Les étapes', 'qui nous ont construits.'),
      ...histoire.etapes.flatMap((e, i) => [
        { key: `etape_${i + 1}_annee`, label: 'Période', type: 'text', groupe: `Étape ${i + 1}`, defaut: e.annee },
        { key: `etape_${i + 1}_titre`, label: 'Titre', type: 'text', groupe: `Étape ${i + 1}`, defaut: e.titre },
        { key: `etape_${i + 1}_texte`, label: 'Texte', type: 'textarea', groupe: `Étape ${i + 1}`, defaut: e.texte }
      ])
    ]
  },
  {
    id: 'vision',
    titre: 'Vision et mission',
    description: 'Deux encarts sur fond photo : notre vision et notre mission.',
    icon: 'eye',
    visible: true,
    champs: [
      { key: 'image', label: 'Photo de fond', type: 'image', defaut: '/images/placeholder/stats-bg.jpg' },
      { key: 'vision_eyebrow', label: 'Surtitre', type: 'text', groupe: 'Notre vision', defaut: 'Notre vision' },
      { key: 'vision_titre', label: 'Titre', type: 'text', groupe: 'Notre vision', defaut: 'Devenir un' },
      { key: 'vision_titre_accent', label: 'Titre (partie en couleur)', type: 'text', groupe: 'Notre vision', defaut: 'partenaire de référence.' },
      { key: 'vision_texte', label: 'Texte', type: 'textarea', groupe: 'Notre vision', defaut: "ACOGIM-CI ambitionne de devenir un partenaire de référence dans l'immobilier et l'industrie, en apportant des solutions fiables, durables et performantes, et en contribuant durablement au développement de ses clients et de ses partenaires." },
      { key: 'mission_eyebrow', label: 'Surtitre', type: 'text', groupe: 'Notre mission', defaut: 'Notre mission' },
      { key: 'mission_titre', label: 'Titre', type: 'text', groupe: 'Notre mission', defaut: 'Des solutions' },
      { key: 'mission_titre_accent', label: 'Titre (partie en couleur)', type: 'text', groupe: 'Notre mission', defaut: 'adaptées à chaque projet.' },
      { key: 'mission_texte', label: 'Texte', type: 'textarea', groupe: 'Notre mission', defaut: "Accompagner les particuliers, les entreprises et les partenaires institutionnels dans la réalisation de leurs projets, avec des solutions adaptées à leurs besoins et aux exigences de leur secteur, fondées sur l'écoute et la maîtrise technique." }
    ]
  },
  {
    id: 'valeurs',
    titre: 'Nos valeurs',
    description: 'Les cinq valeurs de l’entreprise.',
    icon: 'award',
    visible: true,
    champs: [
      ...titres('Nos valeurs', 'Ce qui guide', 'chacune de nos actions.'),
      ...valeurs.flatMap(([titre, desc], i) => [
        { key: `valeur_${i + 1}_titre`, label: 'Titre', type: 'text', groupe: `Valeur ${i + 1}`, defaut: titre },
        { key: `valeur_${i + 1}_texte`, label: 'Description', type: 'textarea', groupe: `Valeur ${i + 1}`, defaut: desc }
      ])
    ]
  },
  {
    id: 'equipe',
    titre: 'Notre équipe',
    description: 'Les membres de l’équipe, avec leur photo (contenu provisoire).',
    icon: 'users',
    visible: true,
    champs: [
      ...titres('Notre équipe', 'Les femmes et les hommes', "d'ACOGIM-CI."),
      ...equipe.membres.flatMap((m, i) => [
        { key: `membre_${i + 1}_photo`, label: 'Photo', type: 'image', groupe: `Membre ${i + 1}`, defaut: m.photo },
        { key: `membre_${i + 1}_nom`, label: 'Nom', type: 'text', groupe: `Membre ${i + 1}`, defaut: m.nom },
        { key: `membre_${i + 1}_fonction`, label: 'Fonction', type: 'text', groupe: `Membre ${i + 1}`, defaut: m.fonction },
        { key: `membre_${i + 1}_expertise`, label: 'Expertise', type: 'text', groupe: `Membre ${i + 1}`, defaut: m.expertise }
      ])
    ]
  },
  {
    id: 'poles',
    titre: 'Nos deux pôles',
    description: 'Résumé des deux pôles avec liens, sur fond photo.',
    icon: 'layers',
    visible: true,
    champs: [
      { key: 'image', label: 'Photo de fond', type: 'image', defaut: '/images/placeholder/construction-site.jpg' },
      ...titres("Nos domaines d'activité", 'Deux pôles,', 'une seule exigence.'),
      ...poles.flatMap(([titre, desc], i) => [
        { key: `pole_${i + 1}_titre`, label: 'Titre', type: 'text', groupe: titre, defaut: titre },
        { key: `pole_${i + 1}_texte`, label: 'Description', type: 'textarea', groupe: titre, defaut: desc }
      ])
    ]
  }
]
