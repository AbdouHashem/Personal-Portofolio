import gallery_login from '@/assets/raseed/gallery/login.webp';
import gallery_password from '@/assets/raseed/gallery/password.webp';
import gallery_attendance from '@/assets/raseed/gallery/attendance.webp';
import gallery_history from '@/assets/raseed/gallery/history.webp';
import gallery_submit from '@/assets/raseed/gallery/submit.webp';
import gallery_requests from '@/assets/raseed/gallery/requests.webp';
import gallery_settings from '@/assets/raseed/gallery/settings.webp';
import rasdSlot3 from '@/assets/raseed/slots/release.svg';
import rasdSlot2 from '@/assets/raseed/slots/comparison.svg';
import rasdResearchPlan from '@/assets/raseed/research-plan.webp';
import rasdOriginalApp from '@/assets/raseed/original-app.webp';
import type { Project } from './project-types';
import insutechHero from '@/assets/insutech/cover-laptop.webp';
import insutechTemplates from '@/assets/insutech/page-templates.webp';
import insutechRepository from '@/assets/insutech/content-repository.webp';
import insutechCurrentWebsite from '@/assets/insutech/current-website.webp';
import businessConstruction from '@/assets/insutech/business-construction.webp';
import businessPackaging from '@/assets/insutech/business-packaging.webp';
import insutechOldHomepage from '@/assets/insutech/old-homepage.webp';
import compareBefore from '@/assets/insutech/compare-before.webp';
import compareAfter from '@/assets/insutech/compare-after.webp';
import scaleBefore from '@/assets/insutech/scale-before.webp';
import scaleAfter from '@/assets/insutech/scale-after.webp';
import leadFlow from '@/assets/insutech/lead-flow.webp';
import uiNavigation from '@/assets/insutech/ui-navigation.webp';
import levels0 from '@/assets/insutech/levels-0.webp';
import levels1 from '@/assets/insutech/levels-1.webp';
import levels2 from '@/assets/insutech/levels-2.webp';
import uiNavigationHero from '@/assets/insutech/business-menus.webp';
import uiProducts from '@/assets/insutech/ui-products.webp';
import uiProductPage from '@/assets/insutech/ui-product-page.webp';
import uiDownloads from '@/assets/insutech/ui-downloads.webp';
import uiProjects from '@/assets/insutech/ui-projects.webp';
import personaDan from '@/assets/insutech/persona-dan.webp';
import personaNour from '@/assets/insutech/persona-nour.webp';
import personaOmar from '@/assets/insutech/persona-omar.webp';
import personaKarim from '@/assets/insutech/persona-karim.webp';
import logoIsomat from '@/assets/insutech/competitors/isomat.webp';
import logoTechnobit from '@/assets/insutech/competitors/technobit.webp';
import logoMapei from '@/assets/insutech/competitors/mapei.webp';
import logoAfico from '@/assets/insutech/competitors/afico.webp';
import logoRockal from '@/assets/insutech/competitors/rockal.webp';
import logoChemaFoam from '@/assets/insutech/competitors/chema-foam.webp';
import raseedCover from '@/assets/raseed/cover-phones.webp';
import raseedLogin from '@/assets/raseed/ui-login.webp';
import raseedLocation from '@/assets/raseed/ui-location.webp';
import rasdStyleGuide from '@/assets/raseed/style-guide.webp';
import placeholderCover from '@/assets/covers/placeholder.svg';

/**
 * To add a case study, append ONE object to this array. Nothing else changes:
 * the card, the filters, the /work/:slug page and "Other projects" all derive from it.
 * Guide: docs/AUTHORING-PROJECTS.md
 */
export const mentorshipProjects: Project[] = [
  { slug: 'bosta-dashboard-redesign-challenge', title: 'Bosta Dashboard Redesign Challenge' },
  { slug: 'domain-design-system', title: 'Domain Design System' },
].map(({ slug, title }): Project => ({
  slug,
  title,
  summary: 'Coming soon',
  description: 'Coming soon',
  categories: [],
  cover: { src: placeholderCover, alt: '', fit: 'cover', tone: 'surface' },
  meta: { role: '', timeline: '', domain: '', tools: [] },
  caseStudy: { kicker: '', title, subtitle: 'Coming soon', hideCover: true },
  sections: [],
  comingSoon: true,
}));

