<script setup>
defineProps({
  pratica: { type: String, required: true }
})
</script>

<template>
  <section class="card border-orange-300" aria-labelledby="mentoria-titulo">
    <h2 id="mentoria-titulo" class="flex items-center gap-2 text-lg font-bold">
      <UIcon name="i-lucide-users" class="size-6 text-orange-700" /> Mentoria Presencial
    </h2>
    <svg viewBox="0 0 320 130" class="mx-auto mt-3 w-full max-w-sm" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Escrivaninha com monitor e notebook">
      <path class="stroke-slate-500" d="M10 96h300M34 96v30M286 96v30" />
      <path class="stroke-orange-600" d="M52 20h112v58H52zM108 78v18M86 96h44" />
      <path class="stroke-orange-600" d="M196 52h72v38h-72zM182 96l14-6h72l14 6" />
    </svg>
    <p class="mt-3"><strong>Na mesa:</strong> escrivaninha, monitor e notebook.</p>
    <p class="mt-2">{{ pratica }}</p>
  </section>
</template>
