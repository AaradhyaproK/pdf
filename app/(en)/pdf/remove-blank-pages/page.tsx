import { ToolLayout } from '@/components/ToolLayout';
import { ToolSeoProvider } from '@/components/ToolSeoContext';
import { BlankScanStudio } from '@/components/tools/BlankScanStudio';
import { generateToolMetadata, SEO_REGISTRY } from '@/lib/seo-config';
import { getToolSeoPayload } from '@/lib/seo-tool-payload';

const slug = '/pdf/remove-blank-pages';
export const metadata = generateToolMetadata(slug);

export default function Page() {
  return (
    <ToolSeoProvider payload={getToolSeoPayload(slug)}>
      <ToolLayout slug={slug} title={SEO_REGISTRY[slug].title}
        subtitle="Find likely blank backs in a scan, review each page, then save a cleaned PDF or split the scan at separator sheets. Your file stays on your device.">
        <BlankScanStudio />
      </ToolLayout>
    </ToolSeoProvider>
  );
}
