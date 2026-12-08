import { Metadata } from 'next';
import { CATEGORY_REGISTRY, getCategoryMetadata } from '@/lib/categories-data';
import { CategoryHubPage } from '@/components/CategoryHubPage';
import { TOOL_DEEP_DIVES } from '@/lib/tool-deep-dives';

const category = CATEGORY_REGISTRY['social-tools'];

export const metadata: Metadata = getCategoryMetadata('social-tools');

export default function SocialToolsPage() {
  return (
    <CategoryHubPage
      category={category}
      deepDive={TOOL_DEEP_DIVES['/social-tools'] ?? null}
    />
  );
}
