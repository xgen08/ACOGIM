import { count } from 'drizzle-orm'
import { z } from 'zod'

const Corps = z.object({
  nom: z.string().trim().min(2).max(80),
  email: z.string().trim().toLowerCase().email().max(120),
  password: z.string().min(10, 'Le mot de passe doit contenir au moins 10 caractères.').max(200)
})

// Crée le premier compte administrateur. Refusé dès qu'un compte existe.
export default defineEventHandler(async (event) => {
  const db = useDb()
  const [{ total }] = await db.select({ total: count() }).from(schema.users)
  if (total > 0) throw createError({ statusCode: 403, statusMessage: 'Un compte administrateur existe déjà.' })

  const corps = await readValidatedBody(event, Corps.parse)
  const [user] = await db.insert(schema.users).values({
    nom: corps.nom,
    email: corps.email,
    passwordHash: await hashPassword(corps.password),
    role: 'admin',
    createdAt: maintenant()
  }).returning()

  await setUserSession(event, { user: { id: user.id, email: user.email, nom: user.nom, role: user.role } })
  return { ok: true }
})
