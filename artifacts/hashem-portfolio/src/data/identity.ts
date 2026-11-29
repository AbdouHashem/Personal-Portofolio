import portrait from '@/assets/portrait-cutout.webp';

export type IdentityIcon = 'science' | 'code' | 'volunteer' | 'teacher' | 'calligraphy' | 'trainer' | 'values' | 'hobbies';

export interface IdentityTile {
  id: string;
  label: string;
  note: string;
  icon: IdentityIcon;
  /** Bento size: 'wide' spans two columns on desktop. */
  size: 'wide' | 'square';
  placeholder?: boolean;
}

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
  tiles: IdentityTile[];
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
      "I'm a Product Designer with 4+ years of experience turning complex problems into intuitive digital experiences.",
      "With a background in Mathematics and Computer Science, I bring analytical thinking and a user-centered mindset to every project. I've worked across different industries, collaborating with teams to transform business requirements and user needs into meaningful products.",
      'Beyond design, I enjoy teaching, exploring emerging technologies, and experimenting with AI to turn ideas into working products.',
    ],
    portrait: {
      src: portrait,
      alt: 'Abdulrahman M. Hashem smiling, wearing a black shirt.',
      width: 900,
      height: 900,
    },
  },
  tiles: [
    { id: 'science', label: 'Faculty of Science graduate', note: 'Trained to observe before concluding.', icon: 'science', size: 'wide' },
    { id: 'cs', label: 'Computer Science', note: 'Knows how it gets built.', icon: 'code', size: 'square' },
    { id: 'calligrapher', label: 'Calligrapher', note: 'Proportion, rhythm, the square module.', icon: 'calligraphy', size: 'square' },
    { id: 'teacher', label: 'Teacher', note: 'Explains decisions out loud.', icon: 'teacher', size: 'square' },
    { id: 'trainer', label: 'Trainer', note: 'Turns practice into programs.', icon: 'trainer', size: 'square' },
    { id: 'volunteer', label: 'Volunteer', note: 'Gives time where it counts.', icon: 'volunteer', size: 'square' },
    { id: 'values', label: 'Value driven', note: 'Work that is useful before it is shiny.', icon: 'values', size: 'wide' },
  ],
};
