export interface Testimonial {
  id: string;
  /** null until a real quote is supplied. Never invent one. */
  quote: string | null;
  name: string;
  role: string;
  company: string;
}

/** Kind words from people he worked with. Replace each [ADD] with real, approved quotes. */
export const testimonials: Testimonial[] = [
  { id: 'kw-1', quote: null, name: '[ADD] Name', role: '[ADD] Role', company: '[ADD] Company' },
  { id: 'kw-2', quote: null, name: '[ADD] Name', role: '[ADD] Role', company: '[ADD] Company' },
  { id: 'kw-3', quote: null, name: '[ADD] Name', role: '[ADD] Role', company: '[ADD] Company' },
  { id: 'kw-4', quote: null, name: '[ADD] Name', role: '[ADD] Role', company: '[ADD] Company' },
];
