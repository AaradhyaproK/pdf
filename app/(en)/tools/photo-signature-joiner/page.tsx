import { ToolLayout } from '@/components/ToolLayout';
import { ToolSeoProvider } from '@/components/ToolSeoContext';
import { PhotoSignatureJoiner } from '@/components/tools/PhotoSignatureJoiner';
import { generateToolMetadata, SEO_REGISTRY } from '@/lib/seo-config';
import { getToolSeoPayload } from '@/lib/seo-tool-payload';

const slug = '/tools/photo-signature-joiner';
export const metadata = generateToolMetadata(slug);

export default function Page() {
  return (
    <ToolSeoProvider payload={getToolSeoPayload(slug)}>
      <ToolLayout slug={slug} title={SEO_REGISTRY[slug].title}
        subtitle="Put your photo above your signature and download one JPG. Both images stay in your browser.">
        <PhotoSignatureJoiner />
      </ToolLayout>
    </ToolSeoProvider>
  );
}
