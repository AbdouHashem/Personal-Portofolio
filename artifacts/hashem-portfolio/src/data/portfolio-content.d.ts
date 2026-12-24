declare module 'virtual:portfolio-content' {
  /** Published cases from projects.json, with unresolved "asset:" references. */
  export const source: unknown[];
  /** Path inside src/assets → bundled URL, for every image a published case uses. */
  export const assets: Record<string, string>;
}
