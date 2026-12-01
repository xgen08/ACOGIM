import { count } from 'drizzle-orm'
import { z } from 'zod'

const Corps = z.object({
  nom: z.string().trim().min(2).max(80),
  email: z.string().trim().toLowerCase().email().max(120),
  password: z.string().min(10, 'Le mot de passe doit contenir au moins 10 caractères.').max(200),
  code: z.string().max(200).optional()
})

// Crée le premier compte administrateur. Refusé dès qu'un compte existe.
// En production, il faut aussi le code d'installation (NUXT_ADMIN_SETUP_TOKEN) :
// sinon, n'importe qui arrivé avant vous sur la page pourrait créer le compte.
export default defineEventHandler(async (event) => {
  const cleIp = `setup:ip:${ipClient(event)}`
  verifierLimite([[cleIp, 5]])

  const db = useDb()
  const [{ total }] = await db.select({ total: count() }).from(schema.users)
  if (total > 0) throw createError({ statusCode: 403, statusMessage: 'Un compte administrateur existe déjà.' })

  const attendu = useRuntimeConfig(event).adminSetupToken
  if (!attendu && !import.meta.dev) {
    throw createError({ statusCode: 503, statusMessage: 'Création désactivée : définissez NUXT_ADMIN_SETUP_TOKEN sur le serveur.' })
  }

  const corps = await readValidatedBody(event, Corps.parse)
  if (attendu && !egalSecret(corps.code ?? '', attendu)) {
    noterEchec([cleIp])
    throw createError({ statusCode: 403, statusMessage: 'Code d\'installation incorrect.' })
  }

  const [user] = await db.insert(schema.users).values({
    nom: corps.nom,
    email: corps.email,
    passwordHash: await hashPassword(corps.password),
    role: 'admin',
    createdAt: maintenant()
  }).returning()

  effacerEchecs([cleIp])
  await setUserSession(event, { user: { id: user.id, email: user.email, nom: user.nom, role: user.role } })
  return { ok: true }
})
