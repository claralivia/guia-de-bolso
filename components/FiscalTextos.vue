<script setup>
const rules = [
  { pattern: /(?<!\p{L})min(?!\p{L}|\.)/giu, tip: '"Min" não existe: use "me" antes do verbo ou "mim" depois de preposição.' },
  { pattern: /(?<!\p{L})não\s+dar(?!\p{L})/giu, tip: 'No sentido de "não é possível", escreva "não dá".' },
  { pattern: /(?<!\p{L})(só\s+mas|mas\s+tarde|mas\s+uma)(?!\p{L})/giu, tip: 'Aqui provavelmente é "mais".' },
  { pattern: /\b(vou|vai|vamos|vão|irei|iremos)\s+estar\s+\p{L}+ndo\b/giu, tip: 'Gerundismo: use o verbo direto e diga o prazo.' },
  { pattern: /\b(estarei|estaremos|estará)\s+\p{L}+ndo\b/giu, tip: 'Prefira o futuro simples: "enviarei".' },
  { pattern: /\b(houveram|haviam)\s+\p{L}+s\b/giu, tip: '"Haver" no sentido de existir fica no singular.' },
  { pattern: /\bseguem?\s+em\s+anexo\b/giu, tip: 'Mais enxuto: "segue anexo/anexa".' },
  { pattern: /\ba\s+(\d+|dois|três|alguns)\s+(dias|meses|anos)\s+atrás\b/giu, tip: 'Tempo passado: "há dois dias" (sem "atrás").' }
]

const mascot = computed(() => useCourseStore().content.mascot)
const text = ref('')
const findings = computed(() =>
  rules.flatMap(({ pattern, tip }) => [...text.value.matchAll(pattern)].map((match) => ({ excerpt: match[0], tip })))
)
</script>

<template>
  <section class="card" aria-labelledby="fiscal-titulo">
    <h2 id="fiscal-titulo" class="flex items-center gap-2 text-lg font-bold">
      <UIcon name="i-lucide-dog" class="size-6 text-orange-700" /> {{ mascot }}, o cão fiscal
    </h2>
    <p class="mt-1 text-slate-600">Cole um rascunho sem dados pessoais. Ele pega só alguns deslizes comuns; releia mesmo assim. Nada é enviado.</p>
    <UTextarea v-model="text" :rows="4" size="xl" class="mt-3 w-full" :aria-label="`Rascunho para ${mascot} revisar`" placeholder="Ex.: Vou estar enviando o boleto." />
    <ul v-if="findings.length" class="mt-3 space-y-2" aria-live="polite">
      <li v-for="(item, index) in findings" :key="index" class="rounded-lg border border-orange-300 p-3">
        <strong class="text-orange-700">"{{ item.excerpt }}"</strong>: {{ item.tip }}
      </li>
    </ul>
    <p v-else-if="text" class="mt-3 text-orange-700" aria-live="polite">{{ mascot }} não achou os erros que conhece.</p>
  </section>
</template>
