import { ToolLayout } from '@/components/ToolLayout';
import { ImageTargetStudio } from '@/components/tools/ImageTargetStudio';

export default function CompressImagePage() {
  return (
    <ToolLayout slug="/image/compress-to-20kb" title="Compress Image to 20 KB"
      subtitle="Reduce a photo or signature for an upload limit. Compare the original and compressed images before saving.">
      <ImageTargetStudio target={20} />
    </ToolLayout>
  );
}
