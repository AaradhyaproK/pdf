import { Metadata } from 'next';
import { CATEGORY_REGISTRY, getCategoryMetadata } from '@/lib/categories-data';
import { CategoryHubPage } from '@/components/CategoryHubPage';
import { TOOL_DEEP_DIVES } from '@/lib/tool-deep-dives';

const category = CATEGORY_REGISTRY['utility-tools'] || CATEGORY_REGISTRY['utility'];

export const metadata: Metadata = getCategoryMetadata('utility-tools');

export default function UtilityToolsAliasPage() {
  return <CategoryHubPage
      category={category}
      deepDive={TOOL_DEEP_DIVES[category.slug.startsWith('/') ? category.slug : `/${category.slug}`] ?? null}
    />;
}
