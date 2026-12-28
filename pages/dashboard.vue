<script setup>
definePageMeta({ middleware: 'auth' })

const store = useCourseStore()
const copy = useCopy()
const { newTheme } = useRuntimeConfig().public

const help = computed(() => [
  { title: 'Mentoria presencial', icon: 'i-lucide-users', text: 'Separe 30 minutos com sua mentora e leve uma situação real da semana.', button: 'Copiar pedido de mentoria', message: 'Oi! Podemos marcar uma mentoria presencial? Quero praticar: [tema]. Posso em [dia e hora].' },
  { title: 'Suporte', icon: 'i-lucide-life-buoy', text: 'Algo não abriu ou ficou confuso? Envie a mensagem pronta para sua mentora.', button: 'Copiar pedido de suporte', message: `Oi! Preciso de ajuda na plataforma ${store.appName}.\nAula: [nome]\nO que aconteceu: [descrição]` }
])
</script>

<template>
  <PainelNovo v-if="newTheme" :help="help" />
  <div v-else class="space-y-8">
    <section class="card">
      <h1 class="text-2xl font-bold">Oi, {{ store.userName }}!</h1>
      <p class="text-slate-600">{{ store.completedCount }} de {{ store.totalLessons }} aulas concluídas ({{ store.progress }}%)</p>
      <UProgress :model-value="store.progress" class="mt-3" aria-label="Progresso geral" />
      <UButton v-if="!store.premium" to="/checkout" variant="soft" size="lg" class="mt-4" icon="i-lucide-lock-open">Liberar todas as aulas</UButton>
    </section>

    <ul class="grid gap-4 sm:grid-cols-2">
      <li v-for="item in store.modules" :key="item.id" :class="item.priority && 'sm:col-span-2'">
        <NuxtLink
          :to="`/course/${item.id}`"
          class="relative flex min-h-52 flex-col justify-end overflow-hidden rounded-2xl border border-orange-900/10 bg-cover bg-center hover:border-orange-600"
          :style="{ backgroundImage: `url(${item.cover})` }"
        >
          <span class="bg-gradient-to-t from-white via-white/95 to-transparent p-5 pt-12">
            <span v-if="item.priority" class="block text-sm font-semibold text-orange-700">Prioridade</span>
            <span class="block text-lg font-bold">{{ item.title }}</span>
            <span class="block text-slate-700">{{ store.moduleDone(item.id) }}/{{ item.lessons.length }} aulas</span>
            <UProgress :model-value="store.moduleProgress(item.id)" class="mt-2" :aria-label="`Progresso de ${item.title}`" />
          </span>
        </NuxtLink>
      </li>
    </ul>

    <div class="grid gap-4 sm:grid-cols-2">
      <section v-for="item in help" :key="item.title" class="card">
        <h2 class="flex items-center gap-2 text-lg font-bold">
          <UIcon :name="item.icon" class="size-6 text-orange-700" /> {{ item.title }}
        </h2>
        <p class="my-3 text-slate-600">{{ item.text }}</p>
        <UButton size="lg" variant="outline" icon="i-lucide-copy" @click="copy(item.message)">{{ item.button }}</UButton>
      </section>
    </div>
  </div>
</template>
