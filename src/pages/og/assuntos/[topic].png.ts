import type { APIRoute, GetStaticPaths } from 'astro';
import { ogPng } from '../../../lib/og';
import { getTopics } from '../../../lib/help';

export const getStaticPaths = (async () => {
  const topics = await getTopics();
  return topics.map((t) => ({ params: { topic: t.id }, props: { card: { title: t.name, kicker: 'Assunto' } } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await ogPng({ section: 'Ajuda', domain: 'ajuda.hinoteca.com.br', ...props.card });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
