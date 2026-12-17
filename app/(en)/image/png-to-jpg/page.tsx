import { ToolLayout } from '@/components/ToolLayout';
import { JpgStudio } from '@/components/tools/JpgStudio';

export default function ConverterPage() {
  return (
    <ToolLayout slug="/image/png-to-jpg" title="PNG to JPG Converter"
      subtitle="Convert PNG images in batches. Pick a background for transparent areas and download individual JPGs or one ZIP.">
      <JpgStudio format="PNG" />
    </ToolLayout>
  );
}
