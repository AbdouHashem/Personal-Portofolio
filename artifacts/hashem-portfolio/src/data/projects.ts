import type { Project } from './project-types';
import insutechHero from '@/assets/insutech/cover-laptop.webp';
import insutechTemplates from '@/assets/insutech/page-templates.webp';
import insutechRepository from '@/assets/insutech/content-repository.webp';
import insutechCurrentWebsite from '@/assets/insutech/current-website.webp';
import uiNavigation from '@/assets/insutech/ui-navigation.webp';
import uiProducts from '@/assets/insutech/ui-products.webp';
import uiProductPage from '@/assets/insutech/ui-product-page.webp';
import uiDownloads from '@/assets/insutech/ui-downloads.webp';
import uiProjects from '@/assets/insutech/ui-projects.webp';
import logoIsomat from '@/assets/insutech/competitors/isomat.webp';
import logoTechnobit from '@/assets/insutech/competitors/technobit.webp';
import logoMapei from '@/assets/insutech/competitors/mapei.webp';
import logoAfico from '@/assets/insutech/competitors/afico.webp';
import logoRockal from '@/assets/insutech/competitors/rockal.webp';
import logoChemaFoam from '@/assets/insutech/competitors/chema-foam.webp';
import placeholderCover from '@/assets/covers/placeholder.svg';

/**
 * To add a case study, append ONE object to this array. Nothing else changes:
 * the card, the filters, the /work/:slug page and "Other projects" all derive from it.
 * Guide: docs/AUTHORING-PROJECTS.md
 */
