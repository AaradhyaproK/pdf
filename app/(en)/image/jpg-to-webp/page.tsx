import { ToolLayout } from '@/components/ToolLayout';
import { JpgStudio } from '@/components/tools/JpgStudio';

export default function ConverterPage() {
  return (
    <ToolLayout slug="/image/jpg-to-webp" title="JPG to WebP Converter"
      subtitle="Convert JPG or JPEG photos to WebP in your browser. Adjust quality, compare output sizes, and download one image or a batch.">
      <JpgStudio format="JPG" output="WebP" />
    </ToolLayout>
  );
}
