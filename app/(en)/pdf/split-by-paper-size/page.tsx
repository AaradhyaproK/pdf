import { ToolLayout } from '@/components/ToolLayout';
import { ToolSeoProvider } from '@/components/ToolSeoContext';
import { PdfPaperStudio } from '@/components/tools/PdfPaperStudio';
import { generateToolMetadata, SEO_REGISTRY } from '@/lib/seo-config';
import { getToolSeoPayload } from '@/lib/seo-tool-payload';

const slug = '/pdf/split-by-paper-size';
export const metadata = generateToolMetadata(slug);

export default function Page() {
  return (
    <ToolSeoProvider payload={getToolSeoPayload(slug)}>
      <ToolLayout slug={slug} title={SEO_REGISTRY[slug].title}
        subtitle="Separate A3 drawings from A4 pages or split Letter and Legal sheets into individual PDFs. Keep the original page order within each size.">
        <PdfPaperStudio initialMode="split" slug={slug} />
      </ToolLayout>
    </ToolSeoProvider>
  );
}
