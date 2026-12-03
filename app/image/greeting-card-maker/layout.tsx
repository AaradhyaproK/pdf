import { Metadata } from 'next';
import { generateToolMetadata } from '@/lib/seo-config';

import { getToolSeoPayload } from '@/lib/seo-tool-payload';
import { ToolSeoProvider } from '@/components/ToolSeoContext';
export const metadata: Metadata = generateToolMetadata('/image/greeting-card-maker');

export default function GreetingCardMakerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ToolSeoProvider payload={getToolSeoPayload('/image/greeting-card-maker')}>{children}</ToolSeoProvider>;
}
