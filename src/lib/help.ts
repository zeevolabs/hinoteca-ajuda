import { getCollection } from 'astro:content';
import { TOPICS, type TopicId } from '../config/topics';

// Regras da Central num lugar só — home, página de assunto, artigo e imagens de
// compartilhamento usam estas funções, então não divergem.

export async function getArticles() {
  return (await getCollection('articles', ({ data }) => !data.draft)).sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title, 'pt-BR'),
  );
}

// Endereço do artigo = nome do arquivo. Padrão: minúsculas, números e hífens, sem acento nem underline.
// É permanente (o GitHub Pages não faz redirecionamento): escolha com cuidado antes de publicar.
export const SLUG_OK = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const slugify = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
export function assertSlugs(articles: { id: string }[]) {
  for (const a of articles) {
    if (!SLUG_OK.test(a.id)) throw new Error(`Endereço inválido "${a.id}": use minúsculas, números e hífens, sem acento nem underline. Sugestão: ${slugify(a.id)} (renomeie o arquivo).`);
  }
}

export type Article = Awaited<ReturnType<typeof getArticles>>[number];

// Só existe assunto com pelo menos um artigo publicado: nunca há página vazia.
export async function getTopics() {
  const articles = await getArticles();
  return (Object.keys(TOPICS) as TopicId[])
    .map((id) => ({ id, ...TOPICS[id], articles: articles.filter((a) => a.data.topic === id) }))
    .filter((t) => t.articles.length > 0)
    .sort((a, b) => a.order - b.order);
}

export const topicUrl = (id: TopicId) => `/assuntos/${id}/`;
export const articleUrl = (a: Article) => `/${a.id}/`;

// Assunto com 1 artigo leva direto a ele; com 2 ou mais, à página do assunto.
export const topicEntryUrl = (t: { id: TopicId; articles: Article[] }) =>
  t.articles.length === 1 ? articleUrl(t.articles[0]) : topicUrl(t.id);
