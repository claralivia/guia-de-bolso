<script setup>
const store = useCourseStore()
const route = useRoute()
const name = ref(store.userName || store.content.student.nickname)
const remote = useRemote()
const { privateMode, newTheme } = useRuntimeConfig().public
const account = ref(privateMode)
const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

// Aceita apenas caminhos internos como destino.
const target = computed(() => {
  const redirect = String(route.query.redirect ?? '')
  if (/^\/(?![/\\])/.test(redirect)) return redirect
  return newTheme && !store.premium ? '/' : '/dashboard'
})

async function submitAccount() {
  error.value = ''
  loading.value = true
  try {
    await remote.signIn(email.value, password.value)
    await navigateTo(target.value)
  } catch (failure) {
    error.value = failure.message
  } finally {
    loading.value = false
  }
}

async function submit() {
  if (!name.value.trim()) return
  store.login(name.value)
  await navigateTo(target.value)
}
</script>

<template>
  <div class="mx-auto max-w-md space-y-4">
    <div v-if="newTheme" class="py-4 text-center">
      <span class="mx-auto grid size-16 place-items-center rounded-3xl bg-orange-700">
        <UIcon name="i-lucide-glasses" class="size-9 text-(--ui-text-inverted)" />
      </span>
      <p class="mt-3 text-2xl font-extrabold">{{ store.appName }}</p>
      <p class="mt-2"><span class="marca-texto font-extrabold uppercase">Área exclusiva de membros</span></p>
      <p class="mt-2 text-slate-600">Sua vaga está reservada. Entre antes que o cronômetro zere: <CronometroNovo compact /></p>
    </div>
    <form v-if="!account" class="card space-y-4" @submit.prevent="submit">
      <h1 class="text-2xl font-bold">Entrar</h1>
      <p class="text-slate-600">Para ver a demonstração, basta um nome. O progresso fica salvo somente neste aparelho.</p>
      <UFormField label="Como quer ser chamada?" required>
        <UInput v-model="name" size="xl" class="w-full" autocomplete="given-name" required maxlength="40" />
      </UFormField>
      <UButton type="submit" size="xl" block>Entrar no painel</UButton>
    </form>
    <form v-else class="card space-y-4" @submit.prevent="submitAccount">
      <h1 class="text-2xl font-bold">Minha conta</h1>
      <UFormField label="E-mail" required>
        <UInput v-model="email" type="email" size="xl" class="w-full" autocomplete="email" required />
      </UFormField>
      <UFormField label="Senha" required>
        <UInput v-model="password" type="password" size="xl" class="w-full" autocomplete="current-password" required />
      </UFormField>
      <p v-if="error" role="alert" class="text-red-700">{{ error }}</p>
      <UButton type="submit" size="xl" block :loading="loading">Entrar</UButton>
    </form>
    <UButton v-if="remote.enabled && !privateMode" variant="link" block @click="account = !account">
      {{ account ? 'Ver a demonstração' : 'Tenho uma conta' }}
    </UButton>
  </div>
</template>
