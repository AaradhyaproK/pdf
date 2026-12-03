import { generateToolMetadata } from '@/lib/seo-config';

import { getToolSeoPayload } from '@/lib/seo-tool-payload';
import { ToolSeoProvider } from '@/components/ToolSeoContext';
export function generateMetadata() {
  return generateToolMetadata('/pdf/habit-tracker-planner');
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <ToolSeoProvider payload={getToolSeoPayload('/pdf/habit-tracker-planner')}>{children}</ToolSeoProvider>;
}
