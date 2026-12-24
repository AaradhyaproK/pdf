import { ToolLayout } from '@/components/ToolLayout';
import { ToolSeoProvider } from '@/components/ToolSeoContext';
import { ApplicationPhoto } from '@/components/tools/ApplicationPhoto';
import { generateToolMetadata, SEO_REGISTRY } from '@/lib/seo-config';
import { getToolSeoPayload } from '@/lib/seo-tool-payload';

const slug = '/tools/exam-photo-resizer';
export const metadata = generateToolMetadata(slug);

export default function Page() {
  return (
    <ToolSeoProvider payload={getToolSeoPayload(slug)}>
      <ToolLayout slug={slug} title={SEO_REGISTRY[slug].title}
        subtitle="Make one JPG at the exact width and height your form asks for. Set the maximum file size and preview the crop on your device.">
        <ApplicationPhoto />
        <p className="mt-4 text-sm text-slate-600">
          Check the current application instructions first. If the portal requires a live photo, use its camera.
          For separate upload fields, prepare the photo and signature one at a time.
        </p>
      </ToolLayout>
    </ToolSeoProvider>
  );
}
