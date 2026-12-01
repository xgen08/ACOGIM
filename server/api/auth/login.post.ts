import { eq } from 'drizzle-orm'
import { z } from 'zod'

const Corps = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1)
})

export default defineEventHandler(async (event) => {
  const corps = await readValidatedBody(event, Corps.parse)
  const [user] = await useDb().select().from(schema.users).where(eq(schema.users.email, corps.email)).limit(1)

  // Même message dans tous les cas, pour ne pas révéler quels e-mails existent.
  if (!user || !(await verifyPassword(user.passwordHash, corps.password))) {
    throw createError({ statusCode: 401, statusMessage: 'E-mail ou mot de passe incorrect.' })
  }

  await setUserSession(event, { user: { id: user.id, email: user.email, nom: user.nom, role: user.role } })
  return { ok: true }
})
