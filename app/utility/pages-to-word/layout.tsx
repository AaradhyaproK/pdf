import type { Metadata } from 'next';
import { generateToolMetadata, generateToolSchemas } from '@/lib/seo-config';

import { getToolSeoPayload } from '@/lib/seo-tool-payload';
import { ToolSeoProvider } from '@/components/ToolSeoContext';
export function generateMetadata(): Metadata {
  return generateToolMetadata('/utility/pages-to-word');
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const schemas = generateToolSchemas('/utility/pages-to-word');

  const payload = getToolSeoPayload('/utility/pages-to-word');
  return (
    <ToolSeoProvider payload={payload}>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      {children}
    </ToolSeoProvider>
  );
}
