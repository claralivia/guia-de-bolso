# Guia de Bolso

Plataforma de guias rápidos de estudo, pensada para o celular e editável pelo próprio site: aulas em passo a passo, modelos para copiar e checklists.

**Demonstração:** https://meu-guia-de-bolso.vercel.app (conteúdo fictício, sem banco de dados)

**Stack:** Nuxt 3, Nuxt UI, Tailwind 4, Pinia com persistência local, Supabase (Auth, Postgres com RLS e Storage privado) e Vercel.

## O que tem

- Módulos com aulas em passo a passo, modelos para copiar e checklists.
- Tela **Personalizar**: nome da plataforma, personagens, recado, módulos e aulas.
- Progresso e checklists salvos no `localStorage` do aparelho.
- Checkout de brincadeira: nada é cobrado.

## Duas formas de usar

### 1. Demonstração

Sem nenhuma variável de ambiente, o app usa o conteúdo fictício de `data/demo.json`. Basta um nome para entrar, e o que for editado em **Personalizar** vale só até recarregar a página.

    npm ci
    npm run dev

### 2. Com banco de dados

Quem tem conta recebe o próprio conteúdo, salvo no Supabase, e as edições são gravadas. O acesso é controlado por Row Level Security, e as mídias ficam em um bucket privado, com links temporários.

1. Rode `supabase/schema.sql` no seu projeto do Supabase e crie o usuário em **Authentication**.
2. Insira uma linha na tabela de conteúdo criada pelo script, no formato de `data/demo.json`, com `owner` igual ao id do usuário.
3. Envie os arquivos de mídia para o bucket criado pelo script e referencie cada um como `storage:nome-do-arquivo`.
4. Defina as variáveis de ambiente:

| Variável                   | Para que serve                                                          |
| -------------------------- | ----------------------------------------------------------------------- |
| `NUXT_PUBLIC_SUPABASE_URL` | Endereço do projeto no Supabase                                         |
| `NUXT_PUBLIC_SUPABASE_KEY` | Chave pública (anon ou publishable)                                     |
| `NUXT_PUBLIC_PRIVATE_MODE` | Opcional. Com `true`, sem sessão só aparece o login, sem a demonstração |
| `NUXT_PUBLIC_APP_NAME`     | Opcional. Nome na aba do navegador e nas telas antes do login           |

As duas últimas são lidas na compilação: depois de mudar, publique de novo.
