import type { Project } from './project-types';
import insutechHero from '@/assets/insutech/hero-products.webp';
import insutechTemplates from '@/assets/insutech/page-templates.webp';
import insutechRepository from '@/assets/insutech/content-repository.webp';
import insutechMegaMenu from '@/assets/insutech/mega-menu.webp';
import insutechLogo from '@/assets/brands/insutech.svg';
import cover1 from '@/assets/covers/cover-1.svg';
import cover2 from '@/assets/covers/cover-2.svg';
import cover3 from '@/assets/covers/cover-3.svg';
import cover4 from '@/assets/covers/cover-4.svg';
import cover5 from '@/assets/covers/cover-5.svg';

/**
 * To add a case study, append ONE object to this array. Nothing else changes:
 * the card, the filters, the /work/:slug page and "Other projects" all derive from it.
 * Guide: docs/AUTHORING-PROJECTS.md
 */
export const projects: Project[] = [
  {
    slug: 'insutech-website-revamping',
    title: 'Insutech Website Revamping',
    summary: 'Rebuilding a manufacturer’s website around how its buyers actually look for products.',
    description: '92 products, 60 solutions, 40 projects and five personas sharing one menu. An information architecture rebuilt around business lines.',
    categories: ['Website', 'Information architecture', 'B2B'],
    cover: {
      src: insutechHero,
      alt: 'Insutech products arranged together: bitumen rolls, blue insulation boards, decorative mouldings and foam packaging, with a globe of export routes behind them',
      fit: 'contain',
      tone: 'ink',
    },
    meta: {
      role: '[ADD]',
      timeline: '[ADD]',
      team: '[ADD]',
      domain: 'Construction materials manufacturing',
      tools: ['Google Sheets', '[ADD]'],
    },
    sections: [
      {
        id: 'context',
        label: 'Context',
        question: 'Who is Insutech?',
        intro: 'Insutech manufactures and exports insulation and construction materials and foam packaging. The website had to carry the whole catalogue to buyers at home and abroad.',
        blocks: [
          {
            type: 'numbers',
            items: [
              { value: '92', label: 'Products' },
              { value: '60', label: 'Solutions' },
              { value: '40', label: 'Projects' },
            ],
          },
          { type: 'heading', text: 'Three business lines' },
          { type: 'chips', label: 'Business lines', items: ['Construction Materials', 'Foam Packaging', 'Decorations'] },
          { type: 'image', image: { src: insutechLogo, alt: 'Insutech wordmark', caption: 'The client' }, tone: 'paper' },
        ],
      },
      {
        id: 'problem',
        label: 'Problem',
        question: 'What was the problem?',
        intro: 'The site was outdated and there was too much to show. Products were hard to discover, because navigation was grouped by product: users had to learn the structure before they could find anything.',
        blocks: [
          {
            type: 'list',
            items: [
              'Outdated site that no longer matched the business.',
              'Too much to show: 92 products, 60 solutions and 40 projects.',
              'Hard to discover: navigation grouped by product, so users had to learn the structure first.',
              'Five different personas sharing one menu.',
            ],
          },
          {
            type: 'callout',
            label: 'The core issue',
            text: 'The menu reflected how the company organised its catalogue, not how each visitor came looking for it.',
          },
          { type: 'heading', text: 'Five personas, one menu' },
          {
            type: 'list',
            ordered: true,
            items: [
              'International Procurement Officer',
              'Consultant / Specifier Engineer',
              'Site Engineer / Applicator',
              'Distributor / Partnership Seeker',
              'OEM Foam Packaging Buyer',
            ],
          },
          { type: 'quote', text: '[ADD a real stakeholder or user quote]', attribution: '[ADD name, role]' },
        ],
      },
      {
        id: 'process',
        label: 'Process',
        question: 'How did we get there?',
        intro: 'Start with the people who know the business, then with every piece of content it owns. Only then design the pages that hold it.',
        blocks: [
          {
            type: 'list',
            ordered: true,
            items: [
              'Stakeholder interviews.',
              'Content audit of the existing site and catalogue.',
              'Content repository in a Google Sheet.',
              'Page-template building blocks: 40 reusable page sections that fit 12 categories.',
              'Dynamic filtering.',
            ],
          },
          { type: 'chips', label: 'Methods', items: ['Stakeholder interviews', 'Content audit', 'Content repository', 'Page templates', 'Dynamic filtering'] },
          {
            type: 'twoUp',
            tone: 'paper',
            images: [
              { src: insutechRepository, alt: 'Google Sheet content repository listing business line, product line, category, subcategory, product and the status of each page’s content', caption: 'The content repository, one row per product' },
              { src: insutechTemplates, alt: 'Diagram of reusable page sections assembled into a page template, under the Insutech, Construction Materials and Foam Packaging hierarchy', caption: 'Reusable sections assembled into page templates' },
            ],
          },
          {
            type: 'numbers',
            items: [
              { value: '40', label: 'Reusable page sections' },
              { value: '12', label: 'Categories they fit' },
            ],
          },
          { type: 'video', title: 'Walkthrough of the page-template system', embedUrl: null, caption: '[ADD video]' },
        ],
      },
      {
        id: 'solution',
        label: 'Solution',
        question: 'What did we build?',
        intro: 'An information architecture rebuilt around business lines. Every product sits on one clear path, and the two middle levels appear only when a product line needs them.',
        blocks: [
          {
            type: 'path',
            items: [
              { label: 'Business line' },
              { label: 'Product line' },
              { label: 'Category', optional: true },
              { label: 'Subcategory', optional: true },
              { label: 'Product' },
            ],
            caption: 'Category and Subcategory are optional.',
          },
          { type: 'fullBleed', tone: 'paper', image: { src: insutechMegaMenu, alt: 'Products mega menu organised by business line, product line and category', caption: 'Products mega menu, organised by business line' } },
          { type: 'paragraph', text: 'Pages are assembled from the shared section library, and dynamic filtering lets each persona narrow the catalogue in their own terms.' },
          {
            type: 'gallery',
            tone: 'paper',
            images: [
              { src: insutechMegaMenu, alt: 'Products mega menu, detail', caption: 'Mega menu' },
              { src: insutechTemplates, alt: 'Page template built from reusable sections', caption: 'Template sections' },
              { src: insutechRepository, alt: 'Content repository spreadsheet', caption: 'Content repository' },
            ],
          },
        ],
      },
      {
        id: 'impact',
        label: 'Impact',
        question: 'What changed?',
        intro: '[ADD the measured or observed impact]',
        blocks: [
          {
            type: 'numbers',
            items: [
              { value: '[ADD]', label: '[ADD metric]' },
              { value: '[ADD]', label: '[ADD metric]' },
              { value: '[ADD]', label: '[ADD metric]' },
            ],
          },
          { type: 'paragraph', text: '[ADD what you learned]' },
        ],
      },
    ],
  },
  {
    slug: 'project-two',
    title: 'Project name [ADD]',
    summary: '[ADD one-line summary]',
    description: '[ADD two lines: who it was for, and what changed.]',
    categories: ['Mobile app', 'UX research', 'Fintech'],
    cover: { src: cover4, alt: 'Abstract cover: a phone outline built from square modules [ADD real cover]', fit: 'cover', tone: 'paper' },
    meta: { role: '[ADD]', timeline: '[ADD]', team: '[ADD]', domain: '[ADD]', tools: ['[ADD]'] },
    sections: [],
    placeholder: true,
  },
  {
    slug: 'project-three',
    title: 'Project name [ADD]',
    summary: '[ADD one-line summary]',
    description: '[ADD two lines: who it was for, and what changed.]',
    categories: ['Dashboard', 'Data', 'Government'],
    cover: { src: cover3, alt: 'Abstract cover: dashboard panels and bar columns [ADD real cover]', fit: 'cover', tone: 'ink' },
    meta: { role: '[ADD]', timeline: '[ADD]', team: '[ADD]', domain: '[ADD]', tools: ['[ADD]'] },
    sections: [],
    placeholder: true,
  },
  {
    slug: 'project-four',
    title: 'Project name [ADD]',
    summary: '[ADD one-line summary]',
    description: '[ADD two lines: who it was for, and what changed.]',
    categories: ['Website', 'Real estate', 'UI design'],
    cover: { src: cover2, alt: 'Abstract cover: interlocking blocks on a grid [ADD real cover]', fit: 'cover', tone: 'paper' },
    meta: { role: '[ADD]', timeline: '[ADD]', team: '[ADD]', domain: '[ADD]', tools: ['[ADD]'] },
    sections: [],
    placeholder: true,
  },
  {
    slug: 'project-five',
    title: 'Project name [ADD]',
    summary: '[ADD one-line summary]',
    description: '[ADD two lines: who it was for, and what changed.]',
    categories: ['Design system', 'UI design', 'B2B'],
    cover: { src: cover1, alt: 'Abstract cover: a square-Kufic letterform of bars and squares [ADD real cover]', fit: 'cover', tone: 'accent' },
    meta: { role: '[ADD]', timeline: '[ADD]', team: '[ADD]', domain: '[ADD]', tools: ['[ADD]'] },
    sections: [],
    placeholder: true,
  },
  {
    slug: 'project-six',
    title: 'Project name [ADD]',
    summary: '[ADD one-line summary]',
    description: '[ADD two lines: who it was for, and what changed.]',
    categories: ['Service design', 'UX research', 'Healthcare'],
    cover: { src: cover5, alt: 'Abstract cover: four squares orbiting a centre [ADD real cover]', fit: 'cover', tone: 'ink' },
    meta: { role: '[ADD]', timeline: '[ADD]', team: '[ADD]', domain: '[ADD]', tools: ['[ADD]'] },
    sections: [],
    placeholder: true,
  },
];

/** Filter row: every category used by at least one project, in first-seen order. */
export const projectCategories: string[] = [...new Set(projects.flatMap((p) => p.categories))];

export const getProject = (slug: string): Project | undefined => projects.find((p) => p.slug === slug);

/** The next projects after this one, wrapping around. */
export function getOtherProjects(slug: string, count = 2): Project[] {
  const i = projects.findIndex((p) => p.slug === slug);
  const rest = [...projects.slice(i + 1), ...projects.slice(0, Math.max(i, 0))];
  return rest.slice(0, count);
}
