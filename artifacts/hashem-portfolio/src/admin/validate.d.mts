export const SLUG: RegExp;
export const ASSET: RegExp;
export const UPLOAD: RegExp;
export function assetRefs(value: unknown, out?: Set<string>): Set<string>;
export function validateProjects(projects: unknown): string[];
