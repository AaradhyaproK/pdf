import { Metadata } from 'next';
import { CATEGORY_REGISTRY, getCategoryMetadata } from '@/lib/categories-data';
import { CategoryHubPage } from '@/components/CategoryHubPage';
import { TOOL_DEEP_DIVES } from '@/lib/tool-deep-dives';

const category = CATEGORY_REGISTRY['text-tools'];

export const metadata: Metadata = getCategoryMetadata('text-tools');

export default function TextToolsPage() {
  return (
    <CategoryHubPage
      category={category}
      deepDive={TOOL_DEEP_DIVES['/text-tools'] ?? null}
    />
  );
}
