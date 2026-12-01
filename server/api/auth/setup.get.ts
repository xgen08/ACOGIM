import { count } from 'drizzle-orm'

// Indique si aucun compte n'existe encore (première connexion à /admin).
export default defineEventHandler(async () => {
  const [{ total }] = await useDb().select({ total: count() }).from(schema.users)
  return { needsSetup: total === 0 }
})
