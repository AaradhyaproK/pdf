'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { FilePicker } from '@/components/FilePicker';
import { useState, useRef, useEffect } from 'react';
import { ToolLayout } from '@/components/ToolLayout';
import { toast } from 'sonner';
import { DownloadActions } from '@/components/DownloadActions';
import {
  RefreshCw,
  Camera,
  MoveUp,
  MoveDown,
  Trash2,
  Sparkles,
  FileText,
  Plus,
  Download,
  Image as ImageIcon,
  Contrast,
  X,
  RotateCw,
  Check,
  Sun,
  Crop,
} from 'lucide-react';
import type { Point } from '@/components/DocCropperModal';

const DocCropperModal = dynamic(
  () => import('@/components/DocCropperModal').then((mod) => mod.DocCropperModal),
  { ssr: false }
);

export type FilterType = 'original' | 'bw_scan' | 'grayscale' | 'magic_color';
export type QualityPreset = 'balanced' | 'high' | 'compact' | 'ultra';
export type PageSizeType = 'a4' | 'letter' | 'legal' | 'executive' | 'fit';
export type OrientationType = 'auto' | 'portrait' | 'landscape';

interface QualityConfig {
  maxDimension: number;
  jpegQuality: number;
  label: string;
}

const QUALITY_PRESETS: Record<QualityPreset, QualityConfig> = {
  balanced: {
    maxDimension: 1920,
    jpegQuality: 0.8,
    label: 'Balanced',
  },
  compact: {
    maxDimension: 1280,
    jpegQuality: 0.65,
    label: 'Compact',
  },
  high: {
    maxDimension: 2800,
    jpegQuality: 0.92,
    label: 'HD Print',
  },
  ultra: {
    maxDimension: 1024,
    jpegQuality: 0.5,
    label: 'Ultra Small',
  },
};

const SCAN_FILTERS: { id: FilterType; label: string; icon: any }[] = [
  { id: 'original', label: 'Original', icon: ImageIcon },
  { id: 'bw_scan', label: 'B&W Scan', icon: FileText },
  { id: 'grayscale', label: 'Grayscale', icon: Contrast },
  { id: 'magic_color', label: 'Color Boost', icon: Sparkles },
];

interface MediaItem {
  id: string;
  file: File;
  type: 'image' | 'pdf_page';
  previewUrl: string;
  originalUrl: string;
  cropPoints?: Point[];
  placeholder?: boolean;
  pageIndex?: number;
  pageNumber?: number;
  totalPages?: number;
  name: string;
  sizeFormatted: string;
  rotation: number;
  filter: FilterType;
}

function createPdfPlaceholder(pageNum: number, totalPages: number, fileName: string): string {
  if (typeof document === 'undefined') return '';
  const canvas = document.createElement('canvas');
  canvas.width = 600;
  canvas.height = 848;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 600, 848);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 4;
    ctx.strokeRect(12, 12, 576, 824);

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(30, 30, 540, 90);

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(`PDF Page ${pageNum} of ${totalPages}`, 50, 82);

    ctx.fillStyle = '#64748b';
    ctx.font = '16px sans-serif';
    const cleanName = fileName.length > 40 ? fileName.substring(0, 37) + '...' : fileName;
    ctx.fillText(cleanName, 50, 160);

    ctx.fillStyle = '#e2e8f0';
    for (let y = 200; y < 800; y += 26) {
      const lineW = 200 + ((y * 17) % 300);
      ctx.fillRect(50, y, Math.min(500, lineW), 10);
    }
  }
  return canvas.toDataURL('image/png');
}

