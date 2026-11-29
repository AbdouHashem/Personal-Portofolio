export type SocialId = 'linkedin' | 'behance' | 'dribbble';

export interface Social {
  id: SocialId;
  label: string;
  /** null until the real URL is added. Never invent one. */
  url: string | null;
}

export interface Contact {
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsapp: string;
  socials: Social[];
}

export const contact: Contact = {
  email: 'a.m.hashem20@gmail.com',
  phoneDisplay: '+20 1025338680',
  phoneHref: 'tel:+201025338680',
  whatsapp: 'https://wa.me/201025338680',
  socials: [
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/a-m-hashem/' },
    { id: 'behance', label: 'Behance', url: 'https://www.behance.net/amhashem' },
    { id: 'dribbble', label: 'Dribbble', url: 'https://dribbble.com/Abdou_Hashem' },
  ],
};
