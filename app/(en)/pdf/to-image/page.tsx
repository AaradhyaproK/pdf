'use client';

import { useEffect, useRef, useState } from 'react';
import { ToolLayout } from '@/components/ToolLayout';
import { FileUploader, FileItem } from '@/components/FileUploader';
import { renderPDFPagesToImages } from '@/lib/pdf-engine';
import { PDFPageGridList } from '@/components/PDFPageGridList';
import JSZip from 'jszip';
import { toast } from 'sonner';
import { Download, FileImage } from 'lucide-react';

export default function PDFToImagePage() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [format, setFormat] = useState<'png' | 'jpeg'>('png');
  const [isProcessing, setIsProcessing] = useState(false);
  const [renderedImages, setRenderedImages] = useState<{ pageNumber: number; dataUrl: string }[]>([]);
  const [zipUrl, setZipUrl] = useState<string | null>(null);

  const task = useRef(0);
  const extension = format === 'png' ? 'png' : 'jpg';
  useEffect(() => () => { if (zipUrl) URL.revokeObjectURL(zipUrl); }, [zipUrl]);

  const handleFileSelect = async (selected: FileItem[]) => {
    const current = ++task.current;
    setFiles(selected);
    setRenderedImages([]);
    setZipUrl(null);

    setIsProcessing(selected.length > 0);
    if (selected.length > 0) {
      try {
        const images = await renderPDFPagesToImages(selected[0].file, 1.5, format === 'png' ? 'image/png' : 'image/jpeg');
        if (current === task.current) setRenderedImages(images);
      } catch {
        if (current === task.current) toast.error('Failed to render PDF page thumbnails.');
      } finally {
        if (current === task.current) setIsProcessing(false);
      }
    }
  };

  const handleConvert = async () => {
    if (files.length === 0) {
      toast.error('Please upload a PDF file.');
      return;
    }

    const current = ++task.current;
    setIsProcessing(true);
    setZipUrl(null);

    try {
      const mimeType = format === 'png' ? 'image/png' : 'image/jpeg';
      const images = renderedImages[0]?.dataUrl.startsWith('data:' + mimeType + ';')
        ? renderedImages
        : await renderPDFPagesToImages(files[0].file, 1.5, mimeType);
      if (current !== task.current) return;
      if (!images.length || images.some(img => !img.dataUrl.startsWith('data:' + mimeType + ';'))) {
        throw new Error('The browser could not export the selected format. Try a smaller PDF.');
      }
      setRenderedImages(images);

      // Create ZIP archive
      const zip = new JSZip();
      const folder = zip.folder('pdf-pages');

      images.forEach((img) => {
        const base64Data = img.dataUrl.replace(/^data:image\/(png|jpeg);base64,/, '');
        folder?.file(`page-${img.pageNumber}.${extension}`, base64Data, { base64: true });
      });

      const zipContent = await zip.generateAsync({ type: 'blob' });
      if (current !== task.current) return;
      setZipUrl(URL.createObjectURL(zipContent));

      toast.success(`Converted ${images.length} PDF pages to images!`);
    } catch (err) {
      if (current === task.current) toast.error(err instanceof Error ? err.message : 'Failed to convert PDF pages.');
    } finally {
      if (current === task.current) setIsProcessing(false);
    }
  };

  return (
    <ToolLayout
      slug="/pdf/to-image"
      title="Convert PDF to High-Res JPG/PNG"
      subtitle="Export PDF pages into crisp, high-resolution PNG or JPG images. Download single images or batch ZIP."
    >
      <div className="space-y-6">
        <FileUploader
          accept="application/pdf"
          multiple={false}
          files={files}
          onFilesSelected={handleFileSelect}
          onRemoveFile={() => void handleFileSelect([])}
          title="Upload PDF document to convert to images"
        />

        {renderedImages.length > 0 && (
          <div className="space-y-6">
            <PDFPageGridList
              title="PDF Pages Preview"
              pages={renderedImages}
              selectable={false}
            />

            <div className="space-y-4 pt-4 border-t border-[#e6e3dd]">
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-wider text-[#5c5955] flex items-center gap-1.5">
                  <FileImage className="w-4 h-4 text-[#b8322c]" />
                  Select Output Format
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    disabled={isProcessing}
                    aria-pressed={format === 'png'}
                    onClick={() => { setFormat('png'); setZipUrl(null); }}
                    className={`p-3 rounded-[10px] border font-medium text-sm transition-colors cursor-pointer ${
                      format === 'png'
                        ? 'border-[#242322] bg-[#f5f4f1] text-[#242322]'
                        : 'border-[#e6e3dd] text-[#474542] hover:border-[#242322]'
                    }`}
                  >
                    PNG (High Quality)
                  </button>
                  <button
                    type="button"
                    disabled={isProcessing}
                    aria-pressed={format === 'jpeg'}
                    onClick={() => { setFormat('jpeg'); setZipUrl(null); }}
                    className={`p-3 rounded-[10px] border font-medium text-sm transition-colors cursor-pointer ${
                      format === 'jpeg'
                        ? 'border-[#242322] bg-[#f5f4f1] text-[#242322]'
                        : 'border-[#e6e3dd] text-[#474542] hover:border-[#242322]'
                    }`}
                  >
                    JPG (Compact Size)
                  </button>
                </div>
              </div>

              <button
                onClick={handleConvert}
                disabled={isProcessing}
                className="w-full py-4 fz-btn-primary text-base"
              >
                {isProcessing ? 'Processing PDF Pages...' : `Convert ${renderedImages.length} Pages to ${format.toUpperCase()}`}
              </button>
            </div>
          </div>
        )}

        {zipUrl && renderedImages.length > 0 && (
          <div className="space-y-6 pt-4 border-t border-[#e6e3dd] animate-in fade-in duration-200">
            <div className="p-5 rounded-[14px] bg-[#f0fdf4] border border-[#bbf7d0] text-[#15803d] flex flex-wrap items-center justify-between gap-4">
              <div>
                <h4 className="font-bold">Rendered {renderedImages.length} Pages!</h4>
                <p className="text-xs text-[#15803d]">Download single page images or complete ZIP archive.</p>
              </div>
              <a
                href={zipUrl}
                download="pdf-page-images.zip"
                className="px-6 py-3 rounded-[12px] bg-[#242322] hover:bg-[#141413] text-white font-bold text-sm shadow-md flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download ZIP Archive</span>
              </a>
            </div>
            <div className="flex flex-wrap gap-2" aria-label="Download individual pages" role="group">
              {renderedImages.map(image => (
                <a key={image.pageNumber} href={image.dataUrl} download={'page-' + image.pageNumber + '.' + extension}
                  className="fz-btn-secondary">
                  <Download size={15} aria-hidden="true" /> Page {image.pageNumber}.{extension}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
}
