// Statuts des demandes : libellés et couleurs du tableau de bord /admin.
export const STATUTS_DEMANDE = [
  { valeur: 'nouveau', libelle: 'Nouveau', pastille: 'bg-ember text-white', point: 'bg-ember' },
  { valeur: 'en_cours', libelle: 'En cours', pastille: 'bg-palm/25 text-forest', point: 'bg-palm' },
  { valeur: 'traite', libelle: 'Traité', pastille: 'bg-black/[0.06] text-charcoal', point: 'bg-charcoal' },
  { valeur: 'sans_suite', libelle: 'Sans suite', pastille: 'bg-black/[0.04] text-muted', point: 'bg-black/30' }
]

export const statutDemande = (valeur) => STATUTS_DEMANDE.find((s) => s.valeur === valeur) ?? STATUTS_DEMANDE[0]

export const dateFr = (iso, avecHeure = true) =>
  new Date(iso).toLocaleString('fr-FR', {
    day: 'numeric', month: 'short', year: 'numeric',
    ...(avecHeure ? { hour: '2-digit', minute: '2-digit' } : {})
  })
