// Off-niche novelty/toy tools remain accessible at their existing URLs for
// bookmarks, but are excluded from search indexing and sitemap.xml so FileZenith
// maintains tight topical authority around PDF, Image, Govt Exam, Privacy & Finance tools.
// Kept separate from lib/seo-config.ts so client components never pull the 248KB SEO_REGISTRY.
export const NOINDEX_SLUGS = new Set<string>([
  '/utility/coin-flip',
  '/utility/dice-roller',
  '/utility/spin-the-wheel',
  '/utility/random-number-picker',
  '/utility/fancy-text-generator',
  '/utility/text-repeater',
  '/utility/glassmorphism-generator',
  '/image/greeting-card-maker',
  '/image/polaroid-maker',
  '/pdf/habit-tracker-planner',
  '/social/instagram-caption-copier',
]);
