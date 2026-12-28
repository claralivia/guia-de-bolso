<script setup>
definePageMeta({ middleware: 'auth' })

const store = useCourseStore()
const remote = useRemote()
const toast = useToast()

const draft = ref(null)
const version = ref(0)
const saving = ref(false)

// Recarrega o formulário quando o conteúdo de origem muda (por exemplo, ao chegar do banco).
watch(
  () => store.editable,
  (content) => {
    draft.value = JSON.parse(JSON.stringify(content))
    draft.value.appName ||= store.appName
    version.value += 1
  },
  { immediate: true }
)

const newId = (prefix) => `${prefix}-${Date.now().toString(36)}`

const newLesson = () => ({
  id: newId('aula'), title: 'Nova aula', minutes: 5, free: true, resumo: '',
  passoAPasso: [], templates: [], checklist: [], materials: [], mentoriaPratica: ''
})
const addModule = () => draft.value.modules.push({
  id: newId('modulo'), title: 'Novo módulo', short: '', icon: 'i-lucide-book-open',
  cover: '/covers/tempo.svg', lessons: [newLesson()]
})

function remove(list, index, name) {
  if (window.confirm(`Apagar "${name}"?`)) list.splice(index, 1)
}

async function save() {
  saving.value = true
  try {
    const stored = await remote.save(JSON.parse(JSON.stringify(draft.value)))
    toast.add({ title: stored ? 'Salvo!' : 'Aplicado. Na demonstração, vale até recarregar a página.', color: 'success', icon: 'i-lucide-check' })
  } catch (failure) {
    toast.add({ title: failure.message, color: 'error' })
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <form :key="version" class="mx-auto max-w-3xl space-y-5" @submit.prevent="save">
    <h1 class="text-3xl font-black">Personalizar</h1>
    <p class="text-slate-600">
      {{ store.source ? 'As mudanças são gravadas na sua conta.' : 'Modo demonstração: teste à vontade, nada é gravado.' }}
    </p>

    <section class="card space-y-4">
      <h2 class="text-lg font-bold">Plataforma</h2>
      <UFormField label="Nome da plataforma" required>
        <UInput v-model="draft.appName" size="xl" class="w-full" required maxlength="40" />
      </UFormField>
      <UFormField label="Nome completo de quem estuda">
        <UInput v-model="draft.student.name" size="xl" class="w-full" />
      </UFormField>
      <UFormField label="Apelido">
        <UInput v-model="draft.student.nickname" size="xl" class="w-full" />
      </UFormField>
      <UFormField label="Cargo">
        <UInput v-model="draft.student.role" size="xl" class="w-full" />
      </UFormField>
      <UFormField label="Chamada da página inicial">
        <UInput v-model="draft.landing.eyebrow" size="xl" class="w-full" />
      </UFormField>
      <UFormField label="Recado">
        <UTextarea v-model="draft.landing.recado" autoresize size="xl" class="w-full" />
      </UFormField>
      <UFormField label="Frase do convite final">
        <UInput v-model="draft.landing.ctaTitle" size="xl" class="w-full" />
      </UFormField>
      <UFormField label="Mascote que revisa textos">
        <UInput v-model="draft.mascot" size="xl" class="w-full" />
      </UFormField>
      <UFormField v-for="(inspector, index) in draft.inspectors" :key="index" :label="`Fiscal ${index + 1}: ${inspector.role}`">
        <UInput v-model="inspector.name" size="xl" class="w-full" />
      </UFormField>
    </section>

    <h2 class="text-xl font-bold">Módulos e aulas</h2>

    <details v-for="(module, m) in draft.modules" :key="module.id" class="card">
      <summary class="min-h-11 cursor-pointer text-lg font-bold">{{ module.title }}</summary>
      <div class="mt-3 space-y-4">
        <UFormField label="Título do módulo" required>
          <UInput v-model="module.title" size="xl" class="w-full" required />
        </UFormField>
        <UFormField label="Descrição curta">
          <UInput v-model="module.short" size="xl" class="w-full" />
        </UFormField>

        <details v-for="(lesson, l) in module.lessons" :key="lesson.id" class="rounded-xl border border-orange-900/10 p-3">
          <summary class="min-h-11 cursor-pointer font-semibold">{{ lesson.title }}</summary>
          <div class="mt-3 space-y-4">
            <UFormField label="Título da aula" required>
              <UInput v-model="lesson.title" size="xl" class="w-full" required />
            </UFormField>
            <UFormField label="Minutos">
              <UInput v-model.number="lesson.minutes" type="number" min="1" size="xl" class="w-full" />
            </UFormField>
            <UCheckbox v-model="lesson.free" label="Aula aberta (sem acesso completo)" size="xl" />
            <UFormField label="Resumo">
              <UTextarea v-model="lesson.resumo" autoresize size="xl" class="w-full" />
            </UFormField>
            <LinesField v-model="lesson.passoAPasso" label="Passo a passo" />
            <LinesField v-model="lesson.checklist" label="Checklist" />
            <LinesField v-model="lesson.materials" label="Materiais" />
            <UFormField label="Prática com a mentora">
              <UTextarea v-model="lesson.mentoriaPratica" autoresize size="xl" class="w-full" />
            </UFormField>

            <div v-for="(template, t) in lesson.templates" :key="t" class="space-y-2">
              <UFormField :label="`Modelo ${t + 1}`">
                <UInput v-model="template.title" size="xl" class="w-full" aria-label="Título do modelo" />
              </UFormField>
              <UTextarea v-model="template.text" autoresize size="xl" class="w-full" aria-label="Texto do modelo" />
              <UButton variant="link" color="error" @click="remove(lesson.templates, t, template.title || 'modelo')">Apagar modelo</UButton>
            </div>
            <div class="flex flex-wrap gap-2">
              <UButton variant="soft" icon="i-lucide-plus" @click="lesson.templates.push({ title: 'Novo modelo', text: '' })">Modelo</UButton>
              <UButton variant="outline" color="error" icon="i-lucide-trash-2" @click="remove(module.lessons, l, lesson.title)">Apagar aula</UButton>
            </div>
          </div>
        </details>

        <div class="flex flex-wrap gap-2">
          <UButton variant="soft" icon="i-lucide-plus" @click="module.lessons.push(newLesson())">Nova aula</UButton>
          <UButton variant="outline" color="error" icon="i-lucide-trash-2" @click="remove(draft.modules, m, module.title)">Apagar módulo</UButton>
        </div>
      </div>
    </details>

    <UButton variant="soft" size="lg" icon="i-lucide-plus" @click="addModule">Novo módulo</UButton>

    <div class="acima-da-barra sticky bottom-3">
      <UButton type="submit" size="xl" block :loading="saving" icon="i-lucide-save">Salvar</UButton>
    </div>
  </form>
</template>
