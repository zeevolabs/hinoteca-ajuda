# Documentação técnica — hinoteca-ajuda

Site estático em [Astro](https://astro.build), publicado no GitHub Pages em
**ajuda.hinoteca.com.br**. Não consome a cota da Vercel do app.

## Desenvolvimento

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # gera dist/
npm run preview   # serve o build localmente
```

## Publicar um artigo

1. Crie um arquivo em `src/content/articles/meu-artigo.md`:

   ```md
   ---
   title: "Título do artigo"
   description: "Resumo que aparece na listagem."
   category: "Afinador e microfone"
   order: 2
   updatedDate: 2026-12-01
   draft: false
   ---

   Conteúdo em Markdown...
   ```

2. Commit + push na `main`. O GitHub Actions builda e publica sozinho.

Os artigos são agrupados por `category` na página inicial e ordenados por
`order`. `draft: true` esconde o artigo do site.

## Branding

Tokens de marca em `src/styles/brand.css` (mesmo arquivo do `hinoteca-artigos`,
espelhando o `src/index.css` do app). Ao mudar a marca, replique nos dois repos.

## Domínio

`public/CNAME` fixa `ajuda.hinoteca.com.br`. No DNS, crie um CNAME
`ajuda` → `zeevolabs.github.io`.

## Git — mensagens de commit

Nunca incluir `Co-Authored-By` nem trailer de sessão/post-message (ex.: link
`claude.ai/code/session_...`) nas mensagens de commit deste repositório.
