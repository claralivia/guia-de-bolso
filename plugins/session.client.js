export default defineNuxtPlugin(async (nuxtApp) => {
  if (useRuntimeConfig().public.privateMode) {
    // Antes de montar: a tela já nasce com o conteúdo da conta, ou vai para o login.
    const store = useCourseStore()
    const loaded = await useRemote().load().catch(() => false)
    if (loaded) store.login(store.content.student.nickname)
    else store.logout()
    return
  }
  // Depois da hidratação, para a página pré-renderizada não divergir.
  nuxtApp.hook('app:mounted', async () => {
    const remote = useRemote()
    if (remote.enabled) await remote.load().catch(() => {})
  })
})
