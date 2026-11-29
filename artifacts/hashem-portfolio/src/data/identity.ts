import portrait from '@/assets/portrait.webp';

export interface Identity {
  firstName: string;
  lastName: string;
  /** Display form used in the hero, exactly as on his cover slide. */
  heroName: string;
  role: string;
  year: string;
  /** Two-line intro. Replace the [ADD] marker with the real text. */
  intro: string;
  available: boolean;
  about: {
    paragraphs: string[];
    portrait: { src: string; alt: string; width: number; height: number };
  };
}

export const identity: Identity = {
  firstName: 'Abdulrahman',
  lastName: 'M.Hashem',
  heroName: 'Abdulrahman M.Hashem',
  role: 'Product / UX Designer',
  year: '2025',
  intro: '[ADD] Two-line intro: who you design for and what you care about.',
  available: true,
  about: {
    paragraphs: [
      'I’m a UI/UX designer with over four years of experience. Design is more than my career—it shapes how I think, see the world, and approach everyday life.',
      'I’m always learning and putting new skills into practice to create intuitive, useful, and enjoyable products that make life simpler. My process is about finding the right balance between what people need and what a business wants to achieve.',
    ],
    portrait: {
      src: portrait,
      alt: 'Abdulrahman M. Hashem smiling, wearing a black shirt.',
      width: 800,
      height: 800,
    },
  },
};
