// Protège les pages /admin : redirige vers la connexion si aucune session.
export default defineNuxtRouteMiddleware(async () => {
  const { loggedIn, fetch } = useUserSession()
  if (!loggedIn.value) await fetch()
  if (!loggedIn.value) return navigateTo(adminUrl('/login'))
})
