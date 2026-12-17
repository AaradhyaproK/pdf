import { ToolLayout } from '@/components/ToolLayout';
import { ToolSeoProvider } from '@/components/ToolSeoContext';
import { PdfPaperStudio } from '@/components/tools/PdfPaperStudio';
import { generateToolMetadata, SEO_REGISTRY } from '@/lib/seo-config';
import { getToolSeoPayload } from '@/lib/seo-tool-payload';

const slug = '/pdf/page-size-checker';
export const metadata = generateToolMetadata(slug);

export default function Page() {
  return (
    <ToolSeoProvider payload={getToolSeoPayload(slug)}>
      <ToolLayout slug={slug} title={SEO_REGISTRY[slug].title}
        subtitle="Find the width, height and rotation of every page in mm, inches or points. Spot mixed paper sizes and save a CSV report.">
        <PdfPaperStudio initialMode="check" slug={slug} />
      </ToolLayout>
    </ToolSeoProvider>
  );
}
