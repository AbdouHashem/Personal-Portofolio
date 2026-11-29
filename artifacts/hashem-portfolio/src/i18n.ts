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
    work: { title: 'Selected work', body: 'Case studies, the brand marquee and the full Insutech project arrive in the next build phase.' },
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
  work: {
    back: 'Back to home',
    kicker: 'Case study',
    title: 'This case study is being written.',
    body: 'Project pages for "{{slug}}" are part of the next build phase. Until then, the best way to see this work is to ask.',
    ask: 'Ask about this project',
  },
  notFound: {
    code: '404',
    title: 'This page is not on the grid.',
    body: 'The link may be old, or the address has a typo. Everything else is one step away.',
    home: 'Back to home',
  },
  meta: {
    home: 'Abdulrahman M. Hashem — Product / UX Designer',
    work: 'Case study in progress — Abdulrahman M. Hashem',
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
