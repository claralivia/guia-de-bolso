<script setup>
const props = defineProps({
  title: { type: String, required: true },
  text: { type: String, required: true }
})

const status = ref('')
let timer

async function copy() {
  clearTimeout(timer)
  status.value = await navigator.clipboard.writeText(props.text).then(
    () => 'Copiado!',
    () => 'Não deu para copiar. Selecione o texto e copie.'
  )
  timer = setTimeout(() => { status.value = '' }, 4000)
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <section class="card">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h3 class="text-lg font-bold">{{ title }}</h3>
      <UButton size="xl" variant="soft" icon="i-lucide-copy" :aria-label="`Copiar: ${title}`" @click="copy">Copiar</UButton>
    </div>
    <pre class="mt-3 whitespace-pre-wrap break-words rounded-xl border border-orange-900/10 bg-orange-50 p-4 font-sans text-base text-slate-900">{{ text }}</pre>
    <p role="status" aria-live="polite" class="mt-2 min-h-6 font-semibold text-orange-700">{{ status }}</p>
  </section>
</template>
