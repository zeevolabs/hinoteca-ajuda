// Fonte única dos assuntos da Central. Para criar um assunto novo: acrescente uma
// entrada aqui e use o `id` no campo `topic` do artigo. Um `topic` que não existe
// aqui quebra o build (ver content.config.ts) — não há como errar em silêncio.

// Ícones Lucide (traço, 24x24), os mesmos do app. Para um ícone novo: acrescente a chave.
export const ICONS = {
  'book-open': '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  'badge-check': '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>',
  mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
  gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
} as const;

export type IconKey = keyof typeof ICONS;

export const TOPICS = {
  'primeiros-passos': { name: 'Primeiros passos', icon: 'book-open', order: 1 },
  'afinador-e-microfone': { name: 'Afinador e microfone', icon: 'mic', order: 2 },
  'conta-e-assinatura': { name: 'Conta e assinatura', icon: 'badge-check', order: 3 },
} as const satisfies Record<string, { name: string; icon: IconKey; order: number }>;

export type TopicId = keyof typeof TOPICS;
export const TOPIC_IDS = Object.keys(TOPICS) as [TopicId, ...TopicId[]];

// O TypeScript não barra o build; esta checagem sim: ícone inexistente falha na hora.
for (const [id, t] of Object.entries(TOPICS)) {
  if (!(t.icon in ICONS)) throw new Error(`Assunto "${id}": ícone "${t.icon}" não existe em ICONS.`);
}
