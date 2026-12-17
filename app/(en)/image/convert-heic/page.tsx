import { ToolLayout } from '@/components/ToolLayout';
import { JpgStudio } from '@/components/tools/JpgStudio';

export default function ConverterPage() {
  return (
    <ToolLayout slug="/image/convert-heic" title="HEIC to JPG Converter"
      subtitle="Convert HEIC and HEIF photos to JPG. Choose the quality and save individual photos or one ZIP.">
      <JpgStudio format="HEIC" />
    </ToolLayout>
  );
}
