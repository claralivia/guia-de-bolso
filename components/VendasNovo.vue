<script setup>
// Página inicial do tema novo: uma sátira de página de vendas. Nada é cobrado.
const store = useCourseStore()

const content = computed(() => store.content)
const landing = computed(() => content.value.landing)
const price = computed(() => content.value.checkout.price)
const mascot = computed(() => content.value.mascot)
const lessons = computed(() => store.modules.flatMap((item) => item.lessons))
const templates = computed(() => lessons.value.reduce((sum, item) => sum + (item.templates?.length ?? 0), 0))

const cta = computed(() =>
  store.premium ? { to: '/dashboard', label: 'Acessar minha área de membros' } : { to: '/checkout', label: 'Sim! Quero meu acesso agora' }
)

const slides = computed(() => [
  'PARE TUDO O QUE VOCÊ ESTÁ FAZENDO',
  'Você ainda manda textão no WhatsApp?',
  'E salva planilha como final_v7_AGORA_VAI?',
  'Eu descobri um método',
  `${store.modules.length} módulos. ${lessons.value.length} aulas. Zero enrolação.`,
  `Aprovado por ${mascot.value}`,
  'Clique no botão verde antes que eu mude de ideia'
])

const pains = [
  'Lê a própria mensagem três vezes e ainda manda errado',
  'Procura o mesmo arquivo em quatro pastas e um grupo',
  'Escreve "segue em anexo" e não anexa nada',
  'Termina o dia achando que esqueceu um boleto'
]

const bonuses = computed(() => [
  { icon: 'i-lucide-copy', title: `${templates.value} modelos para copiar e colar`, value: 'R$ 197,00' },
  { icon: 'i-lucide-list-checks', title: 'Checklists para conferir antes de enviar', value: 'R$ 97,00' },
  { icon: 'i-lucide-users', title: 'Mentoria presencial com quem te ensina', value: 'Não tem preço' }
])

const faq = computed(() => [
  { label: 'Vou ter que pagar alguma coisa?', content: 'Não. O preço riscado é cenografia: nada é cobrado e nenhum dado de pagamento é pedido.' },
  { label: 'E se eu não tiver tempo?', content: 'Cada aula é um guia rápido: abre, copia o modelo e volta ao trabalho.' },
  { label: 'As vagas acabam mesmo?', content: 'Claro que não. O cronômetro zera e começa de novo, como manda a tradição.' },
  { label: 'Funciona no celular?', content: 'Funciona, e o progresso fica salvo neste aparelho.' }
])

// Prova social de mentirinha, com os fiscais da casa.
const notice = ref(null)
let turn = 0
let timer
const actions = ['acabou de garantir a vaga', 'está assistindo agora', 'copiou um modelo há 2 minutos']

