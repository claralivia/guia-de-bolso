<script setup>
const store = useCourseStore()
const remote = useRemote()
const mounted = ref(false)
const { privateMode } = useRuntimeConfig().public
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
          <UIcon name="i-lucide-glasses" class="size-6 text-orange-700" />
          {{ store.appName }}
        </NuxtLink>
        <div v-if="mounted && store.isLoggedIn" class="flex gap-1">
          <UButton to="/dashboard" variant="ghost" size="xl" icon="i-lucide-layout-dashboard" aria-label="Meu painel" />
          <UButton to="/personalizar" variant="ghost" size="xl" icon="i-lucide-settings" aria-label="Personalizar" />
          <UButton variant="ghost" color="neutral" size="xl" icon="i-lucide-log-out" aria-label="Sair" @click="leave" />
        </div>
        <UButton v-else-if="!privateMode" to="/login" variant="soft" size="lg">Entrar</UButton>
      </nav>
    </header>
    <main id="conteudo" class="mx-auto max-w-5xl px-4 py-8">
      <slot />
    </main>
  </div>
</template>
