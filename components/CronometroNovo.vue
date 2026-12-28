<script setup>
// Contagem de 15 minutos que recomeça sozinha, como toda "última chance".
const props = defineProps({ compact: { type: Boolean, default: false } })

const left = ref(900)
let timer
const tick = () => { left.value = 900 - (Math.floor(Date.now() / 1000) % 900) }
onMounted(() => { tick(); timer = setInterval(tick, 1000) })
onBeforeUnmount(() => clearInterval(timer))

const parts = computed(() => [
  { value: '00', label: 'horas' },
  { value: String(Math.floor(left.value / 60)).padStart(2, '0'), label: 'min' },
  { value: String(left.value % 60).padStart(2, '0'), label: 'seg' }
])
</script>

<template>
  <span v-if="props.compact" role="timer" class="font-mono font-extrabold tabular-nums">{{ parts[1].value }}:{{ parts[2].value }}</span>
  <div v-else role="timer" aria-label="Tempo restante da oferta" class="flex justify-center gap-2">
    <div v-for="part in parts" :key="part.label" class="w-20 rounded-2xl border border-(--linha) bg-(--pagina) py-2 text-center">
      <span class="block font-mono text-3xl font-extrabold tabular-nums text-orange-700">{{ part.value }}</span>
      <span class="text-xs uppercase tracking-wider text-slate-600">{{ part.label }}</span>
    </div>
  </div>
</template>
