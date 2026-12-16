import { Metadata } from 'next';
import { CATEGORY_REGISTRY, getCategoryMetadata } from '@/lib/categories-data';
import { CategoryHubPage } from '@/components/CategoryHubPage';
import { TOOL_DEEP_DIVES } from '@/lib/tool-deep-dives';

const category = CATEGORY_REGISTRY['govt-job-tools'];

export const metadata: Metadata = getCategoryMetadata('govt-job-tools');

export default function GovtJobToolsPage() {
  return <CategoryHubPage
      category={category}
      deepDive={TOOL_DEEP_DIVES[category.slug.startsWith('/') ? category.slug : `/${category.slug}`] ?? null}
    />;
}
