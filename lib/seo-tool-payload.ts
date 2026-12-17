import { SEO_REGISTRY, generateToolSchemas, getCompleteToolFaqs, type ToolSEO } from './seo-config';
import { TOOL_DEEP_DIVES, type ToolDeepDive } from './tool-deep-dives';

export interface ToolSeoPayload {
  slug: string;
  tool: ToolSEO | null;
  schemas: Record<string, unknown>[];
  deepDive: ToolDeepDive | null;
}

export function getToolSeoPayload(slug: string): ToolSeoPayload {
  const tool = SEO_REGISTRY[slug] || null;
  return {
    slug,
    // Send one FAQ list across the server/client boundary. FaqSection uses it for both outputs.
    tool: tool ? { ...tool, faqs: getCompleteToolFaqs(tool) } : null,
    schemas: tool ? generateToolSchemas(slug, { includeFaq: false }) : [],
    deepDive: TOOL_DEEP_DIVES[slug] || null,
  };
}
