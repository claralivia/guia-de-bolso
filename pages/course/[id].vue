<script setup>
definePageMeta({ middleware: 'auth' })

const route = useRoute()
const store = useCourseStore()
const audioLabPresets = computed(() => store.content.audioLabPresets)

const course = computed(() => store.getModule(route.params.id))
if (!course.value) throw createError({ statusCode: 404, message: 'Módulo não encontrado', fatal: true })

const lesson = computed(() =>
  course.value?.lessons.find((item) => item.id === route.query.aula) ?? course.value?.lessons[0]
)
const done = computed(() => Boolean(lesson.value) && store.isDone(course.value.id, lesson.value.id))
const checks = computed({
  get: () => store.checks[`${course.value?.id}/${lesson.value?.id}`] ?? [],
  set: (values) => store.setChecks(course.value.id, lesson.value.id, values)
})

const checkItems = computed(() => (lesson.value?.checklist ?? []).map((text) => ({ label: text, value: text.replaceAll('"', "'") })))

const lessonIcon = (item) => {
  if (store.isDone(course.value.id, item.id)) return 'i-lucide-circle-check'
  return store.canOpen(item) ? 'i-lucide-book-open' : 'i-lucide-lock'
}

useHead({ title: () => `${lesson.value?.title ?? course.value?.title} | ${store.appName}` })
</script>

<template>
  <div v-if="course" class="space-y-6">
    <UButton to="/dashboard" variant="link" size="lg" icon="i-lucide-arrow-left" class="px-0">Painel</UButton>
    <p class="font-semibold text-orange-700">{{ course.title }}</p>

    <nav aria-label="Aulas do módulo" class="aulas-nav flex flex-wrap gap-2">
      <UButton
        v-for="item in course.lessons"
        :key="item.id"
        :to="{ query: { aula: item.id } }"
        :icon="lessonIcon(item)"
        :variant="item.id === lesson.id ? 'solid' : 'outline'"
        :aria-current="item.id === lesson.id ? 'page' : undefined"
        size="lg"
        class="text-left"
      >
        {{ item.title }}
      </UButton>
    </nav>

    <p v-if="!lesson" class="card">Este módulo ainda não tem aulas.</p>

    <section v-else-if="!store.canOpen(lesson)" class="card text-center">
      <UIcon name="i-lucide-lock" class="size-8 text-orange-700" />
      <h1 class="mt-2 text-xl font-bold">{{ lesson.title }}</h1>
      <p class="my-3 text-slate-600">Esta aula faz parte do acesso completo.</p>
      <UButton to="/checkout" size="xl">Liberar</UButton>
    </section>

    <article v-else :key="lesson.id" class="mx-auto max-w-3xl space-y-5 text-[17px] text-slate-900">
      <header>
        <h1 class="text-3xl font-black">{{ lesson.title }}</h1>
        <p class="mt-1 text-slate-600">Guia rápido · {{ lesson.minutes }} min</p>
        <p class="mt-3 text-lg">{{ lesson.resumo }}</p>
      </header>

      <video v-if="lesson.video" controls playsinline preload="metadata" :poster="lesson.video.poster" :src="lesson.video.src" :aria-label="`Vídeo da aula: ${lesson.title}`" class="mx-auto max-h-[70vh] w-auto rounded-2xl border border-orange-900/10" />

      <section class="card">
        <h2 class="text-lg font-bold">Passo a passo</h2>
        <ol class="mt-3 list-decimal space-y-2 pl-6 marker:font-bold marker:text-orange-700">
          <li v-for="step in lesson.passoAPasso" :key="step">{{ step }}</li>
        </ol>
      </section>

      <section class="card">
        <h2 class="text-lg font-bold">Materiais</h2>
        <ul class="mt-3 list-disc space-y-1 pl-6 marker:text-orange-700">
          <li v-for="material in lesson.materials" :key="material">{{ material }}</li>
        </ul>
      </section>

      <CopyBlock v-for="template in lesson.templates" :key="template.title" :title="template.title" :text="template.text" />

      <section v-if="course.audioLab" class="space-y-3" aria-labelledby="audio-titulo">
        <h2 id="audio-titulo" class="flex items-center gap-2 text-xl font-bold">
          <UIcon name="i-lucide-audio-lines" class="size-6 text-orange-700" /> Áudio &amp; Trilha com IA
        </h2>
        <ul class="list-disc space-y-1 pl-6 marker:text-orange-700">
          <li v-for="rule in audioLabPresets.rules" :key="rule">{{ rule }}</li>
        </ul>
        <CopyBlock v-for="preset in audioLabPresets.presets" :key="preset.id" :title="preset.title" :text="preset.text" />
      </section>

      <section class="card">
        <h2 class="text-lg font-bold">Checklist</h2>
        <UCheckboxGroup v-model="checks" :items="checkItems" size="xl" class="mt-3" aria-label="Checklist da aula" :ui="{ fieldset: 'gap-y-4' }" />
      </section>

      <MentoriaCard :pratica="lesson.mentoriaPratica" />

      <FiscalTextos v-if="course.id === 'portugues'" />

      <UButton
        size="xl"
        block
        :color="done ? 'success' : 'primary'"
        :variant="done ? 'soft' : 'solid'"
        :icon="done ? 'i-lucide-circle-check' : 'i-lucide-check'"
        :aria-pressed="done"
        @click="store.toggleLesson(course.id, lesson.id)"
      >
        {{ done ? 'Aula concluída (desfazer)' : 'Concluir aula' }}
      </UButton>
    </article>
  </div>
</template>
