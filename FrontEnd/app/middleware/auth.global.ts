export default defineNuxtRouteMiddleware((to) => {
  const auth = useAuth()

  if (to.path.startsWith('/spectator')) {
      return // lubatud ilma kontrollita
    }

  if (!auth.isAuthenticated.value && to.path !== '/') {
    return navigateTo('/')
  }
})
