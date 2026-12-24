import type { Project } from './project-types';
import { resolveAssets } from './assets';
import { source } from 'virtual:portfolio-content';

/**
 * Case studies live in projects.json and are edited at /admin (or by hand).
 * The card, the /work/:slug page and "Other projects" all derive from it.
 * Drafts are removed from the build by build/content-plugin.ts.
 * Guide: docs/AUTHORING-PROJECTS.md
 */
export const projects = resolveAssets(source as Project[]);

/** Filter row: every category used by at least one project, in first-seen order. */
export const projectCategories: string[] = [...new Set(projects.flatMap((p) => p.categories))];

export const getProject = (slug: string): Project | undefined => projects.find((p) => p.slug === slug);

/** The next projects after this one, wrapping around. */
export function getOtherProjects(slug: string, count = 2): Project[] {
  const i = projects.findIndex((p) => p.slug === slug);
  const rest = [...projects.slice(i + 1), ...projects.slice(0, Math.max(i, 0))];
  return rest.filter((p) => !p.placeholder && !p.comingSoon && p.sections.length > 0).slice(0, count);
}
