<script setup>
// Vídeo de vendas. Com vídeo no conteúdo, toca o arquivo; sem ele, roda uma "videoaula" de letreiros.
const props = defineProps({ video: { type: Object, default: null }, slides: { type: Array, required: true } })

const index = ref(-1)
let timer
const stop = () => clearInterval(timer)

function play() {
  stop()
  index.value = 0
  timer = setInterval(() => {
    if (index.value < props.slides.length - 1) index.value += 1
    else stop()
  }, 2600)
}

onBeforeUnmount(stop)
const finished = computed(() => index.value === props.slides.length - 1)
</script>

<template>
  <div class="moldura-video overflow-hidden rounded-2xl bg-black">
    <video v-if="video" controls playsinline preload="metadata" :poster="video.poster" :src="video.src" aria-label="Vídeo de apresentação" class="mx-auto max-h-[75vh] w-full" />
    <div v-else class="relative grid aspect-video place-items-center p-5 text-center">
      <button v-if="index < 0" type="button" class="absolute inset-0 grid place-content-center justify-items-center gap-3 p-4" @click="play">
        <span class="botao-play grid size-18 place-items-center rounded-full bg-red-600 text-white"><UIcon name="i-lucide-play" class="size-9" /></span>
        <span class="text-lg font-extrabold uppercase text-white">Aperte o play e aumente o som</span>
        <span class="text-sm text-white/60">(não tem som, é marketing)</span>
      </button>
      <template v-else>
        <p :key="index" aria-live="polite" class="letreiro text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl">{{ slides[index] }}</p>
        <UButton v-if="finished" size="sm" variant="soft" class="absolute bottom-4" icon="i-lucide-rotate-ccw" @click="play">Ver de novo</UButton>
        <span class="absolute bottom-0 left-0 h-1.5 bg-red-600 transition-[width] duration-500" :style="{ width: `${((index + 1) / slides.length) * 100}%` }" />
      </template>
    </div>
  </div>
</template>
