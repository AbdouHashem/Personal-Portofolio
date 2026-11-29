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
}

export const identity: Identity = {
  firstName: 'Abdulrahman',
  lastName: 'M.Hashem',
  heroName: 'Abdulrahman M.Hashem',
  role: 'Product / UX Designer',
  year: '2025',
  intro: '[ADD] Two-line intro: who you design for and what you care about.',
  available: true,
};
