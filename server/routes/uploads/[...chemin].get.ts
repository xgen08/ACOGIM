import { readFile } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'

// Sert les images envoyées depuis l'admin : /uploads/accueil/x.jpg → .data/uploads/accueil/x.jpg
const TYPES: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif'
}

export default defineEventHandler(async (event) => {
  const racine = dossierUploads()
  const fichier = resolve(racine, getRouterParam(event, 'chemin') || '')
  const type = TYPES[extname(fichier).toLowerCase()]

  // Refuse tout chemin qui sortirait du dossier (../) ou qui n'est pas une image.
  if (!fichier.startsWith(racine + sep) || !type) {
    throw createError({ statusCode: 404, statusMessage: 'Fichier introuvable' })
  }

  try {
    const contenu = await readFile(fichier)
    setHeader(event, 'Content-Type', type)
    // Chaque envoi crée un nouveau nom de fichier : on peut le garder longtemps en cache.
    setHeader(event, 'Cache-Control', 'public, max-age=31536000, immutable')
    return contenu
  } catch {
    throw createError({ statusCode: 404, statusMessage: 'Fichier introuvable' })
  }
})
