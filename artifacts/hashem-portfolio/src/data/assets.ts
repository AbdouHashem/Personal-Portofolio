/**
 * Case-study images are stored in projects.json as "asset:<path inside src/assets>".
 * build/content-plugin.ts bundles only the ones a published case uses.
 */
import { assets } from 'virtual:portfolio-content';

export const ASSET_PREFIX = 'asset:';

export const assetUrl = (ref: string): string | undefined => assets[ref.slice(ASSET_PREFIX.length)];

/** Copy a value, replacing every "asset:" reference with the URL `find` returns. */
export function resolveAssets<T>(value: T, find: (ref: string) => string | undefined = assetUrl): T {
  if (typeof value === 'string') {
    return (value.startsWith(ASSET_PREFIX) ? find(value) ?? '' : value) as T;
  }
  if (Array.isArray(value)) return value.map((v) => resolveAssets(v, find)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolveAssets(v, find)])) as T;
  }
  return value;
}
