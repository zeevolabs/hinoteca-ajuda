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

1. Crie `src/content/articles/meu-artigo.md` (o nome do arquivo é o **endereço**: minúsculas, números e hífens, sem acento,
   underline ou data; é permanente e o build recusa o que estiver fora do padrão):

   ```md
   ---
   title: "Título do artigo"
   description: "Resumo que aparece na listagem."
   topic: "afinador-e-microfone"      # id de um assunto (ver abaixo)
   keywords: ["palavras", "que o usuário digita", "na busca"]
   order: 2
   updatedDate: 2026-12-01
   draft: false
   ---

   Conteúdo em Markdown...
   ```

2. Commit + push na `main`. O GitHub Actions builda e publica sozinho.

O artigo entra sozinho na busca, na página do assunto e na imagem de compartilhamento.
`draft: true` esconde o artigo. As `keywords` são o que faz a busca achar por palavras
do dia a dia ("não ouve", "sem sinal"), então vale caprichar.

## Assuntos

Os assuntos ficam em **`src/config/topics.ts`**, num lugar só (nome, ícone, ordem).
`topic` no artigo precisa ser um `id` de lá: um id inexistente **quebra o build**, então
não dá para errar em silêncio. Ícone inexistente também quebra.

Para criar um assunto novo:

1. Acrescente a entrada em `TOPICS` (e, se precisar de um ícone novo, em `ICONS`).
2. Use o `id` no campo `topic` do primeiro artigo.

Pronto: o cartão aparece na home, ordenado por `order`; a página `/assuntos/<id>/` e a
imagem de compartilhamento são geradas. Assunto sem artigo publicado não aparece.

Regra do cartão: assunto com **1 artigo** leva direto a ele; com **2 ou mais**, à página
do assunto. Isso é automático.

## Assinatura e a Play Store

O app Android só pode oferecer assinatura **pela Google Play** (Play Billing); por isso
o app não aponta para pagamento fora da loja. A Ajuda é um site externo e pode explicar
os dois caminhos, mas com estas regras:

- O app nativo **não linka** Artigos nem Ajuda (rodapé do app esconde os dois quando
  `isNativeApp()`). Quem está no app fala com a gente por e-mail ou Instagram, em Configurações.
- Artigos de assinatura: **sem preço no texto** (o valor muda e aparece na página de
  assinatura e na Play), e cada canal descrito pelo que o app de fato faz.
- `plano-apoiador.md` está como `draft: true` até conferir no **build da Play**: se a
  compra no aplicativo está ativa e se o texto de cada canal confere. Depois, tirar o `draft`.

## Branding

Tokens de marca em `src/styles/brand.css` (mesmo arquivo do `hinoteca-artigos`,
espelhando o `src/index.css` do app). Ao mudar a marca, replique nos dois repos.

## Domínio

`public/CNAME` fixa `ajuda.hinoteca.com.br`. No DNS, crie um CNAME
`ajuda` → `zeevolabs.github.io`.

## Git — mensagens de commit

Nunca incluir `Co-Authored-By` nem trailer de sessão/post-message (ex.: link
`claude.ai/code/session_...`) nas mensagens de commit deste repositório.

## Imagem de compartilhamento (Open Graph)

Cada página tem a sua prévia (WhatsApp, Telegram, Slack…), gerada no build por
`src/lib/og.ts` + `src/pages/og/[slug].png.ts` (satori + resvg, fontes do
`@fontsource`). Artigo novo ganha a imagem sozinho, com o título dele; a home usa
`/og/home.png`. Não precisa subir imagem à mão.

- Formato 1200×630, ~40 KB. Títulos longos quebram em até 3 linhas.
- Quem já compartilhou o link antes vê a imagem antiga: o WhatsApp guarda a prévia
  em cache. Para testar uma URL já usada, acrescente `?v=2` ao link.
- Ícones dentro do texto dos artigos: qualquer `<svg>` em Markdown já sai em linha
  e no tamanho da fonte (`.prose svg` em `brand.css`); não precisa de classe. Figura grande: `class="figure"`.