export const projects: Project[] = [
  {
    slug: 'insutech-website-revamping',
    title: 'Insutech Website Revamping',
    caseStudy: {
      kicker: '',
      title: 'How I made a 92-product catalogue easy to navigate',
      subtitle: "I rebuilt Insutech’s information architecture around business lines, products and solutions, working with stakeholders and the client’s team.",
      hideCover: true,
      hideTools: true,
      hideSectionLines: true,
    },
    summary: 'Rebuilding a manufacturer’s website around how its buyers actually look for products.',
    description: 'How I made a 92-product catalogue easy to navigate',
    categories: ['Website', 'Information architecture', 'B2B'],
    cover: {
      src: insutechHero,
      alt: 'The redesigned Insutech homepage on a laptop: export-ready hero, main navigation and certification badges',
      fit: 'cover',
      tone: 'ink',
    },
    quickLook: {
      images: [
        { src: uiNavigation, alt: 'Insutech homepage with the product navigation open: business lines and products grouped in a mega menu', caption: 'Navigation, products grouped by business line' },
        { src: uiProducts, alt: 'Waterproofing products page with product line tabs, filter chips and product cards', caption: 'Products, filtered by product line' },
        { src: uiProductPage, alt: 'Product page for InsuSoul with tags, enquiry and data sheet actions, an exploded layer diagram and product overview', caption: 'Product page' },
        { src: uiDownloads, alt: 'Download Center with document type tabs, business line filters and brochures, data sheets and tutorials', caption: 'Download Center' },
        { src: uiProjects, alt: 'Latest Projects page with sector and solution filters and project cards', caption: 'Projects, filtered by sector and solution' },
      ],
    },
    meta: {
      company: 'Webkeyz',
      role: 'UX Designer',
      timeline: '2026',
      domain: 'Manufacturing',
      tools: ['Google Sheets', 'Figma'],
    },
    sections: [
      {
        id: 'context',
        label: 'The context',
        question: 'Insutech: a growing range, an outgrown website',
        intro: 'Insutech manufactures and exports insulation and construction materials and foam packaging. Its range grew into several business lines, each with its own audience.',
        blocks: [
          {
            type: 'numbers',
            items: [
              { value: '92', label: 'Products' },
              { value: '60', label: 'Solutions' },
              { value: '40', label: 'Projects' },
            ],
          },
          { type: 'heading', text: 'Two main business lines' },
          {
            type: 'cards',
            columns: 2,
            items: [
              { title: 'Construction Materials', text: 'Thermal insulation, waterproofing, Cladeco, Backer Boards and EPS Blocks.' },
              { title: 'Foam Packaging', text: 'Boxes and packaging.' },
            ],
          },
        ],
      },
      {
        id: 'problem',
        label: 'The problem',
        question: 'An outdated site that made a large catalogue hard to explore',
        intro: '92 products, 60 solutions and 40 projects competed for attention, while five different audiences had to use the same navigation.',
        blocks: [
          {
            type: 'cards',
            ordered: true,
            columns: 2,
            items: [
              { title: 'Outdated', text: 'The look and structure no longer matched the size of Insutech.' },
              { title: 'Too much to show', text: '92 products, 60 solutions and 40 projects competing on the same pages, across different business lines.' },
              { title: 'Too many audiences', text: 'Five very different personas, from procurement officers to site engineers, all had to share one menu.' },
              { title: 'Hard to discover', text: 'Information architecture and navigation grouped things by product, so users had to learn the structure before they could find anything.' },
            ],
          },
        ],
      },
      {
        id: 'old-ia',
        label: 'The old IA',
        question: 'Products were mixed together and Foam Packaging was buried',
        intro: 'The old site grouped Construction Materials, Foam Packaging and Decorations beneath Products. Applications formed a separate branch, leaving visitors to work out which route matched their needs.',
        blocks: [
          {
            type: 'tree',
            label: 'Old Insutech site map',
            interactive: true,
            openFirstLevel: true,
            root: {
              label: 'Old website',
              children: [
                {
                  label: 'Products',
                  children: [
                    { label: 'Construction Materials' },
                    { label: 'Foam Packaging' },
                    { label: 'Decorations' },
                  ],
                },
                {
                  label: 'Applications',
                  children: [
                    { label: 'Waterproofing Systems' },
                    { label: 'Construction Applications' },
                    { label: 'Thermal Insulation' },
                  ],
                },
                { label: 'Projects' },
              ],
            },
            caption: 'The previous structure: three groups under Products, a separate Applications branch and a Projects page.',
          },
          {
            type: 'image',
            tone: 'ink',
            image: {
              src: insutechCurrentWebsite,
              width: 1511,
              height: 881,
              alt: 'Insutech website displayed on a laptop, with the Products menu open to Foam Packaging and highlighted in orange',
              caption: 'Insutech’s website and product navigation',
            },
          },
        ],
      },
      {
        id: 'process',
        label: 'The process',
        question: 'From interviews to IA to a complete system',
        intro: 'The client reviewed the work throughout, and the feedback was very positive.',
        blocks: [
          {
            type: 'cards',
            ordered: true,
            items: [
              {
                title: 'Stakeholder interviews',
                text: 'Business lines, customer types, content and the site’s role in enquiries.',
              },
              {
                title: 'Content audit',
                text: 'Reviewed the existing site, its content and its structure.',
              },
              {
                title: 'Competitor analysis',
                text: 'Compared how six competitors name and structure their products and organise their information architecture.',
                logos: [
                  { name: 'Isomat', src: logoIsomat },
                  { name: 'Techno bit', src: logoTechnobit },
                  { name: 'Mapei', src: logoMapei },
                  { name: 'Afico', src: logoAfico },
                  { name: 'Rockal', src: logoRockal },
                  { name: 'Chema Foam', src: logoChemaFoam },
                ],
              },
              {
                title: 'Content repository',
                text: 'One shared Google Sheet mapped the sitemap and content. The client reviewed and tracked progress in it.',
                image: {
                  src: insutechRepository,
                  alt: 'Google Sheet content repository listing business line, product line, category, subcategory, product and the status of each page’s content',
                  caption: 'The shared content repository',
                },
              },
              {
                title: 'Building new IA around business lines',
                text: 'The site now starts from two business lines. Each persona finds what it needs faster, and Foam Packaging, with its own persona, finally has a clear path.',
                tree: {
                  label: 'New business-line entry points',
                  root: {
                    label: 'Insutech',
                    children: [{ label: 'Construction Materials' }, { label: 'Foam Packaging' }],
                  },
                  caption: 'Two clear starting points for different audiences.',
                },
              },
              {
                title: 'Page template building blocks',
                text: '40 page sections that templates share, so one system fits 12 categories.',
                stats: [
                  { value: '40', label: 'Reusable page sections' },
                  { value: '12', label: 'Categories they fit' },
                ],
                image: {
                  src: insutechTemplates,
                  alt: 'Blueprint showing reusable page sections assembled into templates under the Insutech, Construction Materials and Foam Packaging hierarchy',
                  caption: 'Reusable sections assembled into page templates',
                },
              },
            ],
          },
        ],
      },
      {
        id: 'solution',
        label: 'The solution explained',
        question: 'One tree, with only the levels each product needs',
        intro: 'Every product follows a clear path from its business line. Category and subcategory appear only when a product line needs them.',
        blocks: [
          {
            type: 'path',
            items: [
              { label: 'Business line' },
              { label: 'Product line' },
              { label: 'Category', optional: true },
              { label: 'Subcategory', optional: true },
              { label: 'Products' },
            ],
            caption: 'Every product line has a business line, a product line and products. Category and subcategory appear only when a product line needs them.',
          },
          {
            type: 'tree',
            label: 'New product hierarchy with optional category levels',
            interactive: true,
            openFirstLevel: true,
            root: {
              label: 'Insutech',
              children: [
                { label: 'Building Materials', children: [
{ label: 'Thermal Insulation', children: [{ label: 'XPS Sheets · Category', children: [{ label: 'Insu Foam' }, { label: 'Iso Foam' }, { label: 'Blue Foam' }] }, { label: 'EPS Sheets · Category', children: [{ label: 'EPS 14 kg/m³' }, { label: 'EPS 17 kg/m³' }, { label: 'EPS 20 kg/m³' }, { label: 'EPS 25 kg/m³' }, { label: 'EPS 30 kg/m³' }, { label: 'EPS 35 kg/m³' }] }] },
{ label: 'Waterproofing', children: [{ label: 'Bitumen Membrane · Category', children: [{ label: 'APP · Subcategory', children: [{ label: 'Lux' }, { label: 'Bitumax' }, { label: 'InsuSol' }, { label: 'InsuGrand' }, { label: 'InsuFort' }, { label: 'InsuExtra' }, { label: 'InsuUltra' }, { label: 'InsuLight' }] }, { label: 'SBS · Subcategory', children: [{ label: 'InsuMeric' }, { label: 'InsuStretch' }, { label: 'InsuBend' }, { label: 'InsuPoly' }, { label: 'InsuPro' }, { label: 'InsuPrene' }, { label: 'InsuPrene H' }] }, { label: 'Self Adhesive (SBS) · Subcategory', children: [{ label: 'Insustick' }, { label: 'Insustick Plus' }, { label: 'Insustick Pro' }] }, { label: 'Anti Root · Subcategory', children: [{ label: 'Anti Root APP' }, { label: 'Anti Root SBS' }] }] }, { label: 'Bituminous Emulsion · Category', children: [{ label: 'Insuguard · Subcategory', children: [{ label: 'Insuguard Rubber Base' }, { label: 'Insuguard Water Base' }] }, { label: 'Insucoat · Subcategory', children: [{ label: 'Insucoat Rubber Base' }, { label: 'Insucoat Water Base' }] }, { label: 'Insuprime · Subcategory', children: [{ label: 'Insuprime Solvent Base' }] }, { label: 'Insuseal · Subcategory', children: [{ label: 'Insuseal' }] }] }, { label: 'Single Ply Membrane · Category', children: [{ label: 'PVC · Subcategory', children: [{ label: 'BAT for basements (1.5 mm – 3.2 mm)' }, { label: 'SE for ponds and lakes (1.5 / 1.8 / 2 mm)' }] }, { label: 'TPO/FPO · Subcategory', children: [{ label: 'TPO/FPO roofing (1.5 mm – 3.2 mm)' }] }] }, { label: 'Bitumen Protection Boards · Category', children: [{ label: 'Insuboard Protection Board' }, { label: 'Insuboard Double Protection Board' }] }] },
{ label: 'Cladeco', children: [{ label: 'Facade Cladding · Category', children: [{ label: 'Cladeco Facades' }] }, { label: 'Decorative Elements · Category', children: [{ label: 'Cladeco Elements' }] }] },
{ label: 'Backer Boards', children: [{ label: 'Tile Backer Boards · Category', children: [{ label: 'Insutile® · Subcategory', children: [{ label: 'Insutile® Build Board' }, { label: 'Superboard' }, { label: 'Soundboard' }, { label: 'Slopeboard' }, { label: 'Bathtub Board' }, { label: 'Insutile® Flexboard' }, { label: 'Toilet Boards' }, { label: 'Insutile® Angle Board' }, { label: 'Waterproof Mortar' }, { label: 'Board Adhesive' }, { label: 'Shower Trays/Shelves' }, { label: 'Insutile® Shower Underlay' }, { label: 'Shower Niches' }] }] }, { label: 'Insulation · Category', children: [{ label: 'Roof Insulation · Subcategory', children: [{ label: 'Thermo Roof Board' }] }, { label: 'Wall Insulation · Subcategory', children: [{ label: 'Thermo Wall Board' }] }, { label: 'Underfloor Heating Insulation · Subcategory', children: [{ label: 'Underfloor Board' }] }] }] },
{ label: 'EPS Blocks', children: [{ label: 'InsuBlock (14 kg/m³)' }, { label: 'InsuBlock (17 kg/m³)' }, { label: 'InsuBlock (20 kg/m³)' }, { label: 'InsuBlock (25 kg/m³)' }, { label: 'InsuBlock (30 kg/m³)' }, { label: 'InsuBlock (35 kg/m³)' }, { label: 'Hourdi Block' }] },
{ label: 'Interior Finishing', children: [{ label: 'Solid Surface Materials' }, { label: 'Compact HPL' }] },
] },
{ label: 'Foam Packaging', children: [
                  { label: 'Home Appliances', children: [{ label: 'Home Appliance Packaging' }, { label: 'Interior Insulation for Home Appliances' }, { label: 'Electronics Packaging' }] },
                  { label: 'Medical/Health', children: [{ label: 'Pharmaceutical Packaging' }, { label: 'Medical Equipment Packaging' }, { label: 'Medical Coolers and Ice Boxes' }] },
                  { label: 'F and B Solutions', children: [{ label: 'Ice Cream' }, { label: 'Fish Boxes' }, { label: 'Cold Chain Shipping Boxes' }] },
                  { label: 'Agriculture', children: [{ label: 'Seedling Trays' }, { label: 'Fruit/Vegetable Packaging' }, { label: 'Beads for Soil Lightening' }, { label: 'EPS Floatation Devices (Aquaculture & Irrigation)' }] },
                  { label: 'Automotive', children: [{ label: 'EPS Automotive Molds' }, { label: 'EPP Automotive Molds' }, { label: 'EPS Sheets for Automotive Components' }] },
                  { label: 'Furniture', children: [{ label: 'Beads for Furniture Filling' }, { label: 'Packaging for Lighting Systems' }, { label: 'Silverware/Glassware packaging' }, { label: 'Fragile Packaging' }, { label: 'Toilet Box' }] },
                  { label: 'Manufacturing', children: [{ label: 'Cold Storage Equipment' }, { label: 'Insulated Metal Panels' }, { label: 'Sectional Garage Doors' }] },
                  { label: 'Custom Packaging', children: [{ label: 'Custom EPS Packaging for All Needs' }] },
                ] },
              ],
            },
            caption: 'Select a business line to open its product lines, then a product line to see its products. Waterproofing and Backer Boards use both optional levels, Thermal Insulation and Cladeco need only a category, and EPS Blocks and Interior Finishing lead straight to products.',
          },
          { type: 'fullBleed', tone: 'charcoal', image: { src: uiNavigation, width: 1600, height: 1000, alt: 'The new Insutech products mega menu on a laptop: business lines open into product lines and their products', caption: 'The new products mega menu' } },
        ],
      },
      {
        id: 'impact',
        label: 'The impact',
        question: 'The structure went live',
        intro: 'It was carried into the live website. The client later changed the visual design and animations.',
        blocks: [
          {
            type: 'cards',
            items: [
              { title: 'Went live', text: 'Business lines, IA, sitemap, discovery, templates, filters and navigation.' },
              { title: 'Visuals evolved', text: 'The live look differs from the original designs.' },
              { title: 'Expected impact', text: 'Clearer entry points and a structure that grows with the catalogue.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'No post-launch metrics are reported in this case study. The next measures to track are enquiries, filter use and time to find a product.',
          },
          { type: 'paragraph', text: 'Insutech · Website Revamping · 2026' },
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
    cover: { src: placeholderCover, alt: 'Project cover placeholder', fit: 'cover', tone: 'surface' },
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
    cover: { src: placeholderCover, alt: 'Project cover placeholder', fit: 'cover', tone: 'surface' },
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
    cover: { src: placeholderCover, alt: 'Project cover placeholder', fit: 'cover', tone: 'surface' },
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
    cover: { src: placeholderCover, alt: 'Project cover placeholder', fit: 'cover', tone: 'surface' },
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
    cover: { src: placeholderCover, alt: 'Project cover placeholder', fit: 'cover', tone: 'surface' },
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
