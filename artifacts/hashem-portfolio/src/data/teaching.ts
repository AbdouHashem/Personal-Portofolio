import type { Testimonial } from './testimonials';

export interface Initiative {
  id: string;
  name: string;
  role: string;
  year: string;
  /** Number of learners; null until known. */
  learners: number | null;
}

export interface Teaching {
  intro: string;
  initiatives: Initiative[];
  studentTestimonials: Testimonial[];
}

export const teaching: Teaching = {
  intro:
    'Teaching is one of the parts of design I care about most. I enjoy making ideas clear, sharing what I learn, and helping others build the confidence to make their own design decisions.',
  initiatives: [
    { id: 'ti-1', name: '[ADD] Initiative or program', role: '[ADD] Role', year: '[ADD]', learners: null },
    { id: 'ti-2', name: '[ADD] Initiative or program', role: '[ADD] Role', year: '[ADD]', learners: null },
    { id: 'ti-3', name: '[ADD] Initiative or program', role: '[ADD] Role', year: '[ADD]', learners: null },
  ],
  studentTestimonials: [
    { id: 'st-1', quote: null, name: '[ADD] Student', role: '[ADD] Program', company: '[ADD] Year' },
    { id: 'st-2', quote: null, name: '[ADD] Student', role: '[ADD] Program', company: '[ADD] Year' },
    { id: 'st-3', quote: null, name: '[ADD] Student', role: '[ADD] Program', company: '[ADD] Year' },
  ],
};
