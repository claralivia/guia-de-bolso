// Modo privado: só o login aparece sem sessão. Nome e modo vêm do ambiente de cada deploy.
const privateMode = process.env.NUXT_PUBLIC_PRIVATE_MODE === 'true'
const appName = process.env.NUXT_PUBLIC_APP_NAME || ''
// Visual alternativo, ligado só nos deploys que definirem a variável.
const newTheme = process.env.NUXT_PUBLIC_THEME === 'novo'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  runtimeConfig: { public: { supabaseUrl: '', supabaseKey: '', privateMode, appName, newTheme } },
  // No modo privado nada é renderizado no servidor, para o HTML não trazer a demonstração.
  ssr: !privateMode,
  modules: ['@nuxt/ui', '@pinia/nuxt', 'pinia-plugin-persistedstate/nuxt'],
  css: ['~/assets/css/main.css', ...(newTheme ? ['~/assets/css/tema-novo.css'] : [])],
  devtools: { enabled: false },
  ui: { fonts: false },
  colorMode: newTheme
    ? { preference: 'dark', fallback: 'dark', storageKey: 'chata-tema-vendas' }
    : { preference: 'light', fallback: 'light', storageKey: 'chata-tema-claro' },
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
      htmlAttrs: { lang: 'pt-BR', class: newTheme ? 'tema-novo' : 'light' },
      meta: [
        { name: 'description', content: 'Guias rápidos de rotina administrativa e financeira.' },
        { name: 'robots', content: 'noindex, nofollow' },
        { name: 'theme-color', content: newTheme ? '#0a0a0f' : '#fffaf5' }
      ],
      link: newTheme
        ? [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Figtree:wght@400;500;600;700;800&display=swap' }]
        : []
    }
  }
})
