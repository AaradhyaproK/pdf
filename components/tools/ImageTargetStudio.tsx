'use client';

import { useEffect, useState } from 'react';
import { Minimize2 } from 'lucide-react';
import { toast } from 'sonner';
import { compressImageToTargetKB } from '@/lib/image-engine';
import { formatBytes, imageFilename } from '@/lib/file-selection';
import { DownloadActions } from '@/components/DownloadActions';
import { FileUploader, type FileItem } from '@/components/FileUploader';

export function ImageTargetStudio({ target }: { target: 20 | 50 }) {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<{ file: File; url: string } | null>(null);
  useEffect(() => () => {
    if (result) URL.revokeObjectURL(result.url);
  }, [result]);

  function select(next: FileItem[]) {
    setFiles(next);
    setResult(null);
  }

  async function compress() {
    if (!files.length) return;
    setProcessing(true);
    try {
      const file = await compressImageToTargetKB(files[0].file, target);
      setResult({ file, url: URL.createObjectURL(file) });
    } catch {
      toast.error('Could not compress this image. Try a JPG, PNG or WebP file.');
    } finally {
      setProcessing(false);
    }
  }

  return (
    <div className="space-y-5">
      <FileUploader kind="image" files={files} isProcessing={processing}
        onFilesSelected={select} onRemoveFile={() => select([])} />
      {!!files.length && !result && <button type="button" className="fz-btn-primary w-full"
        disabled={processing} onClick={compress}><Minimize2 size={18} />Compress to {target} KB</button>}
      {result && <div className="space-y-4">
        <div className="fz-result-row">
          <div className="fz-file-label" role="status">
            <strong>{formatBytes(files[0].file.size)} → {formatBytes(result.file.size)}</strong>
            <span>{result.file.size <= target * 1024 ? 'Within the ' + target + ' KB limit' : 'Above the target. Try resizing the original first.'}</span>
          </div>
          <DownloadActions source={result.file} fileName={imageFilename('compressed-' + target + 'kb.jpg', result.file.type)} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[files[0].previewUrl, result.url].map((url, index) => url && <figure key={url} className="text-sm text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url} className="w-full h-48 rounded-xl object-contain bg-slate-50 mb-2" alt={index ? 'Compressed image' : 'Original image'} />
            <figcaption>{index ? 'Compressed' : 'Original'}</figcaption>
          </figure>)}
        </div>
      </div>}
    </div>
  );
}
