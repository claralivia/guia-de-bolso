// No modo privado, sem o conteúdo da conta só existe a tela de login.
export default defineNuxtRouteMiddleware((to) => {
  if (!useRuntimeConfig().public.privateMode || useCourseStore().source || to.path === '/login') return
  return navigateTo({ path: '/login', query: { redirect: to.fullPath } })
})
