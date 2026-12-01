import type { H3Event } from 'h3'

// Bloque l'accès aux routes /api/admin/* sans session valide.
export async function requireAdmin(event: H3Event, roles: string[] = ['admin', 'commercial']) {
  const { user } = await requireUserSession(event)
  if (!roles.includes((user as { role: string }).role)) {
    throw createError({ statusCode: 403, statusMessage: 'Accès refusé' })
  }
  return user as { id: number, email: string, nom: string, role: string }
}

export const maintenant = () => new Date().toISOString()
