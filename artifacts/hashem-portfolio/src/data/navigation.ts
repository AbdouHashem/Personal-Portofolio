export interface NavItem {
  /** i18n key */
  key: 'nav.work' | 'nav.about' | 'nav.contact';
  /** Section id on the home page */
  target: 'work' | 'about' | 'contact';
}

export const navItems: NavItem[] = [
  { key: 'nav.work', target: 'work' },
  { key: 'nav.about', target: 'about' },
  { key: 'nav.contact', target: 'contact' },
];

export const resumeUrl = 'https://drive.google.com/file/d/116IyrsWi3nZ8l5C3PzoqFgGeOnA1_mAq/view';
