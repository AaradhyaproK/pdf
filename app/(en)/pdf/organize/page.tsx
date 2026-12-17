'use client';

import { useReleaseUrl } from '@/lib/use-release-url';
import { DownloadActions } from '@/components/DownloadActions';
import { useState } from 'react';
import { ToolLayout } from '@/components/ToolLayout';
import { FileUploader, FileItem } from '@/components/FileUploader';
import { renderPDFPagesToImages, organizePDFPages } from '@/lib/pdf-engine';
import { PDFPageGridList } from '@/components/PDFPageGridList';
import { toast } from 'sonner';

interface VisualPageCard {
  originalIndex: number;
  dataUrl: string;
  rotation: number;
}

export default function OrganizePDFPage() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [pageCards, setPageCards] = useState<VisualPageCard[]>([]);
  const [isLoadingPages, setIsLoadingPages] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  useReleaseUrl(downloadUrl);

  const handleFileSelect = async (selected: FileItem[]) => {
    setFiles(selected);
    setDownloadUrl(null);
    setPageCards([]);
    if (!selected.length) return;

    setIsLoadingPages(true);
    try {
      const rendered = await renderPDFPagesToImages(selected[0].file, 1.0);
      setPageCards(
        rendered.map((r, idx) => ({
          originalIndex: idx,
          dataUrl: r.dataUrl,
          rotation: 0,
        }))
      );
    } catch (err: any) {
      toast.error('Failed to render PDF page thumbnails.');
    } finally {
      setIsLoadingPages(false);
    }
  };

  const rotatePageCard = (index: number) => {
    const updated = [...pageCards];
    updated[index].rotation = (updated[index].rotation + 90) % 360;
    setDownloadUrl(null);
    setPageCards(updated);
  };

  const deletePageCard = (index: number) => {
    setDownloadUrl(null);
    setPageCards(pageCards.filter((_, idx) => idx !== index));
  };

  const movePageCard = (index: number, direction: 'left' | 'right') => {
    const updated = [...pageCards];
    const targetIdx = direction === 'left' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= updated.length) return;
    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;
    setDownloadUrl(null);
    setPageCards(updated);
  };

  const handleSaveOrganized = async () => {
    if (pageCards.length === 0) {
      toast.error('No pages remaining to save.');
      return;
    }

    setIsProcessing(true);
    try {
      const pageOps = pageCards.map((card) => ({
        originalIndex: card.originalIndex,
        rotation: card.rotation,
      }));
      const organizedBytes = await organizePDFPages(files[0].file, pageOps);
      const blob = new Blob([new Uint8Array(organizedBytes)], { type: 'application/pdf' });
      setDownloadUrl(URL.createObjectURL(blob));
      toast.success('Organized PDF created successfully!');
    } catch (err: any) {
      toast.error(err?.message || 'Failed to organize PDF.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <ToolLayout
      slug="/pdf/organize"
      title="Organize PDF pages"
      subtitle="Preview, rotate, reorder and remove pages before downloading a new PDF."
    >
      <div className="space-y-6">
        <FileUploader
          kind="pdf"
          multiple={false}
          files={files}
          isProcessing={isProcessing || isLoadingPages}
          onFilesSelected={handleFileSelect}
          onRemoveFile={() => {
            setFiles([]);
            setPageCards([]);
            setDownloadUrl(null);
          }}
        />

        {isLoadingPages && (
          <div className="py-8 text-center text-[#5c5955] animate-pulse text-sm font-medium">
            Rendering PDF page thumbnails locally...
          </div>
        )}

        {pageCards.length > 0 && !isLoadingPages && (
          <div className="space-y-6 pt-4 border-t border-[#e6e3dd]">
            <PDFPageGridList
              title="Organize PDF Page Layout"
              pages={pageCards.map((card, idx) => ({
                pageNumber: idx + 1,
                dataUrl: card.dataUrl,
                rotation: card.rotation,
              }))}
              onRotatePage={rotatePageCard}
              onMovePage={movePageCard}
              onDeletePage={deletePageCard}
              reorderable={true}
              deletable={true}
              selectable={false}
            />

            <button
              onClick={handleSaveOrganized}
              disabled={isProcessing}
              className="fz-action w-full py-4 rounded-[12px] bg-[#242322] hover:bg-[#141413] text-white font-extrabold text-base shadow-md transition-all cursor-pointer"
            >
              {isProcessing ? 'Generating Organized PDF...' : 'Save Organized PDF'}
            </button>
          </div>
        )}

        {downloadUrl && (
          <div className="p-6 rounded-[14px] bg-[#f0fdf4] border border-[#bbf7d0] text-[#15803d] flex flex-col sm:flex-row items-center justify-between gap-4 animate-in fade-in duration-200">
            <div>
              <h4 className="font-bold text-base text-[#15803d]">Organized PDF Ready!</h4>
              <p className="text-xs text-[#15803d]">Exported new page layout structure cleanly.</p>
            </div>
            <DownloadActions source={downloadUrl} fileName="organized-document.pdf" />
          </div>
        )}
      </div>
    </ToolLayout>
  );
}
