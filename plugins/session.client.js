export default defineNuxtPlugin((nuxtApp) => {
  // Depois da hidratação, para a página pré-renderizada não divergir.
  nuxtApp.hook('app:mounted', async () => {
    const remote = useRemote()
    if (remote.enabled) await remote.load().catch(() => {})
  })
})
