'use client';

import { useReleaseUrl } from '@/lib/use-release-url';
import { DownloadActions } from '@/components/DownloadActions';
import { useState } from 'react';
import { ToolLayout } from '@/components/ToolLayout';
import { FileUploader, FileItem } from '@/components/FileUploader';
import { convertDocxToPdf } from '@/lib/pdf-word-engine';
import { FileText, CheckCircle2, Sparkles, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { FileReadyModal } from '@/components/FileReadyModal';
import { renderPDFPageToImage } from '@/lib/pdf-engine';

export default function WordToPdfPage() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  useReleaseUrl(downloadUrl);
  const [downloadName, setDownloadName] = useState('converted-document.pdf');
  const [stats, setStats] = useState<{ pageCount: number; fileSizeKB: number } | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleFilesChange = (selected: FileItem[]) => {
    setFiles(selected);
    setPreviewUrl(null);
    setDownloadUrl(null);
    setStats(null);
  };

  const handleReset = () => {
    setFiles([]);
    setDownloadUrl(null);
    setStats(null);
  };

  const handleConvert = async () => {
    if (files.length === 0) {
      toast.error('Please upload a Word document first.');
      return;
    }

    const file = files[0].file;
    if (!file.name.toLowerCase().endsWith('.docx')) {
      toast.error('Please upload a Microsoft Word document (.docx).');
      return;
    }

    setIsProcessing(true);
    try {
      const result = await convertDocxToPdf(file, {
        pageSize: 'A4',
        orientation: 'portrait',
        margin: 'normal',
        fontFamily: 'Helvetica',
        includePageNumbers: true,
      });

      const blob = new Blob([new Uint8Array(result.pdfBytes)], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const baseName = file.name.replace(/\.[^/.]+$/, '');
      const outName = `${baseName}.pdf`;

      setDownloadUrl(url);
      setDownloadName(outName);
      setStats({
        pageCount: result.pageCount,
        fileSizeKB: Math.round(blob.size / 1024),
      });

      // Generate preview of page 1
      try {
        const dummy = new File([blob], outName, { type: 'application/pdf' });
        const rendered = await renderPDFPageToImage(dummy, 1, 1.2);
        setPreviewUrl(rendered.dataUrl);
      } catch (e) {
        console.warn('Word to PDF preview render error:', e);
      }

      setIsModalOpen(true);
      toast.success('Word document successfully converted to PDF!');
    } catch (err: any) {
      console.error('Word to PDF conversion error:', err);
      toast.error(err?.message || 'Failed to convert Word document to PDF.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <ToolLayout
      slug="/pdf/word-to-pdf"
      title="Word to PDF converter"
      subtitle="Convert a DOCX document into a PDF you can print or share."
    >
      <div className="space-y-5">
        <FileUploader
          kind="word"
          multiple={false}
          files={files}
          isProcessing={isProcessing}
          onFilesSelected={handleFilesChange}
          onRemoveFile={handleReset}
        />

        {files.length > 0 && !downloadUrl && (
          <button
            onClick={handleConvert}
            disabled={isProcessing}
            className="w-full py-4 fz-btn-primary text-sm sm:text-base disabled:opacity-50"
          >
            {isProcessing ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>Converting Word to PDF...</span>
              </>
            ) : (
              <>
                <FileText className="w-5 h-5" />
                <span>Convert Word to PDF</span>
              </>
            )}
          </button>
        )}

        {downloadUrl && (
          <div className="p-5 sm:p-6 rounded-[12px] sm:rounded-[14px] bg-[#f0fdf4] border border-[#bbf7d0] text-[#15803d] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md animate-in fade-in duration-200">
            <div className="flex items-center gap-3 text-left w-full sm:w-auto">
              <div className="w-10 h-10 rounded-[12px] bg-[#242322] text-white flex items-center justify-center shrink-0 shadow-sm">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-black text-sm sm:text-base text-[#242322] flex items-center gap-1.5">
                  <span>PDF Document Ready!</span>
                </h4>
                <p className="text-xs text-[#474542] font-medium">
                  {stats
                    ? `${stats.pageCount} page(s) • ${stats.fileSizeKB} KB`
                    : 'Converted 100% locally with zero server file uploads.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-3.5 rounded-[12px] border border-[#e6e3dd] hover:bg-[#f5f4f1] text-[#474542] font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5"
                title="Convert another Word file"
              >
                <RefreshCw className="w-4 h-4" />
                <span className="hidden sm:inline">New File</span>
              </button>

              <DownloadActions source={downloadUrl} fileName={downloadName} />
            </div>
          </div>
        )}

        <FileReadyModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          downloadUrl={downloadUrl}
          fileName={downloadName}
          fileSizeKb={stats?.fileSizeKB || null}
          previewUrl={previewUrl}
          fileType="pdf"
          title="Your PDF Document is Ready"
          subtitle={`Converted from Microsoft Word (.docx) into crisp vector PDF with zero cloud uploads.`}
          onReset={handleReset}
        />
      </div>
    </ToolLayout>
  );
}
