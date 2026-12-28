# Guia de Bolso

Plataforma de minicursos em guias rápidos, pensada para o celular e editável pelo próprio site.

**Stack:** Nuxt 3, Nuxt UI, Tailwind, Pinia e Supabase (Auth, Postgres com RLS e Storage).

## Como funciona

- Visitantes veem um **conteúdo de demonstração fictício** (`data/demo.json`).
- Quem tem conta recebe o **próprio conteúdo**, salvo no banco: nomes, aulas, textos e vídeos.
- O acesso é controlado por Row Level Security; as mídias ficam em um bucket privado, com links temporários.
- A tela **Personalizar** edita nome, textos, módulos e aulas. Na demonstração nada é gravado.
- Progresso e checklists ficam no `localStorage` do aparelho.
- O checkout é uma brincadeira: nada é cobrado.

## Rodando

    npm ci
    npm run dev

Para o conteúdo privado, copie `.env.example` para `.env`, rode `supabase/schema.sql` no seu projeto,
insira uma linha em `chata_content` no formato de `data/demo.json` e defina `owner` com o id do usuário.
Arquivos de mídia são referenciados como `storage:nome-do-arquivo`.
