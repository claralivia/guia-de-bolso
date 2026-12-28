<script setup>
// Painel do tema novo: mostra o progresso e leva direto para a próxima aula.
defineProps({ help: { type: Array, required: true } })

const store = useCourseStore()
const copy = useCopy()
const hasOwnCover = (item) => Boolean(item.cover) && !item.cover.startsWith('/covers/')

const phrase = computed(() => {
  if (store.progress === 100) return 'Formatura! Pode emoldurar o certificado imaginário.'
  return store.progress ? 'Não para agora: o resultado está logo ali!' : 'Sua transformação começa hoje!'
})

const next = computed(() => {
  const ordered = [...store.modules].sort((a, b) => Number(Boolean(b.priority)) - Number(Boolean(a.priority)))
  for (const module of ordered) {
    const lesson = module.lessons.find((item) => store.canOpen(item) && !store.isDone(module.id, item.id))
    if (lesson) return { module, lesson }
  }
  return null
})
</script>

<template>
  <div class="space-y-7">
    <section class="card space-y-4">
      <div class="flex items-center gap-4">
        <div class="min-w-0 flex-1">
          <h1 class="text-3xl font-extrabold">Oi, {{ store.userName }}!</h1>
          <p class="text-slate-600">{{ store.completedCount }} de {{ store.totalLessons }} aulas concluídas</p>
          <p class="mt-1 text-sm font-bold text-orange-700">{{ phrase }}</p>
        </div>
        <div
          class="grid size-20 shrink-0 place-items-center rounded-full"
          role="progressbar" aria-label="Progresso geral" :aria-valuenow="store.progress" aria-valuemin="0" aria-valuemax="100"
          :style="{ background: `conic-gradient(var(--color-orange-600) ${store.progress}%, var(--suave) 0)` }"
        >
          <span class="grid size-16 place-items-center rounded-full bg-white text-lg font-extrabold">{{ store.progress }}%</span>
        </div>
      </div>

      <NuxtLink v-if="next" :to="`/course/${next.module.id}?aula=${next.lesson.id}`" class="flex items-center gap-3 rounded-2xl bg-orange-50 p-4">
        <span class="min-w-0 flex-1">
          <span class="block text-sm font-semibold text-orange-700">{{ store.completedCount ? 'Continuar' : 'Comece por aqui' }}</span>
          <span class="block truncate font-bold">{{ next.lesson.title }}</span>
          <span class="block truncate text-sm text-slate-600">{{ next.module.title }} · {{ next.lesson.minutes }} min</span>
        </span>
        <UIcon name="i-lucide-arrow-right" class="size-6 shrink-0 text-orange-700" />
      </NuxtLink>

      <NuxtLink v-if="!store.premium" to="/checkout" class="botao-vendas">Liberar todas as aulas com 100% off</NuxtLink>
    </section>

    <section aria-labelledby="painel-modulos">
      <h2 id="painel-modulos" class="mb-3 text-xl font-bold">Módulos</h2>
      <ul class="grid gap-3 sm:grid-cols-2">
        <li v-for="item in store.modules" :key="item.id">
          <NuxtLink :to="`/course/${item.id}`" class="card flex h-full items-center gap-4 !p-3 hover:!border-orange-600">
            <!-- As capas padrão são laranja; no lugar delas vai só o ícone. Capa própria aparece como imagem. -->
            <span class="grid size-16 shrink-0 place-items-center rounded-2xl bg-orange-50 bg-cover bg-center" :style="hasOwnCover(item) ? { backgroundImage: `url(${item.cover})` } : null">
              <UIcon v-if="!hasOwnCover(item)" :name="item.icon" class="size-8 text-orange-700" />
            </span>
            <span class="min-w-0 flex-1">
              <span v-if="item.priority" class="block text-xs font-bold text-orange-700">Prioridade</span>
              <span class="block font-bold leading-snug">{{ item.title }}</span>
              <span class="block text-sm text-slate-600">{{ store.moduleDone(item.id) }}/{{ item.lessons.length }} aulas</span>
              <UProgress :model-value="store.moduleProgress(item.id)" size="sm" class="mt-2" :aria-label="`Progresso de ${item.title}`" />
            </span>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <div class="grid gap-3 sm:grid-cols-2">
      <section v-for="item in help" :key="item.title" class="card">
        <h2 class="flex items-center gap-2 text-lg font-bold">
          <UIcon :name="item.icon" class="size-6 text-orange-700" /> {{ item.title }}
        </h2>
        <p class="my-3 text-slate-600">{{ item.text }}</p>
        <UButton size="lg" variant="soft" icon="i-lucide-copy" @click="copy(item.message)">{{ item.button }}</UButton>
      </section>
    </div>
  </div>
</template>
