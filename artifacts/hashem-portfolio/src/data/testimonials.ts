import hamsPhoto from '@/assets/hams-farouk.webp';
import sarahPhoto from '@/assets/sarah-samy.webp';

export interface Testimonial {
  id: string;
  /** null until a real quote is supplied. Never invent one. */
  quote: string | null;
  name: string;
  role: string;
  company: string;
  photo?: string;
  profileUrl?: string;
}

/** Supplied recommendations, preserved in the authors' own words. */
export const testimonials: Testimonial[] = [
  {
    id: 'hams-farouk',
    name: 'Hams Farouk',
    role: 'UI/UX Designer',
    company: 'WE',
    photo: hamsPhoto,
    profileUrl: 'https://www.linkedin.com/in/hams-farouk-750193189/',
    quote: 'Abdelrahman is a very good person in the field of ui/ux and he helped us a lot and the best choice for any company',
  },
  {
    id: 'sarah-samy',
    name: 'Sarah Samy',
    role: 'Senior UI/UX Design',
    company: 'webkeyz',
    photo: sarahPhoto,
    profileUrl: 'https://www.linkedin.com/in/sarah-samy-mohamed/',
    quote: `I've really enjoyed working with Abdulrahman at Webkeyz. He is a talented UX designer with a strong understanding of user needs, problem-solving, and creating thoughtful experiences.

What impressed me most was how quickly he adapted when we were encouraged to expand our skills and grow into more well-rounded UI/UX designers. Abdulrahman immediately took the initiative to learn more about UI design, and in a very short time, he was already creating impressive visual designs. He also learns Figma incredibly quickly and is always able to pick up new features and workflows with ease.

He is a proactive and fast learner who is always willing to explore new skills, take on challenges, and improve his work. He combines strong UX thinking with a growing eye for visual design, which makes working and collaborating with him both easy and enjoyable.

I'm glad to be working alongside him and I'm looking forward to seeing how much further he continues to grow as a designer.`,
  },
  { id: 'placeholder-3', quote: null, name: '[ADD] Name', role: '[ADD] Role', company: '[ADD] Company' },
  { id: 'placeholder-4', quote: null, name: '[ADD] Name', role: '[ADD] Role', company: '[ADD] Company' },
];

/** Training participant voices for the Sharing knowledge section. Quotes stay null until real words are supplied. */
export const studentTestimonials: Testimonial[] = [
  { id: 'st-1', quote: null, name: '[ADD] Student', role: '[ADD] Program', company: '[ADD] Year' },
  { id: 'st-2', quote: null, name: '[ADD] Student', role: '[ADD] Program', company: '[ADD] Year' },
  { id: 'st-3', quote: null, name: '[ADD] Student', role: '[ADD] Program', company: '[ADD] Year' },
];
