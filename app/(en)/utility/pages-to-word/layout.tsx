import type { Metadata } from 'next';
import { generateToolMetadata } from '@/lib/seo-config';
import { getToolSeoPayload } from '@/lib/seo-tool-payload';
import { ToolSeoProvider } from '@/components/ToolSeoContext';

export function generateMetadata(): Metadata {
  return generateToolMetadata('/utility/pages-to-word');
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const payload = getToolSeoPayload('/utility/pages-to-word');
  return <ToolSeoProvider payload={payload}>{children}</ToolSeoProvider>;
}
