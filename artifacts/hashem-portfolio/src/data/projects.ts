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
import raseedHome from '@/assets/raseed/ui-home-password.webp';
import raseedLocation from '@/assets/raseed/ui-location.webp';
import raseedDesignSystem from '@/assets/raseed/design-system.webp';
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
    title: 'Raseed Attendance App Redesign',
    caseStudy: {
      kicker: '',
      title: 'How I made a staff attendance app clearer, faster and easier to trust',
      subtitle: 'I used survey and usage feedback to redesign Raseed, a mobile attendance app, around a unified login, a clearer home screen and honest system feedback.',
      hideTools: true,
      hideSectionLines: true,
    },
    quickLook: {
      label: 'The redesign at a glance',
      images: [
        { src: raseedLogin, width: 1600, height: 1000, alt: 'Unified login: splash screen with three sign-in routes', caption: 'Unified login' },
        { src: raseedHome, width: 1600, height: 1000, alt: 'New home screen and password setup with criteria checklist', caption: 'Home and password setup' },
        { src: raseedLocation, width: 1600, height: 1000, alt: 'Location confirmation and locating-in-progress states', caption: 'Location feedback' },
      ],
    },
    summary: 'Redesigning a mobile attendance app for a Saudi software company, guided by user feedback.',
    description: 'How I made a staff attendance app clearer, faster and easier to trust',
    categories: ['Mobile app', 'UX research', 'HR tech'],
    cover: { src: raseedCover, alt: 'Three Raseed app screens: home, attendance log and new request', fit: 'cover', tone: 'charcoal' },
    meta: {
      company: 'World of System & Software',
      role: 'UX/UI Designer [ADD: confirm role]',
      timeline: 'February 2025',
      team: 'Design team [ADD: team size]',
      domain: 'HR tech, attendance management',
      tools: ['Figma', 'Google Forms', 'Hotjar'],
    },
    sections: [
      {
        id: 'context',
        label: 'Context',
        question: 'Why redesign an app that was already working?',
        intro: 'Raseed replaced traditional fingerprint attendance systems and earned the trust of many companies. Growing customer needs made it harder to stay competitive, so the team stopped to evaluate what was working.',
        blocks: [
          { type: 'paragraph', text: 'After launch, the product needed an honest look at its achievements, its challenges and where to improve. The brief was to redesign the app’s experience across usability, performance efficiency and visual design, using usage data and the current app’s performance as the starting point.' },
          { type: 'cards', columns: 2, items: [
            { title: 'Align with the platforms code', text: 'An updated design that follows the Saudi unified platforms code.' },
            { title: 'Fix usability problems', text: 'Resolve the issues surfaced by users and stakeholders.' },
            { title: 'Raise satisfaction and engagement', text: 'Make daily check-in and check-out feel effortless.' },
            { title: 'Hand off cleanly', text: 'Build a design system strong enough for a smooth handoff to development.' },
          ] },
        ],
      },
      {
        id: 'research',
        label: 'Research',
        question: 'What did users actually say?',
        intro: 'I combined a survey of employees across departments with behaviour data from Hotjar and interviews with the development and HR teams.',
        blocks: [
          { type: 'callout', compact: true, label: 'Read with care', text: 'The survey had 7 responses. It is a directional signal, not statistical proof, so I treated it as a prompt for the stakeholder interviews and usage data rather than a verdict.' },
          { type: 'numbers', items: [
            { value: '71%', label: 'prefer fingerprint quick login' },
            { value: '86%', label: 'find check-in and check-out easy (5 of 5)' },
            { value: '86%', label: 'say the daily and monthly calendar makes tracking easy' },
            { value: '43%', label: 'say notifications do not appear at the right time' },
          ] },
          { type: 'survey', total: 7, caption: 'Login method, challenges with attendance and requests, calendar usefulness (7 responses).', items: [
            { question: 'Which method do you rely on most to log in to the app?', kind: 'choice', options: [
              { label: 'Fingerprint (quick login)', count: 5 }, { label: 'Email and password', count: 1 }, { label: 'Both', count: 1 } ] },
            { question: 'Did you face any challenges using the attendance feature (clock in)?', kind: 'choice', options: [
              { label: 'I have not used the feature before', count: 4 }, { label: 'No', count: 2 }, { label: 'Yes', count: 1 } ] },
            { question: 'Did you face any challenges when submitting requests?', kind: 'choice', options: [
              { label: 'No', count: 5 }, { label: 'Yes', count: 1 }, { label: 'The feature is disabled (creating requests)', count: 1 } ] },
            { question: 'Does the daily and monthly calendar let you track your status easily?', kind: 'choice', options: [
              { label: 'Yes', count: 6 }, { label: 'No', count: 1 } ] },
          ] },
          { type: 'survey', total: 7, caption: 'Check-in ease, notification timing and effectiveness, login ease (7 responses).', items: [
            { question: 'How easy is it to use the attendance feature (check-in, check-out)?', kind: 'scale', options: [
              { label: '1', count: 0 }, { label: '2', count: 1 }, { label: '3', count: 0 }, { label: '4', count: 0 }, { label: '5', count: 6 } ] },
            { question: 'Do notifications appear at the right time?', kind: 'choice', options: [
              { label: 'Yes', count: 4 }, { label: 'No', count: 3 } ] },
            { question: 'How effective is the notification system in alerting you?', kind: 'scale', options: [
              { label: '1', count: 1 }, { label: '2', count: 1 }, { label: '3', count: 2 }, { label: '4', count: 0 }, { label: '5', count: 3 } ] },
            { question: 'How easy is it to log in with your preferred method?', kind: 'scale', options: [
              { label: '1', count: 0 }, { label: '2', count: 0 }, { label: '3', count: 0 }, { label: '4', count: 1 }, { label: '5', count: 6 } ] },
          ] },
          { type: 'paragraph', text: 'Open answers added detail the charts could not: the location sometimes showed a different city from where the user was, the process occasionally failed on the first try, leave requests were missing from the app, and people wanted landscape mode on tablets.' },
        ],
      },
      {
        id: 'findings',
        label: 'Findings',
        question: 'What needed fixing first?',
        intro: 'Survey answers, Hotjar and the interviews pointed to the same three areas.',
        blocks: [
          { type: 'cards', columns: 2, items: [
            { title: 'Experience', text: 'Texts needed to explain the process more clearly. The side menu was hard to navigate, especially logging out, and tablets had no landscape support.' },
            { title: 'Performance and design', text: 'The app did not respond on weak connections. Spacing needed adjusting, sub-screens repeated headings, and some icons, like quick login, were unclear.' },
            { title: 'Requests and notifications', text: 'Required fields were unclear, success confirmations were easy to miss, and the order of Save and Back made them hard to reach.' },
          ] },
        ],
      },
      {
        id: 'approach',
        label: 'Approach',
        question: 'How did I scope the work?',
        intro: 'I layered the work so each level built on the one below it.',
        blocks: [
          { type: 'list', ordered: true, items: [
            'Visual design improvements: refresh the current experience.',
            'Research-based improvements: UX value propositions drawn from the findings.',
            'Ideas: opportunities to explore with the business and development teams.',
          ] },
          { type: 'paragraph', text: 'I built the design system to follow the Saudi platforms code, the national reference for government platform interfaces, so the app feels familiar to users. I customised it to Raseed’s own visual identity.' },
          { type: 'image', image: { src: raseedDesignSystem, width: 1457, height: 365, alt: 'Raseed design system board with buttons and form inputs in every state', caption: 'Buttons and form inputs, each in every state.' }, tone: 'surface' },
        ],
      },
      {
        id: 'solution',
        label: 'Solution',
        question: 'What changed in the app?',
        intro: 'Three research-based improvements shaped the new experience.',
        blocks: [
          { type: 'cards', columns: 2, items: [
            { title: 'One login journey', text: 'The splash screen is now the start of login. It offers three routes: sign in with Nafath, sign in with an organisation account, or continue as a visitor. Fewer decisions up front lowers cognitive load, and an organisation-branded variant keeps the experience familiar.', image: { src: raseedLogin, width: 1600, height: 1000, alt: 'Splash screen leading to three login screens' } },
            { title: 'A clearer home and a safer password step', text: 'The home screen now surfaces key information, a working-hours summary and a clearer time display. Navigation is easier because the most-used items sit in the bottom bar. Setting a new password shows a criteria checklist as you type.', image: { src: raseedHome, width: 1600, height: 1000, alt: 'New home screen and set-password screen' } },
            { title: 'Honest feedback while locating', text: 'A location step confirms the branch name and address. While locating, a message says it may take longer because of internet issues and offers a Cancel action, so users always know the system’s state.', image: { src: raseedLocation, width: 1600, height: 1000, alt: 'Location confirmation sheet and locating state' } },
          ] },
        ],
      },
      {
        id: 'next',
        label: 'Next steps',
        question: 'What comes next?',
        intro: 'The redesign sets a base. These are the steps I recommended.',
        blocks: [
          { type: 'list', items: [
            'Discuss the new ideas with the business and development teams.',
            'Prioritise by value and time.',
            'Run usability tests on the new flows.',
            'Expand the user research beyond the first seven respondents.',
            'Add Dark Mode.',
            'Design tablet layouts, including landscape.',
          ] },
          { type: 'callout', compact: true, label: 'Outcome', text: '[ADD: results after launch, e.g. adoption or support-ticket changes, if available]' },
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
