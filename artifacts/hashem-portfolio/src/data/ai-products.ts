export type AiStatus = 'live' | 'beta' | 'building' | 'unknown';

export interface AiProduct {
  id: string;
  name: string;
  value: string;
  tools: string[];
  status: AiStatus;
  /** null until a real link is supplied. */
  url: string | null;
}

export const aiIntro =
  'AI does not replace the thinking. I use it to shorten the distance between an idea and something people can actually try, so the real questions show up sooner: is this useful, is it clear, is it worth building.';

export const aiProducts: AiProduct[] = [
  { id: 'ai-1', name: '[ADD] Product name', value: '[ADD] One line on the value it creates.', tools: ['[ADD]'], status: 'unknown', url: null },
  { id: 'ai-2', name: '[ADD] Product name', value: '[ADD] One line on the value it creates.', tools: ['[ADD]'], status: 'unknown', url: null },
  { id: 'ai-3', name: '[ADD] Product name', value: '[ADD] One line on the value it creates.', tools: ['[ADD]'], status: 'unknown', url: null },
];
