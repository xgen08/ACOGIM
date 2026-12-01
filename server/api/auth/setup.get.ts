import { count } from 'drizzle-orm'

// Indique si aucun compte n'existe encore (première connexion à l'admin)
// et si le code d'installation sera demandé.
export default defineEventHandler(async (event) => {
  const [{ total }] = await useDb().select({ total: count() }).from(schema.users)
  const codeRequis = Boolean(useRuntimeConfig(event).adminSetupToken) || !import.meta.dev
  return { needsSetup: total === 0, codeRequis }
})
