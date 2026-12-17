// All active public routes on FileZenith are indexable; pruned off-niche pages
// have been deleted and return HTTP 410 Gone or 308 permanent redirects.
// Kept separate from lib/seo-config.ts so client code never pulls SEO_REGISTRY.
export const NOINDEX_SLUGS = new Set<string>([]);
