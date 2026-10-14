export default defineNuxtRouteMiddleware((to) => {
  const { loggedIn, user } = useUserSession()

  console.log("MIDDLEWARE:", to.path)
  console.log("LOGGED IN:", loggedIn.value)
  console.log("USER:", user.value)

  if (to.path.startsWith("/auth") && loggedIn.value) {
    return navigateTo("/dashboard")
  }
})