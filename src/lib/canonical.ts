/**
 * Canonical docs URLs.
 *
 * Decision (Dec 5, 2026): docs.eluvix.com stays the canonical home of the
 * docs. This repo deploys to docs.axonwall.com, but every page it renders
 * carries a canonical link tag pointing at the corresponding
 * docs.eluvix.com path. No hard redirect — that is a separate decision.
 */
export function canonicalDocsUrl(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `https://docs.eluvix.com${clean === '/' ? '' : clean}`;
}
