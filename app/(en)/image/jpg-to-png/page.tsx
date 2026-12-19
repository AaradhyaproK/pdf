import { ToolLayout } from '@/components/ToolLayout';
import { JpgStudio } from '@/components/tools/JpgStudio';

export default function ConverterPage() {
  return (
    <ToolLayout slug="/image/jpg-to-png" title="JPG to PNG Converter"
      subtitle="Convert JPG or JPEG photos to PNG in your browser. Pixel dimensions are preserved; the PNG won’t recover detail already lost in the JPG.">
      <JpgStudio format="JPG" output="PNG" />
    </ToolLayout>
  );
}
