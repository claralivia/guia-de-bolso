<script setup>
const store = useCourseStore()
const remote = useRemote()
const mounted = ref(false)
const { privateMode, newTheme } = useRuntimeConfig().public
const colorMode = useColorMode()
const dark = computed(() => colorMode.value === 'dark')
const toggleTheme = () => { colorMode.preference = dark.value ? 'light' : 'dark' }
onMounted(() => { mounted.value = true })

async function leave() {
  await remote.signOut()
  if (!privateMode) await navigateTo('/')
}
</script>

<template>
  <div class="min-h-dvh">
    <a href="#conteudo" class="sr-only focus:not-sr-only focus:block focus:p-3">Pular para o conteúdo</a>
    <header class="border-b border-orange-900/10">
      <nav aria-label="Principal" class="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <NuxtLink to="/" class="flex min-h-11 items-center gap-2 font-bold">
          <span v-if="newTheme" class="grid size-9 place-items-center rounded-xl bg-orange-700">
            <UIcon name="i-lucide-glasses" class="size-5 text-(--ui-text-inverted)" />
          </span>
          <UIcon v-else name="i-lucide-glasses" class="size-6 text-orange-700" />
          {{ store.appName }}
        </NuxtLink>
        <div class="flex items-center gap-1">
          <UButton
            v-if="newTheme && mounted" variant="ghost" color="neutral" size="xl"
            :icon="dark ? 'i-lucide-sun' : 'i-lucide-moon'" :aria-label="dark ? 'Usar tema claro' : 'Usar tema escuro'" @click="toggleTheme"
          />
          <div v-if="mounted && store.isLoggedIn" class="flex gap-1">
            <UButton to="/dashboard" variant="ghost" size="xl" icon="i-lucide-layout-dashboard" aria-label="Meu painel" :class="newTheme && 'max-sm:!hidden'" />
            <UButton to="/personalizar" variant="ghost" size="xl" icon="i-lucide-settings" aria-label="Personalizar" :class="newTheme && 'max-sm:!hidden'" />
            <UButton variant="ghost" color="neutral" size="xl" icon="i-lucide-log-out" aria-label="Sair" @click="leave" />
          </div>
          <UButton v-else-if="!privateMode" to="/login" variant="soft" size="lg">Entrar</UButton>
        </div>
      </nav>
    </header>
    <main id="conteudo" class="mx-auto max-w-5xl px-4 py-8">
      <slot />
    </main>
    <nav v-if="newTheme && mounted && store.isLoggedIn" class="barra-inferior" aria-label="Atalhos">
      <NuxtLink to="/dashboard"><UIcon name="i-lucide-layout-dashboard" class="size-5" />Painel</NuxtLink>
      <NuxtLink to="/"><UIcon name="i-lucide-house" class="size-5" />Início</NuxtLink>
      <NuxtLink to="/personalizar"><UIcon name="i-lucide-settings" class="size-5" />Personalizar</NuxtLink>
    </nav>
  </div>
</template>
