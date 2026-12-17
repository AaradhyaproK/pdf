'use client';

import { useReleaseUrl } from '@/lib/use-release-url';
import { DownloadActions } from '@/components/DownloadActions';
import { useState } from 'react';
import { ToolLayout } from '@/components/ToolLayout';
import { FileUploader, FileItem } from '@/components/FileUploader';
import { mergePDFs } from '@/lib/pdf-engine';
import { toast } from 'sonner';
import { Combine, CheckCircle2, Sparkles, AlertCircle } from 'lucide-react';
import { FileReadyModal } from '@/components/FileReadyModal';
import { renderPDFPageToImage } from '@/lib/pdf-engine';

export default function MergePDFPage() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  useReleaseUrl(downloadUrl);
  const [mergedSizeKb, setMergedSizeKb] = useState<number | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function updateFiles(next: FileItem[]) {
    setFiles(next);
    setDownloadUrl(null);
    setPreviewUrl(null);
    setMergedSizeKb(null);
    setIsModalOpen(false);
  }

  const handleMerge = async () => {
    if (files.length < 2) {
      toast.error('Please upload at least 2 files to merge.');
      return;
    }

    setIsProcessing(true);
    try {
      const rawFiles = files.map((f) => f.file);
      const mergedBytes = await mergePDFs(rawFiles);
      const sizeKb = Math.round(mergedBytes.byteLength / 1024);
      setMergedSizeKb(sizeKb);
      const blob = new Blob([new Uint8Array(mergedBytes)], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      setDownloadUrl(url);

      // Generate visual page 1 preview
      try {
        const dummy = new File([blob], 'merged-document.pdf', { type: 'application/pdf' });
        const rendered = await renderPDFPageToImage(dummy, 1, 1.2);
        setPreviewUrl(rendered.dataUrl);
      } catch (e) {
        console.warn('Merge preview render error:', e);
      }

      setIsModalOpen(true);
      toast.success('PDF files merged successfully!');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to merge PDF files.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <ToolLayout
      slug="/pdf/merge"
      title="Merge PDF files"
      subtitle="Combine PDFs and images into one document. Add files, arrange them in order and save one PDF."
    >
      <div className="space-y-5">
        <FileUploader
          kind="document"
          multiple={true}
          files={files}
          isProcessing={isProcessing}
          onFilesSelected={updateFiles}
          onRemoveFile={(id) => updateFiles(files.filter((f) => f.id !== id))}
          onReorderFiles={updateFiles}
        />

        {files.length === 1 && (
          <div className="p-3.5 rounded-[12px] bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Add <strong>one more file</strong> to merge.</span>
          </div>
        )}

        {files.length > 1 && (
          <button
            onClick={handleMerge}
            disabled={isProcessing}
            className="w-full py-4 fz-btn-primary text-sm sm:text-base disabled:opacity-50"
          >
            {isProcessing ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>Merging files…</span>
              </>
            ) : (
              <>
                <Combine className="w-5 h-5" />
                <span>Merge {files.length} files</span>
              </>
            )}
          </button>
        )}

        {downloadUrl && (
          <div className="p-5 sm:p-6 rounded-[12px] sm:rounded-[14px] bg-[#f0fdf4] border border-[#bbf7d0] text-[#15803d] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
            <div className="flex items-center gap-3 text-left w-full sm:w-auto">
              <div className="w-10 h-10 rounded-[12px] bg-[#242322] text-white flex items-center justify-center shrink-0 shadow-sm">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-black text-sm sm:text-base text-[#242322] flex items-center gap-1.5">
                  <span>Merged PDF ready</span>
                </h4>
                <p className="text-xs text-[#474542] font-medium">
                  Combined {files.length} files into one document.
                </p>
              </div>
            </div>

            <DownloadActions source={downloadUrl} fileName="merged-document.pdf" />
          </div>
        )}

        <FileReadyModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          downloadUrl={downloadUrl}
          fileName="merged-document.pdf"
          fileSizeKb={mergedSizeKb}
          previewUrl={previewUrl}
          fileType="pdf"
          title="Your Merged PDF is Ready"
          subtitle={`Successfully combined ${files.length} files into one PDF.`}
          onReset={() => {
            setFiles([]);
            setDownloadUrl(null);
            setPreviewUrl(null);
          }}
        />
      </div>
    </ToolLayout>
  );
}
