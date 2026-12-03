import { SEO_REGISTRY, generateToolSchemas, getCompleteToolFaqs, type ToolSEO } from './seo-config';
import { TOOL_DEEP_DIVES, type ToolDeepDive } from './tool-deep-dives';

export interface ToolSeoPayload {
  slug: string;
  tool: ToolSEO | null;
  schemas: Record<string, unknown>[];
  completeFaqs: Array<{ question: string; answer: string }>;
  deepDive: ToolDeepDive | null;
}

export function getToolSeoPayload(slug: string): ToolSeoPayload {
  const tool = SEO_REGISTRY[slug] || null;
  return {
    slug,
    tool,
    schemas: tool ? generateToolSchemas(slug) : [],
    completeFaqs: tool ? getCompleteToolFaqs(tool) : [],
    deepDive: TOOL_DEEP_DIVES[slug] || null,
  };
}
