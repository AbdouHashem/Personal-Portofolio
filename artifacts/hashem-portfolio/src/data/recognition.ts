import type { SharingImage } from './sharing';

export interface RecognitionItem {
  id: string;
  title: string;
  result: string;
  chips: string[];
  folder: string;
  logo?: string;
  text: string;
  links: { label: string; href: string | null }[];
}

export const header = {
  headline: 'Where the work placed.',
  paragraph: 'Design competitions let me test my thinking against other designers. These are the ones where the work placed.',
};

// Discover filenames without importing /public URLs into the page.
const imageFiles = import.meta.glob(
  '../../public/recognition/**/*.{png,jpg,jpeg,webp,avif,gif,PNG,JPG,JPEG,WEBP,AVIF,GIF}',
  { query: '?url', import: 'default' },
);

const publicPath = (path: string) => path.replace('../../public', '');
const sortedFiles = Object.keys(imageFiles)
  .map((path) => ({
    path: publicPath(path),
    url: import.meta.env.BASE_URL + publicPath(path).slice(1),
  }))
  .sort((a, b) => a.path.localeCompare(b.path, 'en', { numeric: true }));

export const items: RecognitionItem[] = [
  {
    id: 'al-ain-2019',
    title: 'Creative Student Forum · Al Ain University',
    result: '3rd place',
    chips: ['Graduation project', '2019'],
    folder: '/recognition/al-ain-2019',
    text: 'Won third place with Sada, my graduation project: an e-learning platform.',
    links: [
      { label: 'View project', href: 'https://app.notion.com/p/Sada-E-learning-Platform-ed77ab5047ab46e2a06d59692df2ced9' },
      { label: 'Event photos', href: 'https://aau.ac.ae/ar/photos/view/1380' },
    ],
  },
  {
    id: 'ux-league',
    title: 'UX League · UX Breakfast',
    result: '3rd place',
    chips: ['Competition', '[ADD year]'],
    folder: '/recognition/ux-league',
    text: 'Third place in UX League, organized by UX Breakfast. [ADD one line: the challenge and what I designed.]',
    links: [{ label: 'View project', href: null }],
  },
  {
    id: 'products-league',
    title: 'Products League · UX Breakfast',
    result: '4th place',
    chips: ['Competition', '[ADD year]'],
    folder: '/recognition/products-league',
    logo: sortedFiles.find((file) => file.path.toLowerCase() === '/recognition/products-league/logo.png')?.url,
    text: 'Fourth place in Products League, organized by UX Breakfast. [ADD one line: the challenge and what I designed.]',
    links: [{ label: 'View project', href: null }],
  },
];

/** Retain authoring prompts in data without displaying them to visitors. */
export const recognitionText = (value: string) => value.replace(/\[ADD\b[^\]]*\]/gi, '').trim();

export function recognitionPhotos(item: RecognitionItem): SharingImage[] {
  const files = sortedFiles.filter((file) =>
    file.path.startsWith(item.folder + '/') &&
    !(item.id === 'products-league' && /\/logo\.png$/i.test(file.path)),
  );
  return files.map((file, index) => ({
    id: `${item.id}-photo-${index + 1}`,
    src: file.url,
    alt: `${item.title}, photo ${index + 1} of ${files.length}`,
    caption: `${item.title}, photo ${index + 1} of ${files.length}`,
    // The slider and lightbox constrain image size without guessing photo dimensions.
    fit: 'cover',
  }));
}
