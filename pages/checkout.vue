<script setup>
const store = useCourseStore()
const { newTheme } = useRuntimeConfig().public

const student = computed(() => store.content.student)
const price = computed(() => store.content.checkout.price)
const extras = computed(() => store.content.checkout.extras)
const beers = computed(() => store.content.checkout.drinks)
const mascot = computed(() => store.content.mascot)

const selected = ref([])
const beer = ref('')
const loading = ref(false)
const open = ref(false)

const chosenBeer = computed(() => beers.value.find((item) => item.id === beer.value))
const beerFeedback = computed(() => chosenBeer.value?.joke ?? `Escolha uma opção. ${mascot.value} está esperando.`)

const orderTotalText = computed(() => {
  const items = extras.value
    .filter((extra) => selected.value.includes(extra.id))
    .map((extra) => (extra.id === 'bebida' && chosenBeer.value ? chosenBeer.value.total : extra.total))
  return ['R$ 0,00', ...items].join(' + ')
})

const destination = computed(() =>
  store.isLoggedIn ? { to: '/dashboard', label: 'Ir para o painel' } : { to: '/login', label: 'Entrar para começar' }
)

async function submit() {
  loading.value = true
  await new Promise((resolve) => setTimeout(resolve, 900))
  store.unlockPremium()
  loading.value = false
  open.value = true
}

const optionClass = 'flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border p-4 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-orange-700'
const stateClass = (active) =>
  active ? 'border-orange-600 bg-orange-50 shadow-[0_0_20px] shadow-orange-500/30' : 'border-orange-900/10 bg-white'
</script>

<template>
  <form class="grid gap-6 lg:grid-cols-[3fr_2fr] lg:items-start" @submit.prevent="submit">
    <div class="space-y-6">
      <p v-if="newTheme" class="faixa-urgencia rounded-xl px-3 py-2 text-center text-sm font-extrabold uppercase">
        Falta 1 passo! Vaga reservada por <CronometroNovo compact />
      </p>
      <h1 class="text-3xl font-black">Finalizar matrícula</h1>

      <fieldset class="card space-y-4">
        <legend class="sr-only">Dados da aluna</legend>
        <h2 class="text-lg font-bold">Seus dados</h2>
        <UFormField label="Nome">
          <UInput :model-value="student.name" readonly size="xl" class="w-full" trailing-icon="i-lucide-lock" />
        </UFormField>
        <UFormField label="Cargo">
          <UInput :model-value="student.role" readonly size="xl" class="w-full" trailing-icon="i-lucide-lock" />
        </UFormField>
      </fieldset>

      <fieldset class="space-y-3">
        <legend class="text-lg font-bold">Forma de pagamento (de brincadeira)</legend>
        <label v-for="extra in extras" :key="extra.id" :class="[optionClass, stateClass(selected.includes(extra.id))]">
          <input v-model="selected" type="checkbox" :value="extra.id" :aria-label="`Pagar com ${extra.title}`" class="size-5 shrink-0 accent-orange-600">
          <UIcon :name="extra.icon" class="size-6 shrink-0 text-orange-700" />
          <span><strong class="block">{{ extra.title }}</strong><span class="text-slate-600">{{ extra.text }}</span></span>
        </label>
      </fieldset>

      <fieldset v-if="selected.includes('bebida')" class="space-y-3 border-l-4 border-orange-500 pl-4">
        <legend class="font-bold">{{ store.content.checkout.drinkQuestion }}</legend>
        <div class="grid gap-3 sm:grid-cols-3">
          <label v-for="item in beers" :key="item.id" :class="[optionClass, stateClass(beer === item.id)]">
            <input v-model="beer" type="radio" name="beer" :value="item.id" :aria-label="item.name" class="size-5 accent-orange-600">
            <strong>{{ item.name }}</strong>
          </label>
        </div>
        <p role="status" aria-live="polite" class="rounded-xl border border-orange-300 p-4">{{ beerFeedback }}</p>
      </fieldset>
    </div>

    <aside class="card space-y-4 lg:sticky lg:top-6" aria-label="Resumo do pedido">
      <h2 class="text-lg font-bold">Resumo</h2>
      <p class="font-semibold">{{ store.appName }}: {{ store.modules.length }} módulos</p>
      <dl class="space-y-2">
        <div class="flex justify-between gap-3">
          <dt>Valor</dt>
          <dd><s class="text-slate-600">{{ price }}</s></dd>
        </div>
        <div class="flex justify-between gap-3 text-orange-700">
          <dt>Desconto da mentora</dt>
          <dd>-100%</dd>
        </div>
        <div class="border-t border-orange-900/10 pt-3" aria-live="polite">
          <dt class="font-bold">Total</dt>
          <dd class="text-2xl font-black text-orange-700">{{ orderTotalText }}</dd>
        </div>
      </dl>
      <UButton type="submit" size="xl" block :loading="loading" :disabled="loading" icon="i-lucide-lock-open">
        {{ loading ? 'Liberando...' : 'Liberar meu acesso' }}
      </UButton>
      <p class="text-sm text-slate-600">Nada é cobrado. Nenhum cartão ou dado de pagamento é pedido.</p>
    </aside>

    <UModal v-model:open="open" title="Matrícula confirmada" description="Todos os módulos estão liberados neste aparelho.">
      <template #body>
        <p>Total: <strong class="text-orange-700">{{ orderTotalText }}</strong></p>
        <UButton :to="destination.to" size="xl" block class="mt-4" trailing-icon="i-lucide-arrow-right">{{ destination.label }}</UButton>
      </template>
    </UModal>
  </form>
</template>
