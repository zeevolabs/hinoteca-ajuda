import type { APIRoute, GetStaticPaths } from 'astro';
import { getArticles } from '../../lib/help';
import { TOPICS } from '../../config/topics';
import { ogPng } from '../../lib/og';

const DOMAIN = 'ajuda.hinoteca.com.br';

export const getStaticPaths = (async () => {
  const articles = await getArticles();
  return [
    { params: { slug: 'home' }, props: { card: { title: 'Em que podemos ajudar?', search: 'Ex.: afinador, microfone' } } },
    ...articles.map((a) => ({ params: { slug: a.id }, props: { card: { title: a.data.title, kicker: TOPICS[a.data.topic].name } } })),
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await ogPng({ section: 'Ajuda', domain: DOMAIN, ...props.card });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
