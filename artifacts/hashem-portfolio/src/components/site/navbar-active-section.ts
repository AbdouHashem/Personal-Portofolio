import type { NavItem } from '@/data/navigation';

type Target = NavItem['target'];
interface SectionBounds { target: Target; top: number; bottom: number }

/** Select the most visible navigation section below the fixed navbar. */
export function activeNavSection(
  pathname: string,
  sections: SectionBounds[],
  viewportHeight: number,
  navbarBottom: number,
): Target | null {
  if (pathname === '/work' || pathname.startsWith('/work/')) return 'work';
  if (pathname !== '/') return null;

  let active: Target | null = null;
  let mostVisible = 0;
  for (const section of sections) {
    const visible = Math.max(0, Math.min(section.bottom, viewportHeight) - Math.max(section.top, navbarBottom));
    if (visible > mostVisible) {
      mostVisible = visible;
      active = section.target;
    }
  }
  return active;
}
