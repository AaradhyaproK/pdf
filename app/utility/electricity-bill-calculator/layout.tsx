import type { Metadata } from 'next';
import { generateToolMetadata } from '@/lib/seo-config';

import { getToolSeoPayload } from '@/lib/seo-tool-payload';
import { ToolSeoProvider } from '@/components/ToolSeoContext';
export function generateMetadata(): Metadata {
  return generateToolMetadata('/utility/electricity-bill-calculator');
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <ToolSeoProvider payload={getToolSeoPayload('/utility/electricity-bill-calculator')}>{children}</ToolSeoProvider>;
}
