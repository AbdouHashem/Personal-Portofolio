/** All copy and media for the Home "Sharing knowledge" section. Components only render this. */
// Resolve through Vite so images use the app's base path and fingerprinted production URLs.
const images = import.meta.glob<string>('../assets/sharing/**/*.webp', {
  eager: true, query: '?url', import: 'default',
});
const src = (path: string) => {
  const url = images[`../assets/sharing/${path}`];
  if (!url) throw new Error(`Missing sharing image: ${path}`);
  return url;
};

export type PlaceId = 'gdsc-tanta' | 'creativa' | 'community';
export type TileLayout = 'hero' | 'tall' | 'logo' | 'side' | 'row';

export interface SharingImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
  /** contain = never crop (posters, logos). */
  fit: 'cover' | 'contain';
}

export interface SharingPlace {
  id: PlaceId;
  name: string;
  chipLabel: string;
  chips: string[];
  coverId: string;
  text: string;
  link: { label: string; href: string } | null;
  gallery: SharingImage[];
}

export const sharingHeader = {
  headline: 'Sharing What I Know',
  paragraph:
    'Alongside designing products, I share what I learn through trainings, live talks and communities. I enjoy making ideas clear and helping others build the confidence to make their own design decisions.',
};

const creativaSessions: SharingImage[] = [1, 2, 3, 4, 5].map((n) => ({
  id: `creativa-0${n}`,
  src: src(`creativa/session-0${n}.webp`),
  alt: `UX training session at Creativa, group photo ${n} of 5, with UX exercise sheets on the classroom wall`,
  caption: `Creativa · MCIT, UX training, photo ${n} of 5`,
  width: 1200,
  height: 900,
  fit: 'cover',
}));

const creativaLogo: SharingImage = {
  id: 'creativa-logo',
  src: src('creativa/logo.webp'),
  alt: 'Creativa logo',
  caption: 'Creativa · Ministry of Communications and IT (MCIT)',
  width: 256,
  height: 256,
  fit: 'contain',
};

export const sharingPlaces: SharingPlace[] = [
  {
    id: 'gdsc-tanta',
    name: 'GDSC Tanta University',
    chipLabel: 'GDSC Tanta University',
    chips: ['UX Instructor', '8 weeks'],
    coverId: 'gdsc-poster',
    text: 'An 8-week UX program for university students, co-taught with ITI colleagues Dina Mansour and Rahma Awad: from mindset and fundamentals to hands-on Figma.',
    link: null,
    gallery: [
      {
        id: 'gdsc-poster',
        src: src('gdsc-tanta/poster.webp'),
        alt: 'GDSC Tanta University event poster for the UX program',
        caption: 'GDSC Tanta University, UX program poster',
        width: 371,
        height: 371,
        fit: 'contain',
      },
    ],
  },
  {
    id: 'creativa',
    name: 'Creativa · Ministry of Communications and IT (MCIT)',
    chipLabel: 'Creativa · MCIT',
    chips: ['UX Instructor', '4 days · 18 hours'],
    coverId: 'creativa-02',
    text: 'An introduction to UX for university students and fresh graduates: principles, hands-on activities and help finding the right career path.',
    link: null,
    gallery: [...creativaSessions, creativaLogo],
  },
  {
    id: 'community',
    name: 'Community talk with Mahmoud Isaac',
    chipLabel: 'Live talk · Mahmoud Isaac',
    chips: ['Guest speaker', 'Live talk'],
    coverId: 'community-poster',
    text: 'Invited to present our graduation case study live: the full journey from problem to final solution, the challenges we faced, and how we overcame them.',
    link: { label: 'Watch', href: 'https://www.youtube.com/watch?v=ak1c9mO15Gs&t=1245s' },
    gallery: [
      {
        id: 'community-poster',
        src: src('community/live-talk.webp'),
        alt: 'Poster for the live community talk with Mahmoud Isaac',
        caption: 'Community talk with Mahmoud Isaac, live talk poster',
        width: 1572,
        height: 1001,
        fit: 'contain',
      },
    ],
  },
];

/** Memory wall: order and tile sizes. Each tile opens its place gallery at that image. */
export const sharingWall: { imageId: string; place: PlaceId; layout: TileLayout }[] = [
  { imageId: 'creativa-01', place: 'creativa', layout: 'hero' },
  { imageId: 'gdsc-poster', place: 'gdsc-tanta', layout: 'tall' },
  { imageId: 'creativa-logo', place: 'creativa', layout: 'logo' },
  { imageId: 'creativa-02', place: 'creativa', layout: 'side' },
  { imageId: 'creativa-03', place: 'creativa', layout: 'row' },
  { imageId: 'creativa-04', place: 'creativa', layout: 'row' },
  { imageId: 'creativa-05', place: 'creativa', layout: 'row' },
];

export const sharingVoices = {
  title: 'Voices from the room',
  featuredLabel: 'Featured training participant voices, swipe to see more',
  logoQuoteId: 'st-1',
  railLabel: 'Training participant voices, swipe to see more',
  anonymousName: 'Training participant',
  anonymousInitials: 'TP',
  quoteMissing: '[ADD] Participant quote',
  quoteMissingBody: 'Waiting for real words from a participant.',
  featuredLogoAlt: 'Creativa logo',
  featuredLogoCaption: 'Creativa',
};

export const sharingUi = {
  photoNavigation: 'Choose a training photo',
  showPhoto: (i: number, n: number) => `Show photo ${i} of ${n}`,
  wallLabel: 'Memory wall: photos from trainings and talks',
  openGallery: (place: string) => `Open ${place} gallery`,
  linkPending: '[ADD URL]',
  linkPendingLabel: (label: string) => `${label}, link coming soon`,
  opensNewTab: '(opens in a new tab)',
  viewCover: (place: string) => `View ${place} photos`,
  lightboxLabel: (place: string) => `${place} gallery`,
  close: 'Close gallery',
  prev: 'Previous image',
  next: 'Next image',
  counter: (i: number, n: number) => `${i} / ${n}`,
};
