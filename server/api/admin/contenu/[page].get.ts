export default defineEventHandler(async (event) => {
  await requireAdmin(event)

  const pageId = getRouterParam(event, 'page')

  try {
    const { projets } = await import('~/data/projets')
    const { chiffres } = await import('~/data/chiffres')
    const { annonces } = await import('~/data/annonces')
    const { histoire, equipe } = await import('~/data/entreprise')
    const { phototheque } = await import('~/data/phototheque')

    const contenus: Record<string, any> = {
      'accueil': {
        nom: 'Accueil',
        sections: {
          projets: { type: 'data', label: 'Projets', data: projets },
          chiffres: { type: 'data', label: 'Chiffres clés', data: chiffres },
          annonces: { type: 'data', label: 'Annonces immobilières', data: annonces }
        }
      },
      'qui-sommes-nous': {
        nom: 'Qui sommes-nous',
        sections: {
          histoire: { type: 'data', label: 'Historique', data: histoire?.etapes },
          equipe: { type: 'data', label: 'Équipe', data: equipe?.membres }
        }
      },
      'realisations': {
        nom: 'Réalisations',
        sections: {
          projets: { type: 'data', label: 'Projets', data: projets }
        }
      },
      'phototheque': {
        nom: 'Photothèque',
        sections: {
          photos: { type: 'data', label: 'Photos', data: phototheque }
        }
      },
      'immobilier': {
        nom: 'Activité - Immobilier',
        sections: {
          proprietes: { type: 'data', label: 'Propriétés', data: phototheque?.filter((p: any) => p.categorie === 'Immobilier') }
        }
      },
      'industrie': {
        nom: 'Activité - Industrie',
        sections: {
          projets: { type: 'data', label: 'Projets', data: projets?.filter((p: any) => p.categorie === 'Industrie') }
        }
      },
      'construction': {
        nom: 'Activité - Construction',
        sections: {
          projets: { type: 'data', label: 'Projets', data: projets?.filter((p: any) => p.categorie === 'Construction') }
        }
      }
    }

    const contenu = contenus[pageId]
    if (!contenu) throw createError({ statusCode: 404, statusMessage: 'Page non trouvée' })

    return contenu
  } catch (err) {
    console.error('Erreur:', err)
    throw createError({ statusCode: 500, statusMessage: 'Erreur lors du chargement' })
  }
})