export const projects: Project[] = [
  ...mentorshipProjects,
  {
    slug: 'insutech-website-revamping',
    title: 'Insutech Website Revamping',
    caseStudy: {
      kicker: '',
      title: 'Simplifying Insutech’s complex digital experience',
      subtitle: 'Redesigning Insutech’s website to reflect its industrial scale, serve diverse audiences, and simplify discovery across its business lines.',
      hideCover: true,
      hideTools: true,
      hideSectionLines: true,
    },
    summary: 'Rebuilding a manufacturer’s website around how its buyers actually look for products.',
    description: 'Simplifying Insutech’s complex digital experience',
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
        { src: uiProductPage, alt: 'Product page for InsuSol with tags, enquiry and data sheet actions, an exploded layer diagram and product overview', caption: 'Product page' },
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
        label: 'Context',
        question: 'Insutech: outgrowing its digital presence',
        intro: 'Insutech manufactures and exports insulation, construction materials, and foam packaging. Its website no longer reflected its growing scale, expertise, or diverse audiences.',
        blocks: [
          {
            type: 'numbers',
            items: [
              { value: '92', label: 'Products', text: 'Across multiple business lines.' },
              { value: '60', label: 'Integrated Solutions', text: 'Addressing diverse industry needs and technical challenges.' },
              { value: '40+', label: 'Documented Projects', text: 'Showcasing real-world applications and industry expertise.' },
            ],
          },
          { type: 'heading', text: 'Two main business lines' },
          {
            type: 'cards',
            columns: 2,
            items: [
              { title: 'Construction Materials', text: 'Thermal insulation, waterproofing, Cladeco, Backer Boards and EPS Blocks.', image: { src: businessConstruction, width: 1000, height: 513, alt: 'Construction materials: blue insulation boards, grey backer boards, cladding panels, EPS blocks, waterproofing rolls and foil-faced insulation', caption: '' } },
              { title: 'Foam Packaging', text: 'Boxes and packaging.', image: { src: businessPackaging, width: 1000, height: 538, alt: 'Foam packaging: moulded boxes with lids, protective inserts, corner protectors and trays', caption: '' } },
            ],
          },
        ],
      },
      {
        id: 'role',
        label: 'My role',
        question: 'What I did on the project',
        compact: true,
        intro: 'I was responsible for translating complex business requirements and diverse user needs into a clear, structured digital experience.',
        blocks: [
          {
            type: 'cards',
            plain: true,
            columns: 4,
            contained: true,
            items: [
              { title: 'Research', text: 'Conducted stakeholder interviews, identified key challenges, and analyzed competitors.' },
              { title: 'Concept & IA', text: 'Developed the design concept, created wireframes, and restructured the information architecture.' },
              { title: 'Client Collaboration', text: 'Presented design proposals, gathered client feedback, and refined the designs.' },
              { title: 'Design Handoff', text: 'Delivered UX designs to the UI designer and coordinated with the project manager.' },
            ],
          },
        ],
      },
      {
        id: 'discovery',
        label: 'Discovery',
        question: 'Understanding the business beyond the initial brief',
        intro: 'The project started with input from the sales team, highlighting two key challenges: a complex product portfolio and diverse audience needs.',
        blocks: [
          {
            type: 'image',
            tone: 'ink',
            image: {
              src: insutechOldHomepage,
              width: 1389,
              height: 809,
              alt: 'The previous Insutech homepage on a laptop, with a dark header, a foam packaging banner and an Explore Products section',
              caption: 'The previous website: a dated look and a menu built around the product catalogue.',
            },
          },
          { type: 'heading', text: 'Key findings from the stakeholder interviews' },
          { type: 'paragraph', text: 'I ran structured stakeholder interviews on business goals, brand positioning, audience needs, and website expectations.' },
          {
            type: 'cards',
            columns: 2,
            items: [
              { title: 'Scale was understated', text: 'The old site did not reflect Insutech’s real size, which weakened trust among new international clients.' },
              { title: 'Leads bypassed the website', text: 'Most enquiries came by phone, WhatsApp and social media, not through the website.' },
              { title: 'Diverse audience needs', text: 'Customers wanted different things, from technical documents to purchasing, distribution and export.' },
              { title: 'Hard-to-find content', text: 'A wide range of products, solutions and projects was hard to organise and find.' },
            ],
          },
          { type: 'heading', text: 'Understanding the target audiences' },
          { type: 'paragraph', text: 'Insutech’s team provided four established customer personas, which became the starting point for understanding audience goals and needs.' },
          {
            type: 'personas',
            items: [
              { name: 'Dan Morgan', role: 'International procurement officer', quote: 'Show me certifications, capacity, and product data then we can talk pricing.', wants: 'Proof of export credibility, clear specs and an easy RFQ form.', frustration: 'Unclear export experience and slow replies to enquiries.', image: { src: personaDan, width: 360, height: 360, alt: 'Portrait of Dan Morgan' } },
              { name: 'Eng. Nour Ali', role: 'Consultant engineer', quote: 'If the datasheet doesn’t answer my questions, the brand won’t get specified.', wants: 'Structured technical content and a clean downloads library.', frustration: 'Missing or outdated datasheets and confusing categories.', image: { src: personaNour, width: 360, height: 360, alt: 'Portrait of Eng. Nour Ali' } },
              { name: 'Omar Khatib', role: 'Business developer', quote: 'I’m not just looking for products, I’m looking for a manufacturer I can build a market with.', wants: 'A clear “Become a Distributor” path and partner materials.', frustration: 'No clear pathway and weak export proof.', image: { src: personaOmar, width: 360, height: 360, alt: 'Portrait of Omar Khatib' } },
              { name: 'Karim El-Masry', role: 'Foam packaging buyer, appliance maker', quote: 'I need foam packaging with consistent quality, clear specs, and a supplier that can keep up.', wants: 'Proof of mould capability and quality, and an easy RFQ.', frustration: 'Foam packaging hard to find, with no way to upload drawings.', image: { src: personaKarim, width: 360, height: 360, alt: 'Portrait of Karim El-Masry' } },
            ],
          },
          { type: 'heading', text: 'What six competitors showed' },
          {
            type: 'cards',
            items: [
              {
                title: 'Six competitors reviewed',
                text: 'I reviewed each competitor’s positioning, audience, strengths and weaknesses, then mapped how it names and organises its products. Together they cover Insutech’s thermal, waterproofing and foam lines.',
                logos: [
                  { name: 'Isomat', src: logoIsomat },
                  { name: 'Techno bit', src: logoTechnobit },
                  { name: 'Mapei', src: logoMapei },
                  { name: 'Afico', src: logoAfico },
                  { name: 'Rockal', src: logoRockal },
                  { name: 'Chema Foam', src: logoChemaFoam },
                ],
              },
            ],
          },
          {
            type: 'table',
            caption: 'Competitor review: what each does well, and where it falls short',
            columns: ['Competitor', 'Does well', 'Falls short'],
            rows: [
              ['Isomat (Greece)', 'Solutions-first structure that fits consultants, datasheet-driven product pages, certified products, many languages', 'Outdated design, limited contact channels'],
              ['Techno bit (Egypt)', 'Measurable trust stats, prominent repeated forms, floating WhatsApp button', 'Dense pages, English only, complex product filters, sign-up needed to download'],
              ['Mapei (Italy)', 'Best-in-class tools and downloads hub with filters, separate technical specifications, mobile app', 'Depth overwhelms without persona guidance, contact hidden in the side menu'],
              ['Afico (KSA)', 'Focused identity, clean insulation-specific structure, modern design', 'English only, contact by email only'],
              ['Rockal (Egypt)', 'Modern design, English and Arabic, clear site map, contact by WhatsApp or form', 'Few success records shown'],
              ['Chema Foam (Egypt)', 'Strong “since 1987” credibility, clear EPS and XPS offer', 'Export trust signals not clearly visible'],
            ],
          },
          {
            type: 'list',
            columns: 2,
            label: 'Key takeaways',
            items: ['Technical documents build trust', 'Limited contact channels', 'Opportunity to showcase export credibility', 'Limited competition in foam packaging'],
          },
          { type: 'heading', text: 'How the findings shaped our decisions' },
          {
            type: 'cards',
            columns: 2,
            items: [
              { title: 'Prove scale early', text: 'Highlight Insutech’s heritage, manufacturing capabilities, international reach, and proven experience to establish credibility early in the user journey.' },
              { title: 'Enable targeted lead generation', text: 'Create dedicated conversion paths and direct communication channels tailored to different business opportunities, capturing relevant information to support lead qualification and follow-up.' },
              { title: 'Design around diverse audience needs', text: 'Tailor content and user journeys to different personas, addressing their technical, commercial, and informational needs across different devices and contexts of use.' },
              { title: 'Simplify content discovery', text: 'Establish clear paths for each business line and structure products, solutions, projects, and technical resources within an intuitive information architecture.' },
            ],
          },
        ],
      },
      {
        id: 'old-ia',
        label: 'Audit',
        question: 'One offering, two navigation paths',
        intro: 'My audit found two overlapping structures, by material and by application, that confused visitors and understated Foam Packaging as a business line.',
        blocks: [
          {
            type: 'tree',
            label: 'Old Insutech site map',
            interactive: true,
            openFirstLevel: true,
            root: {
              label: 'Old IA',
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
            caption: 'Products were grouped by material type, while Applications grouped the same offering by purpose.',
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
        label: 'Execution',
        question: 'From findings to a working system',
        intro: 'The research set the direction. I then built the system in three steps, and the client reviewed each one. Their feedback was very positive.',
        blocks: [
          {
            type: 'cards',
            ordered: true,
            items: [
              {
                title: 'Content repository',
                text: 'I proposed one shared Google Sheet with the client to document every product on the website and the whole information architecture. The client reviewed and tracked progress in it.',
                image: {
                  src: insutechRepository,
                  alt: 'Google Sheet content repository listing business line, product line, category, subcategory, product and the status of each page’s content',
                  caption: 'The shared content repository',
                },
              },
              {
                title: 'Building new IA around business lines',
                text: 'The new IA gives each business line a dedicated entry point, making navigation easier for different audiences. Applications became Solutions, reflecting how technical expertise and products work together to solve customer problems.',
                tree: {
                  label: 'New top-level structure',
                  root: {
                    label: 'Updated IA',
                    children: [{ label: 'Construction Materials' }, { label: 'Foam Packaging' }, { label: 'Solutions' }, { label: 'Projects' }],
                  },
                  caption: 'Two business lines, with Solutions and Projects alongside them.',
                },
              },
              {
                title: 'Page template building blocks',
                text: 'I proposed building the product page template from reusable blocks, then assembling templates from them: 40 page sections shared across 7 templates, so one system covers every product category.',
                stats: [
                  { value: '40', label: 'Reusable page sections' },
                  { value: '7', label: 'Product page templates' },
                ],
                image: {
                  src: insutechTemplates,
                  alt: 'Diagram of reusable page sections assembled into product page templates: 40 page sections and 7 templates in a modular template system',
                  caption: 'Reusable sections assembled into page templates',
                },
              },
            ],
          },
        ],
      },
      {
        id: 'solution',
        label: 'Solution',
        question: 'One structure, flexible hierarchy',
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
              label: 'Updated IA',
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
                { label: 'Solutions', children: [
                  { label: 'Waterproofing', children: [
                    { label: 'Bitumen Membrane/Emulsion', children: [{ label: 'Roofs' }, { label: 'Basement/Foundations' }, { label: 'Wet Areas/Bathrooms' }, { label: 'Construction' }] },
                    { label: 'PVC', children: [{ label: 'Roofs' }, { label: 'Infrastructure' }, { label: 'Water Structures' }] },
                  ] },
                  { label: 'Backer Boards', children: [
                    { label: 'Wet Areas', children: [{ label: 'Bathrooms/Toilets' }, { label: 'Shower Systems' }, { label: 'Bathtubs' }, { label: 'Pipe Boxing' }, { label: 'Shower Trays/Boxes/Niches' }, { label: 'Sink Boxes' }, { label: 'Spas/Saunas/Wellness areas' }, { label: 'Kitchens and Laundry Areas' }] },
                    { label: 'Tile Backing', children: [{ label: 'Wall Tiles' }, { label: 'Floor Tiles' }] },
                    { label: 'Partitions and Lightweight Construction', children: [{ label: 'Toilet Partitions' }, { label: 'Shower Partitions' }, { label: 'Locker Partitions' }, { label: 'Spa and Wellness Walls' }, { label: 'Curved Walls' }] },
                    { label: 'Underfloor Heating', children: [{ label: 'Underfloor Heating Systems' }] },
                    { label: 'Renovation Projects', children: [{ label: 'Renovation/Refurbishment Projects' }] },
                  ] },
                  { label: 'EPS Construction Solutions', children: [{ label: 'Void Filling' }, { label: 'Lightweight Concrete' }, { label: 'Floor Raising' }, { label: 'Geofoam and Landscaping' }, { label: 'Pontoons and Buoys' }, { label: 'Geo Foam Roadwork (Culverts, Highways, etc.)' }, { label: 'ICF' }, { label: 'EIFS System' }] },
                  { label: 'Thermal Insulation', children: [{ label: 'External Wall Insulation' }, { label: 'Cavity/Internal Wall Insulation' }, { label: 'Floor Insulation' }, { label: 'Roof Insulation' }, { label: 'Foundations Insulation' }, { label: 'Building Envelope' }] },
                ] },
                { label: 'Projects' },
              ],
            },
            caption: 'Business lines hold the products. Solutions, renamed from Applications, follows the same tree, and Projects stays as it was.',
          },
          { type: 'heading', text: 'Putting the decisions into practice' },
          {
            type: 'decisions',
            items: [
              {
                title: 'Proof of scale',
                problem: 'The product-focused homepage failed to communicate Insutech’s scale and expertise.',
                decision: 'Showcase certifications, global reach, experience, and key business figures early.',
                why: 'Build credibility with international buyers before they explore the catalogue.',
                compare: {
                  before: { src: scaleBefore, width: 1440, height: 810, alt: 'The old Insutech homepage opening with a Foam Packaging slide' },
                  after: { src: scaleAfter, width: 1440, height: 810, alt: 'The new Insutech homepage with certification badges and key numbers: 105+ countries, 38+ years, 5+ sites, 500+ projects' },
                  notes: [
                    { side: 'before', x: 46, y: 39, title: 'One product, no company proof' },
                    { side: 'after', x: 56, y: 29, title: 'Certifications up front' },
                    { side: 'after', x: 70, y: 66, title: 'Scale in four numbers' },
                  ],
                },
                tone: 'charcoal',
              },
              {
                title: 'Business lines',
                problem: 'Different audiences with different goals had to share one menu grouped by product.',
                decision: 'Build the navigation around business lines instead of products.',
                why: 'Each audience finds its own path from the first click, without learning the structure first.',
                image: { src: uiNavigationHero, width: 1469, height: 949, alt: 'The new navigation: Building Materials and Foam Packaging each open their own menu of product lines', caption: 'Each business line opens its own menu' },
                tone: 'charcoal',
              },
              {
                title: 'Mega menu',
                problem: 'The old navigation hid the catalogue, so users had to learn it before finding anything.',
                decision: 'Show business lines, product lines and products together in one mega menu.',
                why: 'Users see what exists before they commit to a click.',
                compare: {
                  before: { src: compareBefore, width: 1370, height: 800, alt: 'Laptop showing the old Insutech homepage with a nested dropdown list under Products' },
                  after: { src: compareAfter, width: 1370, height: 800, alt: 'Laptop showing the new Insutech homepage with the mega menu open' },
                  notes: [
                    { side: 'before', x: 41, y: 30, title: 'Unclear dropdown', text: 'A nested dropdown list made it hard to see what the catalogue held.' },
                    { side: 'after', x: 60, y: 46, title: 'Clearer entry point', text: 'Business lines, product lines and products sit together in one mega menu, so visitors see what exists before they click.' },
                  ],
                },
                tone: 'charcoal',
              },
              {
                title: 'Dynamic filtering',
                problem: 'Some product lines had categories and subcategories, others had neither.',
                decision: 'Introduce dynamic filtering with zero, one, or two levels based on each product line’s structure.',
                why: 'Keep browsing simple, reuse UI components, and manage classification from the dashboard.',
                levels: [
                  { label: 'No filter', image: { src: levels0, width: 1370, height: 800, alt: 'Laptop showing the EPS Blocks page: the products are listed directly, with no filter', caption: 'EPS Blocks: a short line shows its products directly' } },
                  { label: 'One level', image: { src: levels1, width: 1370, height: 800, alt: 'Laptop showing the Thermal Insulation page with one row of filter tabs: All, XPS Sheets and EPS Sheets', caption: 'Thermal Insulation: one row of filters' } },
                  { label: 'Two levels', image: { src: levels2, width: 1370, height: 800, alt: 'Laptop showing the Waterproofing page with two rows of filters: product type tabs and a row of sub-type chips', caption: 'Waterproofing: product types, then sub-types' } },
                ],
                tone: 'charcoal',
              },
              {
                title: 'Lead generation',
                problem: 'Most enquiries came through external channels, leaving the website underutilized.',
                decision: 'Introduce contextual CTAs and dedicated forms connected to Zoho CRM.',
                why: 'Capture qualified leads and direct each enquiry to the relevant specialist.',
                image: { src: leadFlow, width: 1487, height: 1058, alt: 'Lead generation flow: four contextual calls to action lead to four dedicated forms, which feed Zoho CRM and then the relevant specialist', caption: 'From call to action to specialist' },
                tone: 'blend',
              },
            ],
          },
        ],
      },
      {
        id: 'impact',
        label: 'Outcome & Reflections',
        question: 'A scalable foundation for growth',
        intro: 'The redesigned information architecture, navigation, reusable templates, and dynamic filtering were implemented on the live website, creating a scalable foundation for Insutech’s growing catalogue.',
        blocks: [
          { type: 'heading', text: 'Design trade-offs' },
          {
            type: 'cards',
            plain: true,
            columns: 2,
            contained: true,
            items: [
              { title: 'Business-line architecture', text: 'Organizing navigation around business lines created clearer entry points for different audiences, but potentially added extra steps for users seeking specific products.' },
              { title: 'Products & Solutions', text: 'Separating products and solutions supported different user intentions, but increased the need for contextual links between them.' },
              { title: 'Reusable templates', text: 'Creating multiple templates accommodated diverse content requirements but introduced additional development and maintenance effort, minimized through reusable components.' },
              { title: 'Dynamic filtering', text: 'Adapting filters to each product line simplified browsing but introduced additional implementation complexity and taxonomy management requirements.' },
            ],
          },
          { type: 'heading', text: 'What I’d do differently' },
          {
            type: 'cards',
            plain: true,
            columns: 3,
            contained: true,
            items: [
              { title: 'Earlier user validation', text: 'Validate the information architecture through card sorting, tree testing, and task-based testing.' },
              { title: 'Success metrics', text: 'Define measurable success criteria before launch, focusing on navigation, product discovery, and enquiry conversion.' },
              { title: 'Product search', text: 'Direct product search was proposed but deferred due to database limitations and the current project scope.' },
            ],
          },
          { type: 'callout', label: 'Key takeaway', text: 'Complexity doesn’t need to be removed. It needs to be organized around meaningful user journeys.' },
          // Hidden for now, restore when needed:
          // { type: 'callout', compact: true, label: 'Read with care', text: 'No post-launch metrics are reported here, and the client later changed the visual design and animations, so the live site looks different from these designs.' },
          // { type: 'paragraph', text: 'Insutech · Website Revamping · 2026' },
        ],
      },
    ],
  },
  {
    slug: 'raseed-attendance-app-redesign',
    title: 'Rasd Attendance App Redesign',
    caseStudy: {
      kicker: '',
      title: 'Redesigning Rasd Attendance to address everyday usability challenges',
      subtitle: 'Employee feedback, customer complaints and Saudi design standards shaped the redesign.',
      hideCover: true,
      hideTools: true,
      hideSectionLines: true,
    },
    quickLook: {
      label: 'The redesign at a glance',
      images: [
        { src: gallery_login, width: 1440, height: 1024, alt: 'Rasd welcome screen, unified login and Nafath verification', caption: 'Signing in with Rasd or Nafath' },
        { src: gallery_password, width: 1440, height: 1024, alt: 'Password recovery, verification code and password rules', caption: 'Recovering an account and setting a new password' },
        { src: gallery_attendance, width: 1440, height: 1024, alt: 'Home screen showing check-in, presence confirmation and check-out', caption: 'Checking in, confirming presence and checking out' },
        { src: gallery_history, width: 1440, height: 1024, alt: 'Empty and completed daily attendance records alongside alerts', caption: 'Attendance history and notifications' },
        { src: gallery_submit, width: 1440, height: 1024, alt: 'Request categories, form fields and submission confirmation', caption: 'Submitting a new request' },
        { src: gallery_requests, width: 1440, height: 1024, alt: 'Incoming and outgoing requests with approval status', caption: 'Reviewing requests and tracking approvals' },
        { src: gallery_settings, width: 1440, height: 1024, alt: 'Account menu, weekly hours and notification settings', caption: 'Work schedules and attendance reminders' },
      ],
    },
    summary: 'Redesigning a mobile attendance app for a Saudi software company, guided by user feedback.',
    description: 'Redesigning Rasd Attendance to address everyday usability challenges',
    categories: ['Mobile app', 'UX research', 'HR tech'],
    cover: { src: raseedCover, alt: 'Three Rasd app screens: home, attendance log and new request', fit: 'cover', tone: 'charcoal' },
    meta: {
      company: 'WOSS',
      role: 'UI/UX Designer',
      timeline: '2025',
      domain: 'HR&attendance',
      tools: ['Figma', 'Google Forms'],
    },
    sections: [
      {
        id: 'context',
        label: 'Context',
        question: 'An established product with evolving needs',
        intro: 'Rasd Attendance by WOSS lets employees in Saudi Arabia clock in by phone instead of using fingerprint scanners. We redesigned the app to meet changing customer needs and stay competitive.',
        blocks: [
          { type: 'image', image: { src: rasdOriginalApp, width: 1600, height: 740, alt: 'Original Rasd screens showing onboarding, sign-in, daily attendance, request types and a request form' }, tone: 'surface' },
          { type: 'heading', text: 'What triggered the redesign?' },
          { type: 'cards', columns: 3, items: [
            { title: 'An outdated interface', text: 'The existing visual design needed an update, and there was no established design system to maintain consistency across the app.' },
            { title: 'Customer complaints', text: 'Our operations team reported usability issues, particularly around loading states and the lack of feedback during certain actions.' },
            { title: 'Saudi design standards', text: 'WOSS aimed to align the app with Saudi Arabia’s Unified Platforms Code while maintaining Rasd’s visual identity.' },
          ] },
        ],
      },
      {
        id: 'role',
        label: 'My role',
        question: 'My contribution to the redesign',
        intro: 'We set out to simplify daily check-ins, improve employee satisfaction and give developers reusable components across Rasd.',
        blocks: [
          { type: 'cards', columns: 2, items: [
            { title: 'Research planning', text: 'I prepared the research plan and survey, then worked with Operations on the interview questions. Eng. Nermin, my senior designer, reviewed the materials.' },
            { title: 'Research synthesis', text: 'We reviewed the themes she identified and decided which issues to address.' },
            { title: 'UI design', text: 'We documented the existing flows and co-designed the screens using the style guide and component library Eng. Nermin started.' },
            { title: 'Final presentation', text: 'I prepared the presentation linking research findings to our design decisions.' },
          ] },
        ],
      },
      {
        id: 'research',
        label: 'Discovery',
        question: 'Planning the research',
        intro: 'Operations had heard from customers who were left waiting while Rasd loaded. We wanted to know where employees got stuck, what happened next and what they would change.',
        blocks: [
          { type: 'image', image: { src: rasdResearchPlan, width: 1600, height: 740, alt: 'Seven internal HR employees rated check-in and check-out ease on a five-point scale. We developed interview questions with Operations based on customer feedback about loading delays.' }, tone: 'surface' },
          { type: 'researchPlan', rows: [
            { label: 'Research scope', text: 'We mapped the questions to daily tasks, from signing in and recording attendance to checking the calendar, submitting requests and receiving alerts.' },
            { label: 'Participant selection', text: 'We couldn’t reach external clients for the survey, so we invited colleagues who already used Rasd. Seven people from our internal HR team responded. Their answers reflect one team’s experience.' },
            { label: 'Employee survey', text: 'We used the same questions across the team to compare how employees rated each task. Open questions gave them room to describe problems in their own words.' },
            { label: 'Stakeholder interviews', text: 'We shaped the interview questions with Operations because they heard directly from customers. Reports of slow loading helped us focus on what employees saw while waiting.' },
            { label: 'Question design', text: 'We asked about habits before ratings. For sign-in, we asked which method employees used most, how easy it was and what difficulties they encountered.' },
          ] },
          { type: 'survey', title: 'Survey responses translated from Arabic', total: 7, items: [
            { question: 'Which sign-in method do you use most?', kind: 'choice', options: [
              { label: 'Fingerprint (quick sign-in)', count: 5 },
              { label: 'Email and password', count: 1 },
              { label: 'Both', count: 1 },
            ] },
            { question: 'How easy is it to sign in using your preferred method?', kind: 'scale', options: [
              { label: '1', count: 0 },
              { label: '2', count: 0 },
              { label: '3', count: 0 },
              { label: '4', count: 1 },
              { label: '5', count: 6 },
            ] },
            { question: 'What difficulties did you have signing in?', kind: 'choice', options: [
              { label: 'Left a comment', count: 1 },
              { label: 'Left blank', count: 6 },
            ], comments: ['I haven’t had any trouble since the latest update.'] },
            { question: 'How easy is it to check in and out?', kind: 'scale', options: [
              { label: '1', count: 0 },
              { label: '2', count: 1 },
              { label: '3', count: 0 },
              { label: '4', count: 0 },
              { label: '5', count: 6 },
            ] },
            { question: 'Did you have trouble confirming your presence during a shift?', kind: 'choice', options: [
              { label: 'Yes', count: 1 },
              { label: 'No', count: 2 },
              { label: 'I haven’t used this feature', count: 4 },
            ] },
            { question: 'What happened when you tried to confirm your presence?', kind: 'choice', options: [
              { label: 'Left a comment', count: 2 },
              { label: 'Left blank', count: 5 },
            ], comments: ['I had no trouble, but the app showed Buraydah while I was in Mecca.', 'Sometimes it doesn’t work on the first try.'] },
            { question: 'Do the daily and monthly calendars make it easy to track your attendance status?', kind: 'choice', options: [
              { label: 'Yes', count: 6 },
              { label: 'No', count: 1 },
            ] },
            { question: 'Did you have trouble submitting requests?', kind: 'choice', options: [
              { label: 'Yes', count: 1 },
              { label: 'No', count: 5 },
              { label: 'Request creation was disabled', count: 1 },
            ] },
            { question: 'What difficulties did you have creating or reviewing requests?', kind: 'choice', options: [
              { label: 'Left a comment', count: 1 },
              { label: 'Left blank', count: 6 },
            ], comments: ['I can’t request permission to step out or take leave through the app.'] },
            { question: 'How effective are alerts and notifications at keeping you informed?', kind: 'scale', options: [
              { label: '1', count: 1 },
              { label: '2', count: 1 },
              { label: '3', count: 2 },
              { label: '4', count: 0 },
              { label: '5', count: 3 },
            ] },
            { question: 'Do alerts arrive at the right time?', kind: 'choice', options: [
              { label: 'Yes', count: 4 },
              { label: 'No', count: 3 },
            ] },
            { question: 'What would you add or improve?', kind: 'choice', options: [
              { label: 'Left a comment', count: 1 },
              { label: 'Left blank', count: 6 },
            ], comments: ['I’d like landscape mode. Some parts of the app don’t display properly on my tablet.'] },
          ] },
          { type: 'heading', text: 'Research insights' },
          { type: 'paragraph', text: 'We paired ratings with comments from seven internal HR users to decide what to keep and where employees needed more control.' },
          { type: 'insights', total: 7, items: [
            { count: 5, title: 'Fingerprint sign-in', finding: 'Fingerprint was the most common sign-in method in our sample.', direction: 'Keep fingerprint sign-in visible beside the password option.' },
            { count: 3, title: 'Reminder timing', finding: 'Alerts arrived at the wrong time for some employees, even within the same team.', direction: 'Let employees set separate reminders for check-in and check-out.' },
            { count: 2, title: 'Presence checks', finding: 'One employee saw the wrong city. Another sometimes needed a second attempt.', direction: 'Show when Rasd is locating the employee, then display the branch and address for review.' },
          ] },
        ],
      },
      {
        id: 'system',
        label: 'Style guide',
        question: 'A shared style guide and component library',
        intro: 'We used Saudi Arabia’s Unified Platforms Code as a reference for colours, typography and icons while keeping Rasd’s visual identity.',
        blocks: [
          { type: 'image', showcase: 'rasd', image: { src: rasdStyleGuide, width: 3000, height: 2379, alt: 'Rasd’s Figma style guide with colour palettes, typography, icons and reusable UI components' }, tone: 'surface' },
          { type: 'paragraph', text: 'On the home screen, the same card shows when to check in, confirm presence or check out. We kept the shift and break times visible as the action changed.' },
        ],
      },
      {
        id: 'solution',
        label: 'Design decisions',
        question: 'From customer complaints to clearer feedback',
        intro: 'We split the redesign into interface updates, research-led changes and ideas for review.',
        blocks: [
          { type: 'cards', columns: 3, items: [
            { title: 'Visual updates', text: 'We adjusted spacing, removed repeated headings and clarified icons.' },
            { title: 'Research-led changes', text: 'We revised sign-in, navigation and feedback during check-in.' },
            { title: 'Ideas for review', text: 'Custom schedules, dark mode and tablet layouts needed further discussion.' },
          ] },
          { type: 'heading', text: 'Explaining the wait during check-in' },
          { type: 'paragraph', text: 'On weak connections, employees couldn’t tell if Rasd was still finding their location.' },
          { type: 'image', image: { src: raseedLocation, width: 1600, height: 1000, alt: 'Branch map and address alongside the locating message and Cancel action' }, tone: 'surface' },
          { type: 'cards', columns: 2, items: [
            { title: 'While locating', text: 'A message explains the possible delay and gives employees a way to cancel.' },
            { title: 'Before confirming', text: 'The map shows the branch name and address so employees can spot a mismatch.' },
          ] },
          { type: 'heading', text: 'Giving each message a clear next step' },
          { type: 'paragraph', text: 'We used bottom sheets to explain what happened and what employees could do next.' },
          { type: 'image', image: { src: gallery_submit, width: 1440, height: 1024, alt: 'Request types, form and confirmation after submission', caption: 'A success message confirms that the request was sent.' }, tone: 'surface' },
          { type: 'cards', columns: 2, items: [
            { title: 'Sign-in errors', text: 'An error explains when the username or password is incorrect.' },
            { title: 'Account warnings', text: 'A warning flags a different account before quick login is enabled.' },
            { title: 'App updates', text: 'An update notice links directly to the update action.' },
            { title: 'Attendance reminders', text: 'A prompt takes employees to their reminder settings.' },
          ] },
          { type: 'heading', text: 'One starting point for sign-in' },
          { type: 'paragraph', text: 'We labelled the sign-in options on the opening screen, including Nafath and unified login.' },
          { type: 'image', image: { src: raseedLogin, width: 1600, height: 1000, alt: 'Opening screen with three labelled routes and their sign-in screens' }, tone: 'surface' },
          { type: 'heading', text: 'Checking password requirements as you type' },
          { type: 'paragraph', text: 'During a reset, the checklist shows which rules the new password meets and what’s missing.' },
          { type: 'image', image: { src: gallery_password, width: 1440, height: 1024, alt: 'Recovery email, verification code and live password checklist' }, tone: 'surface' },
          { type: 'heading', text: 'One home screen for the working day' },
          { type: 'paragraph', text: 'The main action changes from check-in to presence confirmation and then check-out.' },
          { type: 'image', image: { src: rasdSlot2, width: 1600, height: 740, alt: 'Placeholder for Original and redesigned home screens at the same scale' }, tone: 'surface' },
          { type: 'paragraph', text: 'Shift hours sit above the daily record. The bottom bar links to attendance and requests.' },
        ],
      },
      {
        id: 'approach',
        label: 'Trade-offs',
        question: 'Where we drew the line on custom schedules',
        intro: 'We explored letting each company choose its own working days and hours.',
        blocks: [
          { type: 'cards', columns: 3, items: [
            { title: 'Value', text: 'Companies could match attendance rules to their own working week.' },
            { title: 'Technical constraint', text: 'Engineering explained that this would require major database changes.' },
            { title: 'Decision', text: 'We deferred custom schedules. Employees can still view their assigned hours.' },
          ] },
          { type: 'heading', text: 'Working with one internal team' },
          { type: 'paragraph', text: 'Our HR team surfaced specific problems. We couldn’t tell how often clients faced them.' },
        ],
      },
      {
        id: 'next',
        label: 'Impact',
        question: 'What operations heard after launch',
        intro: 'After the mobile update went live, operations reported fewer customer complaints.',
        blocks: [
          { type: 'image', image: { src: rasdSlot3, width: 1600, height: 740, alt: 'Placeholder for Released check-in and attendance log in a paired device mockup' }, tone: 'surface' },
          { type: 'paragraph', text: 'We had no before-and-after counts to measure the change or tie it to a specific feature.' },
          { type: 'heading', text: 'What I’d do differently' },
          { type: 'cards', columns: 2, items: [
            { title: 'Test with client teams', text: 'I’d watch employees at different companies clock in and compare their experience with HR’s.' },
            { title: 'Measure before release', text: 'I’d work with operations to track complaint counts by task before and after each release.' },
          ] },
          { type: 'heading', text: 'Further opportunities' },
          { type: 'paragraph', text: 'I’d test the new flows, explore tablet layouts and dark mode, and revisit custom schedules.' },
        ],
      },
    ],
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
