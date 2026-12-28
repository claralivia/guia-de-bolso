// Modo privado: só o login aparece sem sessão. Nome e modo vêm do ambiente de cada deploy.
const privateMode = process.env.NUXT_PUBLIC_PRIVATE_MODE === 'true'
const appName = process.env.NUXT_PUBLIC_APP_NAME || ''

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  runtimeConfig: { public: { supabaseUrl: '', supabaseKey: '', privateMode, appName } },
  // No modo privado nada é renderizado no servidor, para o HTML não trazer a demonstração.
  ssr: !privateMode,
  modules: ['@nuxt/ui', '@pinia/nuxt', 'pinia-plugin-persistedstate/nuxt'],
  css: ['~/assets/css/main.css'],
  devtools: { enabled: false },
  ui: { fonts: false },
  colorMode: { preference: 'light', fallback: 'light', storageKey: 'chata-tema-claro' },
  icon: { clientBundle: { scan: true } },
  piniaPluginPersistedstate: { storage: 'localStorage' },
  // O progresso vive no localStorage: as telas logadas renderizam só no navegador.
  routeRules: {
    '/': { prerender: !privateMode },
    '/login': { ssr: false },
    '/checkout': { ssr: false },
    '/dashboard': { ssr: false },
    '/personalizar': { ssr: false },
    '/course/**': { ssr: false }
  },
  app: {
    head: {
      title: appName || 'Guia de Bolso',
      htmlAttrs: { lang: 'pt-BR', class: 'light' },
      meta: [
        { name: 'description', content: 'Guias rápidos de rotina administrativa e financeira.' },
        { name: 'robots', content: 'noindex, nofollow' },
        { name: 'theme-color', content: '#fffaf5' }
      ]
    }
  }
})
