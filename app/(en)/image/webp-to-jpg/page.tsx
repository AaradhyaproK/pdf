import { ToolLayout } from '@/components/ToolLayout';
import { JpgStudio } from '@/components/tools/JpgStudio';

export default function ConverterPage() {
  return (
    <ToolLayout slug="/image/webp-to-jpg" title="WebP to JPG Converter"
      subtitle="Convert WebP images in batches. Pick a background for transparent areas and download individual JPGs or one ZIP.">
      <JpgStudio format="WebP" />
    </ToolLayout>
  );
}
