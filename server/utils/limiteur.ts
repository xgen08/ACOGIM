import { createHash, timingSafeEqual } from 'node:crypto'
import type { H3Event } from 'h3'

// Limite les tentatives ratées (connexion, code d'installation) pour bloquer le brute force.
// Stockage en mémoire : remis à zéro au redémarrage du serveur, suffisant pour une seule instance.
const FENETRE_MS = 15 * 60 * 1000
const echecs = new Map<string, { n: number, debut: number }>()

function lire(cle: string) {
  const e = echecs.get(cle)
  if (e && Date.now() - e.debut > FENETRE_MS) {
    echecs.delete(cle)
    return undefined
  }
  return e
}

// Lève une erreur 429 si une clé a déjà atteint son maximum d'échecs dans les 15 dernières minutes.
export function verifierLimite(cles: Array<[string, number]>) {
  for (const [cle, max] of cles) {
    if ((lire(cle)?.n ?? 0) >= max) {
      throw createError({ statusCode: 429, statusMessage: 'Trop de tentatives. Réessayez dans 15 minutes.' })
    }
  }
}

export function noterEchec(cles: string[]) {
  // Évite que la table grossisse sans fin (adresses IP variées).
  if (echecs.size > 10_000) {
    for (const cle of [...echecs.keys()]) lire(cle)
  }
  for (const cle of cles) {
    const e = lire(cle)
    if (e) e.n++
    else echecs.set(cle, { n: 1, debut: Date.now() })
  }
}

export function effacerEchecs(cles: string[]) {
  for (const cle of cles) echecs.delete(cle)
}

export function ipClient(event: H3Event) {
  // Hostinger place l'application derrière un proxy : l'IP réelle est dans X-Forwarded-For.
  return getRequestIP(event, { xForwardedFor: true }) || 'inconnue'
}

// Comparaison en temps constant (ne révèle pas combien de caractères sont justes).
export function egalSecret(a: string, b: string) {
  const ha = createHash('sha256').update(a).digest()
  const hb = createHash('sha256').update(b).digest()
  return timingSafeEqual(ha, hb)
}
