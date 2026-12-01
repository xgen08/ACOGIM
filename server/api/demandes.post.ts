import { z } from 'zod'

// Réception publique des formulaires du site (devis / contact).
const Corps = z.object({
  nom: z.string().trim().min(2).max(120),
  telephone: z.string().trim().min(6).max(40),
  email: z.string().trim().email().max(160).optional().or(z.literal('')),
  activite: z.string().trim().max(160).optional().or(z.literal('')),
  message: z.string().trim().min(5).max(5000),
  sujet: z.string().trim().max(160).optional(),
  page: z.string().trim().max(200).optional(),
  site_web: z.string().optional() // champ piège invisible : rempli uniquement par les robots
})

// Limite simple : 5 envois par adresse IP toutes les 10 minutes.
const envois = new Map<string, number[]>()
const FENETRE = 10 * 60 * 1000

export default defineEventHandler(async (event) => {
  const ip = getRequestIP(event, { xForwardedFor: true }) || 'inconnue'
  const recents = (envois.get(ip) || []).filter((t) => Date.now() - t < FENETRE)
  if (recents.length >= 5) {
    throw createError({ statusCode: 429, statusMessage: 'Trop de demandes envoyées. Réessayez dans quelques minutes.' })
  }

  const corps = await readValidatedBody(event, Corps.parse)

  // Robot détecté : on répond « OK » sans rien enregistrer.
  if (corps.site_web) return { ok: true }

  recents.push(Date.now())
  envois.set(ip, recents)

  const date = maintenant()
  await useDb().insert(schema.demandes).values({
    nom: corps.nom,
    telephone: corps.telephone,
    email: corps.email || null,
    activite: corps.activite || null,
    message: corps.message,
    sujet: corps.sujet || null,
    page: corps.page || null,
    statut: 'nouveau',
    createdAt: date,
    updatedAt: date
  })

  return { ok: true }
})
