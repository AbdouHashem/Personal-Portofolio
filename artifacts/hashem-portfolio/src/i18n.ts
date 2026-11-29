import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const en = {
  skip: 'Skip to content',
  nav: {
    home: 'Abdulrahman M. Hashem, home',
    primary: 'Primary',
    work: 'My work',
    about: 'About me',
    contact: 'How to contact',
    contactCta: 'Contact me',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    menu: 'Menu',
  },
  theme: { toLight: 'Switch to light theme', toDark: 'Switch to dark theme' },
  hero: {
    kicker: 'Portfolio',
    toWork: 'Scroll to my work',
    available: 'Available for projects',
    viewWork: 'View my work',
    sayHello: 'Say hello',
    emailLabel: 'Email {{email}}',
    phoneLabel: 'Call {{phone}}',
    socialMissing: '{{name}} link not added yet',
    marquee: 'Product design · UX research · Information architecture · Arabic calligraphy · Teaching',
  },
  phase: {
    label: 'In progress',
    about: { title: 'About me', body: 'The story, identity tiles, teaching, building with AI and design philosophy arrive in a later build phase.' },
  },
  footer: {
    kicker: 'How to contact',
    title: "Let's build something that matters.",
    email: 'Email',
    phone: 'Phone',
    whatsapp: 'WhatsApp',
    rights: '© {{year}} Abdulrahman M. Hashem. Designed and built by hand.',
    top: 'Back to top',
  },
  brands: {
    kicker: 'Brands I have worked with',
    title: 'Teams that trusted the work.',
    note: 'Hover or focus a row to pause it.',
    region: 'Brands I have worked with, one scrolling row',
    row: 'Brands, row {{n}}',
  },
  work: {
    kicker: 'My work',
    title: 'Selected work',
    intro: 'Each project, told the way it happened: context, problem, process, solution, impact.',
    filterLabel: 'Filter projects by category',
    all: 'All',
    showing_one: 'Showing {{count}} project',
    showing_other: 'Showing {{count}} projects',
    open: 'Open case study: {{title}}',
    categories: 'Categories',
  },
  case: {
    kicker: 'Case study',
    back: 'Back to home',
    backShort: 'Back',
    backHome: 'Back to home',
    placeholder: 'Placeholder [ADD]',
    role: 'Role', timeline: 'Timeline', team: 'Team', domain: 'Domain', tools: 'Tools',
    contents: 'Case study sections',
    optional: 'optional',
    videoMissing: 'Video not added yet: {{title}}',
    videoAdd: '[ADD video]',
    writingTitle: 'This case study is being written. [ADD]',
    writingBody: 'Cover, chips and summary are in place. Sections appear here as soon as they are added to the project data.',
    others: 'Other projects',
    allWork: 'All work',
  },
  lightbox: {
    label: 'Image viewer',
    open: 'Open image: {{alt}}',
    close: 'Close image viewer',
    prev: 'Previous image',
    next: 'Next image',
    count: '{{current}} of {{total}}',
  },
  notFound: {
    code: '404',
    title: 'This page is not on the grid.',
    body: 'The link may be old, or the address has a typo. Everything else is one step away.',
    home: 'Back to home',
  },
  meta: {
    home: 'Abdulrahman M. Hashem — Product / UX Designer',
    project: '{{title}} — Abdulrahman M. Hashem',
    notFound: 'Page not found — Abdulrahman M. Hashem',
  },
};

void i18n.use(initReactI18next).init({
  resources: { en: { translation: en } },
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export default i18n;