onMounted(() => {
  timer = setInterval(() => {
    const people = content.value.inspectors
    if (notice.value || !people.length) { notice.value = null; return }
    notice.value = { person: people[turn % people.length], action: actions[turn % actions.length] }
    turn += 1
  }, 5000)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div class="mx-auto max-w-2xl space-y-14">
    <div class="space-y-5 text-center">
      <p class="faixa-urgencia rounded-xl px-3 py-2 text-sm font-extrabold uppercase">
        Atenção: esta condição sai do ar em <CronometroNovo compact />
      </p>
      <p class="text-sm font-bold uppercase tracking-wider text-orange-700">{{ landing.eyebrow }}</p>
      <h1 class="text-4xl font-extrabold leading-[1.1] sm:text-5xl">
        O método <span class="marca-texto">secreto</span> para sair do textão e da planilha <span class="marca-texto">final_v7</span> sem maratonar videoaula
      </h1>
      <p class="text-lg text-slate-700">Assista ao vídeo até o final. <strong>O que eu vou te mostrar não ensinam na faculdade.</strong></p>
      <VideoVendas :video="landing.video" :slides="slides" />
      <NuxtLink :to="cta.to" class="botao-vendas">{{ cta.label }}</NuxtLink>
      <p class="text-sm text-slate-600">Compra 100% segura, porque não existe compra.</p>
      <div>
        <p class="mb-1 text-sm font-bold uppercase">Restam 1 de 1 vagas</p>
        <div class="h-3 overflow-hidden rounded-full bg-(--suave)"><div class="barra-vagas h-full w-[97%] rounded-full" /></div>
        <p class="mt-1 text-xs text-slate-600">97% das vagas preenchidas (a vaga é sua)</p>
      </div>
    </div>

    <section aria-labelledby="dores">
      <h2 id="dores" class="text-center text-3xl font-extrabold">Isso acontece com você?</h2>
      <ul class="mt-5 space-y-3">
        <li v-for="pain in pains" :key="pain" class="card flex gap-3 !p-4">
          <UIcon name="i-lucide-circle-x" class="size-6 shrink-0 text-red-500" />{{ pain }}
        </li>
      </ul>
      <p class="mt-5 text-center text-lg">Se você marcou pelo menos uma, <strong class="text-orange-700">essa página foi feita para você.</strong></p>
    </section>

    <section aria-labelledby="recebe">
      <h2 id="recebe" class="text-center text-3xl font-extrabold">Tudo o que você vai receber <span class="marca-texto">hoje</span></h2>
      <ol class="mt-5 space-y-3">
        <li v-for="(item, index) in store.modules" :key="item.id" class="card !p-4">
          <p class="text-xs font-extrabold uppercase tracking-wider text-orange-700">Módulo {{ index + 1 }}{{ item.priority ? ' · comece por aqui' : '' }}</p>
          <h3 class="mt-1 flex items-start gap-2 text-lg font-bold">
            <UIcon :name="item.icon" class="mt-1 size-5 shrink-0 text-orange-700" />{{ item.title }}
          </h3>
          <p class="text-slate-700">{{ item.short }}</p>
          <p class="mt-1 text-sm text-slate-600">Valor: <s>R$ 97,00</s> <strong class="text-(--ui-primary)">INCLUSO</strong></p>
        </li>
      </ol>

      <h3 class="mt-8 text-center text-2xl font-extrabold">E ainda leva 3 bônus exclusivos</h3>
      <ul class="mt-4 space-y-3">
        <li v-for="(bonus, index) in bonuses" :key="bonus.title" class="card borda-bonus flex items-center gap-4 !p-4">
          <UIcon :name="bonus.icon" class="size-8 shrink-0 text-orange-700" />
          <span>
            <span class="block text-xs font-extrabold uppercase text-orange-700">Bônus {{ index + 1 }}</span>
            <span class="block font-bold">{{ bonus.title }}</span>
            <span class="text-sm text-slate-600">Valor: <s>{{ bonus.value }}</s> grátis</span>
          </span>
        </li>
      </ul>
    </section>

    <section aria-labelledby="provas">
      <h2 id="provas" class="text-center text-3xl font-extrabold">Quem já fiscalizou, recomenda</h2>
      <p class="text-center text-sm text-slate-600">Depoimentos de brincadeira da fiscalização da casa.</p>
      <ul class="mt-5 space-y-3">
        <li v-for="inspector in content.inspectors" :key="inspector.name" class="card">
          <p class="text-orange-700" aria-label="Cinco estrelas">★★★★★</p>
          <p class="mt-1 text-lg">"{{ inspector.quote }}"</p>
          <p class="mt-2 flex items-center gap-2 font-bold"><UIcon :name="inspector.icon" class="size-5" />{{ inspector.name }}</p>
          <p class="text-sm text-slate-600">{{ inspector.role }}</p>
        </li>
      </ul>
    </section>

    <section class="card oferta space-y-4 text-center" aria-labelledby="oferta">
      <h2 id="oferta" class="text-3xl font-extrabold">{{ landing.ctaTitle }}</h2>
      <p class="text-slate-700">De <s class="text-xl">{{ price }}</s> por apenas</p>
      <p class="text-6xl font-extrabold text-(--ui-primary)">R$ 0,00</p>
      <p class="font-bold">ou 12x de R$ 0,00 sem juros</p>
      <CronometroNovo />
      <NuxtLink :to="cta.to" class="botao-vendas">{{ cta.label }}</NuxtLink>
    </section>

    <section class="card flex items-center gap-4" aria-labelledby="garantia">
      <span class="selo grid size-24 shrink-0 place-content-center rounded-full text-center font-extrabold leading-tight">
        <span class="text-3xl">7</span><span class="text-xs uppercase">dias</span>
      </span>
      <div>
        <h2 id="garantia" class="text-xl font-extrabold">Garantia incondicional</h2>
        <p class="text-slate-700">Não gostou? Devolvemos cada centavo dos R$ 0,00 que você investiu.</p>
      </div>
    </section>

    <section v-if="landing.recado" class="card" aria-labelledby="recado">
      <h2 id="recado" class="text-xl font-extrabold">Um recado de quem vai te ensinar</h2>
      <p class="mt-2 whitespace-pre-line">{{ landing.recado }}</p>
    </section>

    <section aria-labelledby="duvidas">
      <h2 id="duvidas" class="text-center text-3xl font-extrabold">Ainda com dúvida?</h2>
      <UAccordion :items="faq" class="mt-3" :ui="{ trigger: 'min-h-12 text-base', body: 'text-base text-slate-700' }" />
    </section>

    <section class="space-y-4 text-center">
      <h2 class="text-3xl font-extrabold">Você tem duas escolhas</h2>
      <p class="text-lg text-slate-700">Fechar essa página e continuar no textão, ou clicar no botão verde agora.</p>
      <NuxtLink :to="cta.to" class="botao-vendas">{{ cta.label }}</NuxtLink>
    </section>

    <Transition name="aviso">
      <div v-if="notice" aria-hidden="true" class="aviso-social card">
        <UIcon :name="notice.person.icon" class="size-7 shrink-0 text-orange-700" />
        <p class="text-sm"><strong>{{ notice.person.name }}</strong> {{ notice.action }}</p>
      </div>
    </Transition>
  </div>
</template>
