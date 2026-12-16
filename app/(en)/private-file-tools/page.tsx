import { Metadata } from 'next';
import { CATEGORY_REGISTRY, getCategoryMetadata } from '@/lib/categories-data';
import { CategoryHubPage } from '@/components/CategoryHubPage';
import { TOOL_DEEP_DIVES } from '@/lib/tool-deep-dives';

const category = CATEGORY_REGISTRY['private-file-tools'];

export const metadata: Metadata = getCategoryMetadata('private-file-tools');

export default function PrivateFileToolsPage() {
  return (
    <CategoryHubPage
      category={category}
      deepDive={TOOL_DEEP_DIVES['/private-file-tools'] ?? null}
    />
  );
}
