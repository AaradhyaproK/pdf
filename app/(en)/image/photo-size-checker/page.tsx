import Link from 'next/link';
import { ToolLayout } from '@/components/ToolLayout';
import { ToolSeoProvider } from '@/components/ToolSeoContext';
import { PhotoSizeChecker } from '@/components/tools/PhotoSizeChecker';
import { generateToolMetadata, SEO_REGISTRY } from '@/lib/seo-config';
import { getToolSeoPayload } from '@/lib/seo-tool-payload';

const slug = '/image/photo-size-checker';
export const metadata = generateToolMetadata(slug);

export default function Page() {
  return (
    <ToolSeoProvider payload={getToolSeoPayload(slug)}>
      <ToolLayout slug={slug} title={SEO_REGISTRY[slug].title}
        subtitle="Check the exact KB, pixels, and real file format before uploading a photo or signature. Nothing is sent to a server.">
        <PhotoSizeChecker />
        <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-600">Using an iPhone HEIC photo? <Link className="underline" href="/image/convert-heic">Convert HEIC to JPG</Link>, then check the JPG here.</p>
      </ToolLayout>
    </ToolSeoProvider>
  );
}
