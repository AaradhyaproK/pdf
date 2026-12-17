import { ToolLayout } from '@/components/ToolLayout';
import { ToolSeoProvider } from '@/components/ToolSeoContext';
import { PdfPaperStudio } from '@/components/tools/PdfPaperStudio';
import { generateToolMetadata, SEO_REGISTRY } from '@/lib/seo-config';
import { getToolSeoPayload } from '@/lib/seo-tool-payload';

const slug = '/pdf/resize-pages';
export const metadata = generateToolMetadata(slug);

export default function Page() {
  return (
    <ToolSeoProvider payload={getToolSeoPayload(slug)}>
      <ToolLayout slug={slug} title={SEO_REGISTRY[slug].title}
        subtitle="Make every page the same paper size without cropping the visible content. Choose A4, Letter, Legal, A3, A5 or Tabloid and preview the scale.">
        <PdfPaperStudio initialMode="resize" slug={slug} />
      </ToolLayout>
    </ToolSeoProvider>
  );
}
