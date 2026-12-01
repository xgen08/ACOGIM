import { eq } from 'drizzle-orm'
import { z } from 'zod'

const Corps = z.object({
  email: z.string().trim().toLowerCase().email().max(120),
  password: z.string().min(1).max(200)
})

export default defineEventHandler(async (event) => {
  const corps = await readValidatedBody(event, Corps.parse)

  // 10 échecs max par IP et 5 par compte toutes les 15 minutes.
  const cleIp = `login:ip:${ipClient(event)}`
  const cleEmail = `login:email:${corps.email}`
  verifierLimite([[cleIp, 10], [cleEmail, 5]])

  const [user] = await useDb().select().from(schema.users).where(eq(schema.users.email, corps.email)).limit(1)

  // Même message dans tous les cas, pour ne pas révéler quels e-mails existent.
  if (!user || !(await verifyPassword(user.passwordHash, corps.password))) {
    noterEchec([cleIp, cleEmail])
    throw createError({ statusCode: 401, statusMessage: 'E-mail ou mot de passe incorrect.' })
  }

  effacerEchecs([cleIp, cleEmail])
  await setUserSession(event, { user: { id: user.id, email: user.email, nom: user.nom, role: user.role } })
  return { ok: true }
})
