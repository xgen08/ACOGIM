// Sections de la page « Nos activités / Industrie » éditables depuis /admin/site/industrie.
// Les projets affichés viennent de data/projets.js (catégorie « Industrie »).
import { sectionBanniere, sectionDevis, titres } from './champsCommuns.js'

const services = [
  ['Études techniques et ingénierie', 'Analyse des besoins, études de faisabilité, diagnostics techniques et préparation des projets.'],
  ['Réalisation de projets industriels', 'Mise en œuvre des projets selon les exigences techniques, les délais et les objectifs définis avec le client.'],
  ['Maintenance industrielle', 'Maintenance préventive et corrective, diagnostic des pannes et amélioration de la fiabilité des équipements.'],
  ['Conseil et accompagnement', "Assistance technique, optimisation des processus et accompagnement des entreprises dans leurs projets d'amélioration."],
  ['Formation professionnelle', 'Formations destinées aux équipes techniques, pour renforcer les compétences et la sécurité au quotidien.'],
  ['Qualité et normes ISO', 'Accompagnement à la mise en place de systèmes de management de la qualité, préparation aux audits et appui aux démarches de certification.']
]

export const sectionsIndustrie = [
  sectionBanniere({
    image: '/images/placeholder/stats-bg.jpg',
    eyebrow: 'Nos activités / Industrie',
    titre: 'Des solutions techniques',
    accent: 'au service de votre performance.',
    introduction: 'Études techniques, réalisation, maintenance, conseil, formation et accompagnement qualité : des prestations pensées pour les entreprises, les industries et les organismes.'
  }),
  {
    id: 'prestations',
    titre: 'Nos prestations',
    description: 'Les six services du pôle industriel et les publics visés.',
    icon: 'tool',
    visible: true,
    champs: [
      ...titres('Nos prestations', "De l'étude", "à l'amélioration continue."),
      { key: 'publics', label: 'Publics visés (un par ligne)', type: 'textarea', defaut: 'Entreprises\nIndustries\nOrganismes\nProfessionnels' },
      ...services.flatMap(([titre, texte], i) => [
        { key: `service_${i + 1}_titre`, label: 'Titre', type: 'text', groupe: `Service ${i + 1}`, defaut: titre },
        { key: `service_${i + 1}_texte`, label: 'Texte', type: 'textarea', groupe: `Service ${i + 1}`, defaut: texte }
      ])
    ]
  },
  {
    id: 'iso',
    titre: 'Qualité et normes ISO',
    description: 'Bloc sur fond photo : accompagnement à la certification ISO.',
    icon: 'award',
    visible: true,
    champs: [
      { key: 'image', label: 'Photo de fond', type: 'image', defaut: '/images/placeholder/hero-construction.jpg' },
      ...titres('Qualité et normes ISO', 'Vous accompagner', "jusqu'à la certification."),
      { key: 'texte', label: 'Texte', type: 'textarea', defaut: 'ACOGIM-CI vous aide à structurer votre système de management de la qualité, à préparer vos audits et à constituer votre dossier de certification.' },
      { key: 'encadre', label: 'Encadré (**mot** = en gras)', type: 'textarea', defaut: "Il s'agit d'un **accompagnement à la certification ISO** : la certification elle-même est délivrée par un organisme certificateur accrédité." }
    ]
  },
  {
    id: 'projets',
    titre: 'Nos projets industriels',
    description: 'Titre et lien à côté des projets du pôle (projets : data/projets.js).',
    icon: 'settings',
    visible: true,
    champs: [
      ...titres('Sur le terrain', 'Nos projets', 'industriels.'),
      { key: 'lien', label: 'Lien vers les réalisations', type: 'text', defaut: 'Voir toutes nos réalisations →' }
    ]
  },
  sectionDevis({ titre: 'Un projet', accent: 'industriel ?', formulaire: 'Décrivez votre besoin industriel' })
]
