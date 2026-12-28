<script setup>
const store = useCourseStore()
const { newTheme } = useRuntimeConfig().public

const countdown = ref('--:--:--')
const showScript = ref(false)
let timer

const pad = (value) => String(value).padStart(2, '0')

function tick() {
  const now = new Date()
  const seconds = Math.floor((new Date(now).setHours(24, 0, 0, 0) - now) / 1000)
  countdown.value = [seconds / 3600, (seconds % 3600) / 60, seconds % 60].map((v) => pad(Math.floor(v))).join(':')
}

onMounted(() => {
  tick()
  timer = setInterval(tick, 1000)
})
onBeforeUnmount(() => clearInterval(timer))

const content = computed(() => store.content)
const landing = computed(() => content.value.landing)

const first = computed(() => store.modules.find((item) => item.priority) ?? store.modules[0])
const openTitles = computed(() => store.modules.filter((item) => item.lessons.some((lesson) => lesson.free)).map((item) => item.title))

const faq = computed(() => [
  { label: 'Preciso pagar alguma coisa?', content: 'Não. O valor riscado no checkout é brincadeira e nada é cobrado.' },
  { label: 'Tem que assistir vídeo?', content: 'Não. Cada aula é um guia rápido com passo a passo, modelos para copiar e checklist.' },
  { label: 'O que já vem aberto?', content: openTitles.value.join(', ') || 'Nenhuma aula aberta por enquanto.' },
  { label: 'Onde o progresso fica salvo?', content: 'Somente no navegador deste aparelho. Em outro aparelho, ele começa do zero.' },
  { label: 'Funciona no celular?', content: 'Sim. A ideia é consultar no celular ou na escrivaninha, copiar e usar.' }
])
</script>

<template>
  <VendasNovo v-if="newTheme" />
  <div v-else>
    <div class="sticky top-0 z-30 flex min-h-11 flex-wrap items-center justify-center gap-x-2 rounded-xl border border-orange-300 bg-[#fffaf5] px-3 py-2 text-center text-sm font-semibold">
      <UIcon name="i-lucide-alarm-clock" class="size-5 text-orange-700" />
      <span>Desconto da mentora acaba em</span>
      <span class="font-mono text-base text-orange-700" role="timer" aria-label="Tempo até a meia-noite">{{ countdown }}</span>
      <span class="text-slate-600">(mentira: amanhã ele volta)</span>
    </div>

    <div :class="['mt-6 flex flex-col gap-8', landing.video ? 'lg:grid lg:grid-cols-2 lg:items-start' : 'mx-auto max-w-2xl']">
      <div class="z-20 self-stretch bg-[#fffaf5] py-2 lg:sticky lg:top-20 lg:self-start [@media(min-height:700px)]:max-lg:sticky [@media(min-height:700px)]:max-lg:top-[3.75rem]">
        <section v-if="landing.video" aria-label="Apresentação" class="overflow-hidden rounded-2xl border border-orange-900/10">
          <video controls playsinline preload="metadata" :poster="landing.video.poster" :src="landing.video.src" aria-label="Vídeo de apresentação" class="aspect-video w-full" />
        </section>
        <p v-if="showScript" id="recado" class="mt-2 max-h-40 overflow-y-auto rounded-2xl border border-orange-900/10 bg-white p-4 text-base">
          {{ landing.recado }}
        </p>
        <div class="mt-2 grid grid-cols-2 gap-2">
          <UButton size="xl" variant="outline" class="justify-center" :aria-expanded="showScript" @click="showScript = !showScript">
            {{ showScript ? 'Fechar recado' : 'Ler o recado' }}
          </UButton>
          <UButton to="/checkout" size="xl" class="justify-center" aria-label="Quero acesso completo">Acesso completo</UButton>
        </div>
      </div>

      <div class="space-y-14">
        <section>
          <p class="font-semibold text-orange-700">{{ landing.eyebrow }}</p>
          <h1 class="mt-2 text-4xl font-black tracking-tight">
            Boleto em aberto, textão no WhatsApp e planilha <span class="text-orange-700">final_v7</span>?
          </h1>
          <p class="mt-4 text-lg text-slate-700">
            <template v-if="first">Comece por <strong>{{ first.title }}</strong>. </template>Uma mensagem clara evita a segunda, a terceira e a ligação de vinte minutos.
          </p>
        </section>

        <section class="card">
          <h2 class="text-2xl font-bold">"Não tenho tempo pra maratona de vídeo"</h2>
          <p class="mt-3">Nem precisa. É um <strong>Guia Rápido</strong>, seu segundo cérebro: abre na escrivaninha nova, acha o modelo, copia e volta ao trabalho.</p>
          <ul class="mt-3 space-y-2">
            <li v-for="item in ['Passo a passo numerado', 'Modelos prontos para copiar', 'Checklist antes de enviar']" :key="item" class="flex gap-2">
              <UIcon name="i-lucide-check" class="mt-1 size-5 shrink-0 text-orange-700" />{{ item }}
            </li>
          </ul>
        </section>

        <section aria-labelledby="fiscais">
          <h2 id="fiscais" class="text-2xl font-bold">Aprovado (com ressalvas) pelos fiscais</h2>
          <p class="text-slate-600">Falas de brincadeira da fiscalização da casa.</p>
          <ul class="mt-4 space-y-3">
            <li v-for="inspector in content.inspectors" :key="inspector.name" class="card">
              <p class="flex items-center gap-2 font-bold">
                <UIcon :name="inspector.icon" class="size-6 text-orange-700" />{{ inspector.name }}
              </p>
              <p class="text-sm text-orange-700">{{ inspector.role }}</p>
              <p class="mt-2">"{{ inspector.quote }}"</p>
            </li>
          </ul>
        </section>

        <section aria-labelledby="modulos">
          <h2 id="modulos" class="text-2xl font-bold">Os {{ store.modules.length }} módulos</h2>
          <ol class="mt-4 space-y-3">
            <li v-for="(item, index) in store.modules" :key="item.id" class="card" :class="item.priority && 'border-orange-600'">
              <p v-if="item.priority" class="text-sm font-semibold text-orange-700">Comece por aqui</p>
              <h3 class="flex items-start gap-2 text-lg font-bold">
                <UIcon :name="item.icon" class="mt-1 size-6 shrink-0 text-orange-700" />{{ index + 1 }}. {{ item.title }}
              </h3>
              <p class="text-slate-700">{{ item.short }}</p>
              <p v-if="item.id === 'capcut'" class="mt-2 flex gap-2 text-orange-700">
                <UIcon name="i-lucide-audio-lines" class="mt-1 size-5 shrink-0" />Inclui prompts de IA para trilha, vinheta e pulso de atenção.
              </p>
            </li>
          </ol>
        </section>

        <section aria-labelledby="faq">
          <h2 id="faq" class="text-2xl font-bold">Perguntas frequentes</h2>
          <UAccordion :items="faq" class="mt-3" :ui="{ trigger: 'min-h-12 text-base', body: 'text-base text-slate-700' }" />
        </section>

        <section class="card border-orange-300 text-center">
          <h2 class="text-2xl font-bold">{{ landing.ctaTitle }}</h2>
          <p class="my-3">Libere todos os módulos. A conta é por conta da mentora.</p>
          <UButton to="/checkout" size="xl" color="success" block>Ir para o checkout</UButton>
        </section>
      </div>
    </div>
  </div>
</template>