export default function PicsToPDFPage() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [pageSize, setPageSize] = useState<PageSizeType>('a4');
  const [orientation, setOrientation] = useState<OrientationType>('portrait');
  const [margin, setMargin] = useState<number>(20);
  const [qualityPreset, setQualityPreset] = useState<QualityPreset>('balanced');
  const [globalFilter, setGlobalFilter] = useState<FilterType>('original');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [loadingFiles, setLoadingFiles] = useState<boolean>(false);

  // Modals state
  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);
  const [previewIndex, setPreviewIndex] = useState<number>(0);
  const [result, setResult] = useState<{ items: MediaItem[]; settings: string; blob: Blob } | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const settings = [pageSize, orientation, margin, qualityPreset].join(':');
  const ready = result?.items === items && result.settings === settings ? result.blob : null;
  const [cropItem, setCropItem] = useState<MediaItem | null>(null);

  // Lock body background scroll when preview popup is open on mobile
  useEffect(() => {
    if (isPreviewOpen || cropItem !== null) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, [isPreviewOpen, cropItem]);

  const handleSaveCrop = (croppedUrl: string, savedPoints: Point[]) => {
    if (!cropItem) return;
    setItems((prev) =>
      prev.map((it) =>
        it.id === cropItem.id
          ? { ...it, previewUrl: croppedUrl, cropPoints: savedPoints }
          : it
      )
    );
    toast.success('Document edges cropped & adjusted!');
    setCropItem(null);
  };

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  // Drag and Drop state
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleFileChange = async (filesToProcess: File[]) => {
    if (!filesToProcess.length) return;

    setLoadingFiles(true);
    toast.info('Processing images & pages...');

    const newItems: MediaItem[] = [];

    for (const source of filesToProcess) {
      let f = source;
      if (/\.hei[cf]$/i.test(source.name)) {
        try {
          const { convertHEICToJPG } = await import('@/lib/image-engine');
          const jpg = await convertHEICToJPG(source);
          f = new File([jpg], source.name.replace(/\.hei[cf]$/i, '.jpg'), { type: 'image/jpeg' });
        } catch {
          toast.error('Could not decode ' + source.name);
          continue;
        }
      }
      const isImage = f.type.startsWith('image/') || /\.(jpe?g|png|webp)$/i.test(f.name);
      const isPdf = f.type === 'application/pdf' || /\.pdf$/i.test(f.name);

      if (!isImage && !isPdf) continue;

      if (isImage) {
        const objUrl = URL.createObjectURL(f);
        newItems.push({
          id: `img_${Math.random()}_${Date.now()}`,
          file: f,
          type: 'image',
          previewUrl: objUrl,
          originalUrl: objUrl,
          name: f.name,
          sizeFormatted: formatFileSize(f.size),
          rotation: 0,
          filter: globalFilter,
        });
      } else if (isPdf) {
        try {
          const { renderPDFPagesToImages } = await import('@/lib/pdf-engine');
          const pageImages = await renderPDFPagesToImages(f, 1.2);
          for (let pIdx = 0; pIdx < pageImages.length; pIdx++) {
            const pageUrl = pageImages[pIdx].dataUrl;
            newItems.push({
              id: `pdf_page_${Math.random()}_${pIdx}`,
              file: f,
              type: 'pdf_page',
              previewUrl: pageUrl,
              originalUrl: pageUrl,
              pageIndex: pIdx,
              pageNumber: pIdx + 1,
              totalPages: pageImages.length,
              name: f.name,
              sizeFormatted: formatFileSize(f.size),
              rotation: 0,
              filter: globalFilter,
            });
          }
        } catch {
          try {
            const { PDFDocument } = await import('pdf-lib');
            const pdfDoc = await PDFDocument.load(await f.arrayBuffer());
            const totalP = pdfDoc.getPageCount();
            for (let pIdx = 0; pIdx < totalP; pIdx++) {
              const placeholderUrl = createPdfPlaceholder(pIdx + 1, totalP, f.name);
              newItems.push({
                id: `pdf_page_${Math.random()}_${pIdx}`,
                file: f,
                type: 'pdf_page',
                previewUrl: placeholderUrl,
                originalUrl: placeholderUrl,
                placeholder: true,
                pageIndex: pIdx,
                pageNumber: pIdx + 1,
                totalPages: totalP,
                name: f.name,
                sizeFormatted: formatFileSize(f.size),
                rotation: 0,
                filter: globalFilter,
              });
            }
          } catch {
            toast.error('Could not open ' + f.name + '. Try an unlocked, valid PDF.');
          }
        }
      }
    }

    if (!newItems.length) {
      toast.error('Please select valid image files or PDFs.');
      setLoadingFiles(false);
      return;
    }

    setItems((prev) => [...prev, ...newItems]);
    setLoadingFiles(false);
    toast.success(`Added ${newItems.length} page(s).`);
  };

  const handleGlobalFilterChange = (filter: FilterType) => {
    setGlobalFilter(filter);
    setItems((prev) =>
      prev.map((item) => ({
        ...item,
        filter: filter,
      }))
    );
  };

  const handleItemFilterChange = (id: string, filter: FilterType) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, filter } : item))
    );
  };

  const handleRotate = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, rotation: (item.rotation + 90) % 360 } : item
      )
    );
  };

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', index.toString());
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === dropIndex) return;

    const newItems = [...items];
    const draggedItem = newItems[draggedIndex];
    newItems.splice(draggedIndex, 1);
    newItems.splice(dropIndex, 0, draggedItem);

    setItems(newItems);
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const newItems = [...items];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= newItems.length) return;
    const temp = newItems[index];
    newItems[index] = newItems[targetIdx];
    newItems[targetIdx] = temp;
    setItems(newItems);
  };

  const handleRemove = (id: string) => {
    const item = items.find(page => page.id === id);
    if (item) for (const url of new Set([item.previewUrl, item.originalUrl])) {
      if (url.startsWith('blob:')) URL.revokeObjectURL(url);
    }
    setItems(items.filter((page) => page.id !== id));
    setResult(null);
  };

  const handleResetAll = () => {
    for (const url of new Set(items.flatMap(item => [item.previewUrl, item.originalUrl]))) {
      if (url.startsWith('blob:')) URL.revokeObjectURL(url);
    }

    setItems([]);
    setLoadingFiles(false);
    setIsGenerating(false);
    setPreviewIndex(0);
    setIsPreviewOpen(false);
    setCropItem(null);
    setResult(null);
    setOrientation('portrait');

    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';

    toast.success('Workspace reset. All pages cleared.');
  };

  const processImageToJpegBytes = (
    srcUrl: string,
    filter: FilterType,
    rotation: number,
    qualityKey: QualityPreset
  ): Promise<{ bytes: Uint8Array; width: number; height: number }> => {
    return new Promise((resolve, reject) => {
      const config = QUALITY_PRESETS[qualityKey];
      const img = new Image();
      img.crossOrigin = 'anonymous';

      img.onload = () => {
        let srcW = img.naturalWidth || img.width;
        let srcH = img.naturalHeight || img.height;

        const isRotated90 = Math.abs(rotation % 180) === 90;
        if (!srcW || !srcH) { reject(new Error('Empty image')); return; }
        let targetW = isRotated90 ? srcH : srcW;
        let targetH = isRotated90 ? srcW : srcH;

        if (Math.max(targetW, targetH) > config.maxDimension) {
          const scale = config.maxDimension / Math.max(targetW, targetH);
          targetW = Math.max(1, Math.round(targetW * scale));
          targetH = Math.max(1, Math.round(targetH * scale));
        }

        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');

        if (!ctx) {
          reject(new Error('Canvas 2D context unavailable'));
          return;
        }

        // Fill background with pure white (#ffffff)
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.save();

        // Apply native hardware-accelerated canvas filter matching CSS preview filter exactly
        if (filter !== 'original') {
          ctx.filter = getCssFilter(filter);
        }

        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate((rotation * Math.PI) / 180);

        const drawW = isRotated90 ? canvas.height : canvas.width;
        const drawH = isRotated90 ? canvas.width : canvas.height;
        ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
        ctx.restore();

        // Fallback for environments where ctx.filter is not supported
        if (filter !== 'original' && typeof ctx.filter === 'undefined') {
          const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const data = imgData.data;

          for (let i = 0; i < data.length; i += 4) {
            const r = data[i], g = data[i + 1], b = data[i + 2];
            if (filter === 'grayscale') {
              const gray = 0.299 * r + 0.587 * g + 0.114 * b;
              data[i] = gray; data[i + 1] = gray; data[i + 2] = gray;
            } else if (filter === 'bw_scan') {
              const gray = 0.299 * r + 0.587 * g + 0.114 * b;
              const bw = gray > 140 ? 255 : Math.max(0, Math.min(255, gray * 0.85 - 15));
              data[i] = bw; data[i + 1] = bw; data[i + 2] = bw;
            } else if (filter === 'magic_color') {
              const gray = 0.299 * r + 0.587 * g + 0.114 * b;
              const factor = 1.2;
              data[i] = Math.min(255, Math.max(0, (r - 128) * factor + 128));
              data[i + 1] = Math.min(255, Math.max(0, (g - 128) * factor + 128));
              data[i + 2] = Math.min(255, Math.max(0, (b - 128) * factor + 128));
            }
          }
          ctx.putImageData(imgData, 0, 0);
        }

        const highResJpegQuality = Math.max(0.92, config.jpegQuality);
        const jpegDataUrl = canvas.toDataURL('image/jpeg', highResJpegQuality);
        const jpegBase64 = jpegDataUrl.split(',')[1];
        const jpegBytes = Uint8Array.from(atob(jpegBase64), (c) => c.charCodeAt(0));

        resolve({
          bytes: jpegBytes,
          width: canvas.width,
          height: canvas.height,
        });
      };

      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = srcUrl;
    });
  };

  const handleGeneratePDF = async () => {
    if (!items.length) return;
    setIsPreviewOpen(false);
    setIsGenerating(true);
    setResult(null);

    try {
      const { PDFDocument, PageSizes } = await import('pdf-lib');
      const outPdfDoc = await PDFDocument.create();
      const originalPdfs = new Map<File, Awaited<ReturnType<typeof PDFDocument.load>>>();

      for (let i = 0; i < items.length; i++) {
        const item = items[i];

        // Never export a placeholder in place of a real page. Preserve untouched
        // PDF pages as vectors (including searchable text) when mixing files.
        if (item.type === 'pdf_page' && item.pageIndex !== undefined &&
            (item.placeholder || (!item.cropPoints && !item.rotation && item.filter === 'original'))) {
          let original = originalPdfs.get(item.file);
          if (!original) {
            original = await PDFDocument.load(await item.file.arrayBuffer());
            originalPdfs.set(item.file, original);
          }
          const [page] = await outPdfDoc.copyPages(original, [item.pageIndex]);
          outPdfDoc.addPage(page);
        } else if (item.previewUrl) {
          const srcUrl = item.previewUrl;
          const { bytes, width: imgWidth, height: imgHeight } = await processImageToJpegBytes(
            srcUrl,
            item.filter,
            item.rotation,
            qualityPreset
          );

          const embeddedImage = await outPdfDoc.embedJpg(bytes);

          let baseW = 595.28; // A4
          let baseH = 841.89;

          if (pageSize === 'letter') {
            baseW = PageSizes.Letter[0];
            baseH = PageSizes.Letter[1];
          } else if (pageSize === 'legal') {
            baseW = PageSizes.Legal[0];
            baseH = PageSizes.Legal[1];
          } else if (pageSize === 'executive') {
            baseW = 522;
            baseH = 756;
          } else if (pageSize === 'fit') {
            baseW = imgWidth + margin * 2;
            baseH = imgHeight + margin * 2;
          }

          let finalPageW = baseW;
          let finalPageH = baseH;

          if (pageSize !== 'fit') {
            if (orientation === 'landscape') {
              finalPageW = Math.max(baseW, baseH);
              finalPageH = Math.min(baseW, baseH);
            } else if (orientation === 'portrait') {
              finalPageW = Math.min(baseW, baseH);
              finalPageH = Math.max(baseW, baseH);
            } else if (orientation === 'auto') {
              if (imgWidth > imgHeight) {
                finalPageW = Math.max(baseW, baseH);
                finalPageH = Math.min(baseW, baseH);
              } else {
                finalPageW = Math.min(baseW, baseH);
                finalPageH = Math.max(baseW, baseH);
              }
            }
          }

          const page = outPdfDoc.addPage([finalPageW, finalPageH]);

          const maxDrawW = finalPageW - margin * 2;
          const maxDrawH = finalPageH - margin * 2;
          const scale = Math.min(maxDrawW / imgWidth, maxDrawH / imgHeight, 1);

          const drawW = imgWidth * scale;
          const drawH = imgHeight * scale;
          const drawX = (finalPageW - drawW) / 2;
          const drawY = (finalPageH - drawH) / 2;

          page.drawImage(embeddedImage, {
            x: drawX,
            y: drawY,
            width: drawW,
            height: drawH,
          });
        }
      }

      const pdfBytes = await outPdfDoc.save();
      setResult({ items, settings, blob: new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' }) });
      requestAnimationFrame(() => resultRef.current?.querySelector('button')?.focus({ preventScroll: true }));

    } catch {
      toast.error('Failed to generate PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const getCssFilter = (filter: FilterType) => {
    if (filter === 'bw_scan') return 'grayscale(100%) contrast(200%) brightness(108%)';
    if (filter === 'grayscale') return 'grayscale(100%) contrast(120%)';
    if (filter === 'magic_color') return 'contrast(135%) saturate(145%) brightness(105%)';
    return 'none';
  };

  useEffect(() => {
    if (isPreviewOpen) {
      const timer = setTimeout(() => {
        const el = document.getElementById(`full-view-page-${previewIndex}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [isPreviewOpen, previewIndex]);

  const openPreview = (startIndex: number = 0) => {
    setPreviewIndex(startIndex);
    setIsPreviewOpen(true);
  };

  return (
    <ToolLayout
      slug="/image/pics-to-pdf"
      title="JPG to PDF converter"
      subtitle="Add photos or existing PDFs and combine them into one file. Nothing is uploaded."
    >
      {/* Hidden File & Camera Inputs */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,.heic,.heif,.pdf"
        multiple
        onChange={(e) => {
          const files = Array.from(e.target.files || []);
          e.target.value = '';
          void handleFileChange(files);
        }}
        className="hidden"
        disabled={loadingFiles || isGenerating}
      />

      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={(e) => {
          const files = Array.from(e.target.files || []);
          e.target.value = '';
          void handleFileChange(files);
        }}
        className="hidden"
        disabled={loadingFiles || isGenerating}
      />

      <div className="max-w-4xl mx-auto space-y-4">
        {!items.length ? (
          <FilePicker kind="pictures" buttonLabel="Add photos or PDFs" onFiles={handleFileChange} multiple disabled={loadingFiles || isGenerating}>
            <button type="button" className="fz-btn-secondary mb-5" disabled={loadingFiles || isGenerating} onClick={() => cameraInputRef.current?.click()}>
              <Camera size={17} /> Use camera
            </button>
          </FilePicker>
        ) : (
          <div className="space-y-4">
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <div ref={resultRef} className="space-y-2" aria-live="polite">
                {ready ? (
                  <>
                    <p className="font-semibold text-emerald-800">PDF ready · {formatFileSize(ready.size)}</p>
                    <DownloadActions source={ready} fileName="photos.pdf" />
                  </>
                ) : (
                  <>
                    <p className="text-sm font-semibold">{items.length} {items.length === 1 ? 'page' : 'pages'} added</p>
                    <button type="button" onClick={handleGeneratePDF} disabled={isGenerating || loadingFiles}
                      className="fz-btn-primary w-full min-h-12">
                      {isGenerating ? <RefreshCw className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
                      {isGenerating ? 'Creating PDF…' : 'Create PDF'}
                    </button>
                  </>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" className="fz-btn-secondary" disabled={loadingFiles || isGenerating}
                  onClick={() => fileInputRef.current?.click()}><Plus size={16} /> Add files</button>
                <button type="button" className="fz-btn-secondary" disabled={loadingFiles || isGenerating}
                  onClick={() => cameraInputRef.current?.click()}><Camera size={16} /> Camera</button>
              </div>
              <details className="rounded-xl border border-slate-200 p-3">
                <summary className="cursor-pointer text-sm font-semibold">PDF settings <span className="font-normal text-slate-600">(optional)</span></summary>
                <fieldset disabled={isGenerating} className="mt-3 space-y-3">
              {/* Direct Access Settings Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 bg-[#faf9f7] border border-[#e6e3dd] rounded-[12px] p-3">
                {/* Paper size Select */}
                <div className="space-y-1">
                  <label htmlFor="pdf-pageSize" className="text-xs font-semibold text-[#5c5955] block">
                    Paper size
                  </label>
                  <select
                    id="pdf-pageSize"
                    value={pageSize}
                    onChange={(e) => setPageSize(e.target.value as PageSizeType)}
                    className="w-full bg-white border border-[#e6e3dd] rounded-xl px-2.5 py-1.5 text-xs font-black text-[#242322] focus:outline-none focus:ring-2 focus:ring-slate-900 cursor-pointer shadow-2xs"
                  >
                    <option value="a4">A4 Standard (210 × 297 mm)</option>
                    <option value="letter">US Letter (8.5 × 11 in)</option>
                    <option value="legal">US Legal (8.5 × 14 in)</option>
                    <option value="executive">Executive (7.25 × 10.5 in)</option>
                    <option value="fit">Fit to Photo (Original Aspect)</option>
                  </select>
                </div>

                {/* Orientation Select */}
                <div className="space-y-1">
                  <label htmlFor="pdf-orientation" className="text-xs font-semibold text-[#5c5955] block">
                    Orientation
                  </label>
                  <select
                    id="pdf-orientation"
                    value={orientation}
                    disabled={pageSize === 'fit'}
                    onChange={(e) => setOrientation(e.target.value as OrientationType)}
                    className="w-full bg-white border border-[#e6e3dd] rounded-xl px-2.5 py-1.5 text-xs font-black text-[#242322] focus:outline-none focus:ring-2 focus:ring-slate-900 disabled:opacity-40 cursor-pointer shadow-2xs"
                  >
                    <option value="portrait">Portrait (Vertical)</option>
                    <option value="auto">Auto Ratio (Match Photo)</option>
                    <option value="landscape">Landscape (Horizontal)</option>
                  </select>
                </div>

                {/* 3. Margin Select */}
                <div className="space-y-1">
                  <label htmlFor="pdf-margin" className="text-xs font-semibold text-[#5c5955] block">
                    Page margins
                  </label>
                  <select
                    id="pdf-margin"
                    value={margin}
                    onChange={(e) => setMargin(Number(e.target.value))}
                    className="w-full bg-white border border-[#e6e3dd] rounded-xl px-2.5 py-1.5 text-xs font-black text-[#242322] focus:outline-none focus:ring-2 focus:ring-slate-900 cursor-pointer shadow-2xs"
                  >
                    <option value={0}>None</option>
                    <option value={10}>Small</option>
                    <option value={20}>Standard</option>
                    <option value={40}>Wide</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="grid gap-1 text-sm font-semibold">Image quality
                  <select className="min-h-10 rounded-lg border border-slate-300 bg-white px-2 font-normal"
                    value={qualityPreset} onChange={e => setQualityPreset(e.target.value as QualityPreset)}>
                    {(Object.keys(QUALITY_PRESETS) as QualityPreset[]).map(key => (
                      <option key={key} value={key}>{QUALITY_PRESETS[key].label}</option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-1 text-sm font-semibold">Scan filter
                  <select className="min-h-10 rounded-lg border border-slate-300 bg-white px-2 font-normal"
                    value={globalFilter} onChange={e => handleGlobalFilterChange(e.target.value as FilterType)}>
                    {SCAN_FILTERS.map(filter => <option key={filter.id} value={filter.id}>{filter.label}</option>)}
                  </select>
                </label>
              </div>
              <p className="text-xs text-slate-600">Page settings apply to photos and edited previews. Unchanged PDF pages keep their original size.</p>
                </fieldset>
              </details>
              <fieldset disabled={isGenerating || loadingFiles} className="min-w-0 space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h2 className="font-semibold text-sm">Pages</h2>
                <div className="flex gap-3 text-sm">
                  <button type="button" onClick={() => openPreview(0)} className="underline">Preview pages</button>
                  <button type="button" onClick={handleResetAll} className="text-rose-700 underline">Start over</button>
                </div>
              </div>
              {/* Frameless Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 pt-1">
                {items.map((item, index) => {
                  const isDragging = draggedIndex === index;
                  const isDragOver = dragOverIndex === index;

                  return (
                    <div
                      key={item.id}
                      draggable={true}
                      onDragStart={(e) => handleDragStart(e, index)}
                      onDragOver={(e) => handleDragOver(e, index)}
                      onDrop={(e) => handleDrop(e, index)}
                      onDragEnd={handleDragEnd}
                      className={`p-2 rounded-[12px] transition-all cursor-grab active:cursor-grabbing relative group bg-white ${
                        isDragging
                          ? 'opacity-40 border-dashed border-slate-400 bg-[#faf9f7]'
                          : isDragOver
                          ? 'ring-2 ring-slate-900 bg-[#f5f4f1] scale-[1.02] shadow-md'
                          : 'border border-[#e6e3dd] hover:shadow-md'
                      }`}
                    >
                      {/* Image Preview Container */}
                      <div
                        role="button"
                        tabIndex={0}
                        aria-label={`Preview ${item.name}`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            openPreview(index);
                          }
                        }}
                        onClick={() => openPreview(index)}
                        className="relative w-full h-32 sm:h-36 bg-[#faf9f7] rounded-xl overflow-hidden flex items-center justify-center cursor-pointer group/prev"
                      >
                        {item.previewUrl ? (
                          <img
                            src={item.previewUrl}
                            alt={item.name}
                            className="w-full h-full object-contain transition-all duration-200"
                            style={{
                              filter: getCssFilter(item.filter),
                              transform: `rotate(${item.rotation}deg)`,
                            }}
                          />
                        ) : (
                          <FileText className="w-8 h-8 text-[#5c5955]" />
                        )}

                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-[#1e1d1c]/40 opacity-0 group-hover/prev:opacity-100 transition-opacity flex items-center justify-center gap-1 text-white font-bold text-xs backdrop-blur-[1px]">
                          <Sun className="w-4 h-4 text-[#fcd34d]" />
                          <span>Preview</span>
                        </div>

                        {/* Page Index Badge */}
                        <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-md bg-[#1e1d1c]/85 backdrop-blur-md text-white font-black text-[9px] shadow-2xs pointer-events-none">
                          Page {index + 1}
                        </span>

                        {/* Rotate Action Button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRotate(item.id);
                          }}
                          className="absolute top-1.5 right-1.5 p-1 rounded-lg bg-white/90 text-[#242322] hover:bg-white shadow-2xs active:scale-90 transition-all cursor-pointer z-10"
                          title="Rotate 90°"
                        >
                          <RotateCw className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Card Controls */}
                      <div className="space-y-1 pt-1.5">
                        <div className="flex items-center justify-between gap-1">
                          <p className="text-[10px] font-bold text-[#242322] truncate flex-1" title={item.name}>
                            {item.name}
                          </p>
                          <span className="text-[8px] font-extrabold text-[#5c5955]">
                            {item.rotation !== 0 ? `${item.rotation}°` : ''}
                          </span>
                        </div>

                        {/* Per-Card Filter Selection */}
                        <select
                          value={item.filter}
                          onChange={(e) => handleItemFilterChange(item.id, e.target.value as FilterType)}
                          className="w-full bg-[#faf9f7] border border-[#e6e3dd] rounded-lg px-1.5 py-0.5 text-[9px] font-bold text-[#242322] focus:outline-none"
                        >
                          <option value="original">Original</option>
                          <option value="bw_scan">B&W Scan</option>
                          <option value="grayscale">Grayscale</option>
                          <option value="magic_color">Color Boost</option>
                        </select>

                        <div className="flex items-center justify-between pt-0.5">
                          <div className="flex items-center gap-0.5">
                            <button
                              disabled={index === 0}
                              onClick={() => handleMove(index, 'up')}
                              className="p-1 rounded-md hover:bg-[#f5f4f1] text-[#474542] disabled:opacity-20 transition-colors cursor-pointer"
                              title="Move Up"
                            >
                              <MoveUp className="w-3 h-3" />
                            </button>
                            <button
                              disabled={index === items.length - 1}
                              onClick={() => handleMove(index, 'down')}
                              className="p-1 rounded-md hover:bg-[#f5f4f1] text-[#474542] disabled:opacity-20 transition-colors cursor-pointer"
                              title="Move Down"
                            >
                              <MoveDown className="w-3 h-3" />
                            </button>
                            <button
                              disabled={item.placeholder} onClick={() => setCropItem(item)}
                              className="p-1 rounded-[5px] hover:bg-[#f5f4f1] text-[#b8322c] transition-colors cursor-pointer"
                              title="Crop & Adjust Edges"
                            >
                              <Crop className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => handleRemove(item.id)}
                            className="p-1 rounded-md hover:bg-rose-50 text-rose-600 transition-colors cursor-pointer"
                            title="Remove Page"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              </fieldset>
            </div>
          </div>
        )}
        {!items.length && <p className="text-center text-sm text-slate-600">
          Converting something else?{' '}
          <Link className="underline" href="/pdf/word-to-pdf">Word to PDF</Link>{' · '}
          <Link className="underline" href="/tools/html-to-pdf">HTML to PDF</Link>
        </p>}
      </div>

          {/* SEAMLESS DOC SCANNER PREVIEW POPUP */}
      {isPreviewOpen && items.length > 0 && (
        <div className="fixed inset-0 z-[200] bg-[#1e1d1c]/60 backdrop-blur-md flex items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200">
          <div
            className="bg-white w-full max-w-[700px] h-full sm:h-[92vh] rounded-none sm:rounded-[14px] shadow-2xl border-0 sm:border border-[#e6e3dd] overflow-hidden flex flex-col animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Minimal Header */}
            <div className="px-4 sm:px-5 pt-[calc(env(safe-area-inset-top,0px)+12px)] pb-3 bg-white border-b border-[#e6e3dd] flex items-center justify-between gap-2 shrink-0 z-20">
              <div className="flex items-center gap-2 min-w-0">
                <span className="px-3 py-1 rounded-full bg-[#1e1d1c] text-white font-black text-xs shrink-0 flex items-center gap-1.5 shadow-2xs">
                  <FileText className="w-3.5 h-3.5 text-[#fcd34d]" />
                  <span>Doc Preview</span>
                </span>
                <span className="text-xs font-bold text-[#d6d3ce] truncate">
                  ({items.length} Pages)
                </span>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  onClick={handleGeneratePDF}
                  disabled={isGenerating}
                  className="fz-action px-3.5 py-1.5 rounded-[8px] bg-[#242322] hover:bg-[#141413] text-white font-medium text-xs flex items-center gap-1.5 disabled:opacity-50 active:scale-95 cursor-pointer"
                >
                  {isGenerating ? <RefreshCw className="w-3.5 h-3.5 animate-spin text-white" /> : <Download className="w-3.5 h-3.5 text-white" />}
                  <span>Create PDF</span>
                </button>

                <button
                  onClick={() => setIsPreviewOpen(false)}
                  className="w-9 h-9 rounded-full bg-[#f5f4f1] hover:bg-[#e6e3dd] active:scale-90 text-[#242322] flex items-center justify-center font-bold transition-all cursor-pointer shrink-0 shadow-2xs"
                  aria-label="Close preview"
                >
                  <X className="w-5 h-5 stroke-[2.5]" />
                </button>
              </div>
            </div>

            {/* Compact Jump Bar */}
            <div className="px-4 py-2 bg-[#faf9f7] border-b border-[#e6e3dd] flex items-center gap-1.5 overflow-x-auto shrink-0 scrollbar-none">
              <span className="text-[10px] font-black text-[#d6d3ce] uppercase tracking-wider shrink-0 mr-1">
                Jump to:
              </span>
              {items.map((it, idx) => (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => {
                    setPreviewIndex(idx);
                    const el = document.getElementById(`full-view-page-${idx}`);
                    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-black transition-all shrink-0 cursor-pointer ${
                    previewIndex === idx
                      ? 'bg-[#1e1d1c] text-white shadow-2xs'
                      : 'bg-white border border-[#e6e3dd] text-[#242322] hover:bg-[#f5f4f1]'
                  }`}
                >
                  #{idx + 1}
                </button>
              ))}
            </div>

            {/* Seamless Single-Surface Vertical Document Reader (No Nested Boxes) */}
            <div className="flex-1 overflow-y-auto overscroll-contain touch-pan-y bg-white p-3 sm:p-6 space-y-8 custom-scrollbar">
              {items.map((item, index) => {
                const isRotated = Math.abs((item.rotation || 0) % 180) === 90;

                return (
                  <div
                    key={item.id}
                    id={`full-view-page-${index}`}
                    className="w-full space-y-2 group"
                  >
                    {/* Floating Page Toolbar (No Box) */}
                    <div className="flex items-center justify-between px-1 text-[#242322]">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="px-2 py-0.5 rounded-md bg-[#1e1d1c] text-white font-black text-[11px] shrink-0">
                          Page {index + 1} of {items.length}
                        </span>
                        <span className="text-xs font-bold text-[#242322] truncate max-w-[200px] sm:max-w-md">
                          {item.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        {item.rotation !== 0 && (
                          <span className="px-2 py-0.5 rounded-[5px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322] font-mono text-[10px]">
                            {item.rotation}°
                          </span>
                        )}

                        <button
                          disabled={item.placeholder} onClick={() => setCropItem(item)}
                          className="p-1.5 rounded-[6px] hover:bg-[#f5f4f1] text-[#b8322c] transition-colors cursor-pointer"
                          title="Crop & Adjust Edges"
                        >
                          <Crop className="w-3.5 h-3.5" />
                        </button>

                        <button
                          disabled={item.placeholder} onClick={() => handleRotate(item.id)}
                          className="p-1.5 rounded-[6px] hover:bg-[#f5f4f1] text-[#242322] transition-colors cursor-pointer"
                          title="Rotate 90°"
                        >
                          <RotateCw className="w-3.5 h-3.5 text-[#242322]" />
                        </button>

                        <button
                          onClick={() => handleRemove(item.id)}
                          className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-600 transition-colors cursor-pointer"
                          title="Delete Page"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Pure Document Canvas / Image (No Inner Box Wrapper) */}
                    <div className="w-full flex items-center justify-center py-1 overflow-hidden">
                      {item.previewUrl ? (
                        <img
                          src={item.previewUrl}
                          alt={item.name}
                          className="w-full h-auto max-h-[740px] object-contain block rounded-md shadow-sm transition-transform duration-300"
                          style={{
                            filter: getCssFilter(item.filter),
                            transform: `rotate(${item.rotation}deg)`,
                            maxHeight: isRotated ? '480px' : '740px',
                            maxWidth: isRotated ? '80%' : '100%',
                          }}
                        />
                      ) : (
                        <div className="py-20 text-[#d6d3ce] flex flex-col items-center gap-2">
                          <FileText className="w-10 h-10 text-[#d6d3ce] animate-pulse" />
                          <span className="text-xs font-bold">Rendering Page...</span>
                        </div>
                      )}
                    </div>

                    {/* Subtle Separator Divider between pages */}
                    {index < items.length - 1 && (
                      <div className="pt-4 border-b border-[#e6e3dd]" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 4-CORNER DOTS INTERACTIVE DOCUMENT SCANNER CROPER MODAL */}
      <DocCropperModal
        isOpen={!!cropItem}
        imageUrl={cropItem?.originalUrl || cropItem?.previewUrl || ''}
        initialPoints={cropItem?.cropPoints}
        onClose={() => setCropItem(null)}
        onSaveCrop={handleSaveCrop}
      />
    </ToolLayout>
  );
}
