export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.server || useCourseStore().isLoggedIn) return
  return navigateTo({ path: '/login', query: { redirect: to.fullPath } })
})
