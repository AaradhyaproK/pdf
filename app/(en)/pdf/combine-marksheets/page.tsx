'use client';

import { useReleaseUrl } from '@/lib/use-release-url';
import { DownloadActions } from '@/components/DownloadActions';
import { FilePicker } from '@/components/FilePicker';
import { useState } from 'react';
import { ToolLayout } from '@/components/ToolLayout';
import { renderPDFPagesToImages } from '@/lib/pdf-engine';
import { toast } from 'sonner';
import { Trash2, ArrowUp, ArrowDown, RefreshCw, CheckCircle2 } from 'lucide-react';

import { FileReadyModal } from '@/components/FileReadyModal';
import { trackToolResult } from '@/lib/tool-analytics';
import { isUnderUploadLimit } from '@/lib/upload-size.mjs';

interface MarksheetItem {
  id: string;
  file: File;
  label: string;
  sizeKb: number;
}

const DEFAULT_LABELS = [
  'High School Marksheet / Diploma',
  'Undergraduate Transcript / Certificate',
  'Degree / Course Completion Record',
  'Supplemental Verification Record',
  'Supporting Academic Document',
];

export default function CombineMarksheetsPage() {
  const [items, setItems] = useState<MarksheetItem[]>([]);
  const [targetSizeKb, setTargetSizeKb] = useState<number>(500); // 300, 500, or 1000 decimal KB
  const [isProcessing, setIsProcessing] = useState(false);
  const [progressMsg, setProgressMsg] = useState('');
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  useReleaseUrl(downloadUrl);
  const [outputBytes, setOutputBytes] = useState<number | null>(null);
  const underLimit = outputBytes !== null && isUnderUploadLimit(outputBytes, targetSizeKb);
  const outputName = underLimit ? `Combined_Marksheet_${targetSizeKb}KB.pdf` : 'Combined_Marksheet_Over_Limit.pdf';
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [firstPagePreview, setFirstPagePreview] = useState<string | null>(null);

  const handleFilesUpload = (files: File[]) => {
    if (!files || files.length === 0) return;

    const newItems: MarksheetItem[] = Array.from(files).map((f, idx) => {
      const labelIndex = (items.length + idx) % DEFAULT_LABELS.length;
      return {
        id: `ms-${Date.now()}-${idx}`,
        file: f,
        label: DEFAULT_LABELS[labelIndex],
        sizeKb: Math.round(f.size / 1024),
      };
    });

    setItems([...items, ...newItems]);
    setDownloadUrl(null);
    toast.success(`Added ${newItems.length} documents to marksheet queue.`);
  };

  const moveItem = (index: number, direction: 'up' | 'down') => {
    const newItems = [...items];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= newItems.length) return;
    const temp = newItems[index];
    newItems[index] = newItems[targetIdx];
    newItems[targetIdx] = temp;
    setDownloadUrl(null);
    setItems(newItems);
  };

  const removeItem = (id: string) => {
    setItems(items.filter((i) => i.id !== id));
    setDownloadUrl(null);
  };

  const updateLabel = (id: string, newLabel: string) => {
    setDownloadUrl(null);
    setItems(items.map((i) => (i.id === id ? { ...i, label: newLabel } : i)));
  };

  const handleCombineAndCompress = async () => {
    if (items.length === 0) return;
    setIsProcessing(true);
    setDownloadUrl(null);

    try {
      setProgressMsg('Extracting document pages...');
      const allPageImages: { dataUrl: string; width: number; height: number }[] = [];

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        setProgressMsg(`Reading ${item.label} (${i + 1}/${items.length})...`);

        if (item.file.type === 'application/pdf' || item.file.name.toLowerCase().endsWith('.pdf')) {
          const rendered = await renderPDFPagesToImages(item.file, 1.5);
          rendered.forEach((p) => {
            allPageImages.push({
              dataUrl: p.dataUrl,
              width: p.width,
              height: p.height,
            });
          });
        } else {
          // Image file (JPG/PNG)
          const reader = new FileReader();
          const dataUrl = await new Promise<string>((resolve) => {
            reader.onload = (e) => resolve(e.target?.result as string);
            reader.readAsDataURL(item.file);
          });

          const img = new Image();
          await new Promise((resolve) => {
            img.onload = resolve;
            img.src = dataUrl;
          });

          allPageImages.push({
            dataUrl,
            width: img.width,
            height: img.height,
          });
        }
      }

      setProgressMsg('Optimizing pages for target file size...');

      // Build target PDF with auto-compression
      let quality = 0.82;
      let finalBytes: Uint8Array | null = null;

      const { PDFDocument } = await import('pdf-lib');
      // Iterative optimization to check size < targetSizeKb
      for (let attempt = 0; attempt < 4; attempt++) {
        const mergedPdf = await PDFDocument.create();

        for (const page of allPageImages) {
          // Re-draw onto canvas to compress
          const c = document.createElement('canvas');
          c.width = page.width;
          c.height = page.height;
          const ctx = c.getContext('2d');
          if (ctx) {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, c.width, c.height);
            const img = new Image();
            img.src = page.dataUrl;
            await new Promise((res) => {
              img.onload = res;
            });
            ctx.drawImage(img, 0, 0);

            const compressedJpgUrl = c.toDataURL('image/jpeg', quality);
            const jpgBytes = await fetch(compressedJpgUrl).then((r) => r.arrayBuffer());
            const embedded = await mergedPdf.embedJpg(jpgBytes);

            // Standardize EVERY page to uniform ISO A4 Dimensions (595.28 x 841.89 pt)
            const A4_WIDTH = 595.28;
            const A4_HEIGHT = 841.89;
            const MARGIN = 20; // 20pt clean margin

            const maxUsableW = A4_WIDTH - MARGIN * 2;
            const maxUsableH = A4_HEIGHT - MARGIN * 2;

            // Scale to fit neatly inside A4 without distortion or overflow
            const scale = Math.min(maxUsableW / page.width, maxUsableH / page.height);
            const fittedW = page.width * scale;
            const fittedH = page.height * scale;

            // Perfectly center on the A4 page
            const posX = (A4_WIDTH - fittedW) / 2;
            const posY = (A4_HEIGHT - fittedH) / 2;

            const newPage = mergedPdf.addPage([A4_WIDTH, A4_HEIGHT]);
            newPage.drawImage(embedded, {
              x: posX,
              y: posY,
              width: fittedW,
              height: fittedH,
            });
          }
        }

        const bytes = await mergedPdf.save();
        if (isUnderUploadLimit(bytes.length, targetSizeKb) || quality <= 0.4) {
          finalBytes = bytes;
          setOutputBytes(bytes.length);
          break;
        }

        // Reduce quality if still oversized
        quality -= 0.15;
      }

      if (!finalBytes) {
        throw new Error('Could not compress below target size while preserving readability.');
      }

      const blob = new Blob([finalBytes as Uint8Array<ArrayBuffer>], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      setDownloadUrl(url);
      if (allPageImages.length > 0) {
        setFirstPagePreview(allPageImages[0].dataUrl);
      }
      const fits = isUnderUploadLimit(finalBytes.length, targetSizeKb);
      setIsModalOpen(fits);
      if (fits) toast.success(`Merged PDF is under ${targetSizeKb} KB.`);
      else toast.warning(`The PDF is ${finalBytes.length.toLocaleString()} bytes and did not meet the ${targetSizeKb} KB limit.`);
      trackToolResult('combine_marksheets', fits ? 'success' : 'over_limit');
    } catch (err) {
      console.error(err);
      toast.error('Failed to merge marksheets. Please check your files.');
    } finally {
      setIsProcessing(false);
      setProgressMsg('');
    }
  };

  return (
    <ToolLayout
      slug="/pdf/combine-marksheets"
      title="Combine marksheets into one PDF"
      subtitle="Arrange scans and certificates in order, then choose a 300 KB, 500 KB or 1 MB target."
    >
      <div className="space-y-6 text-[#242322]">
        <FilePicker kind="scan" multiple compact={items.length > 0} disabled={isProcessing} onFiles={handleFilesUpload} />

        {/* Queue & Settings */}
        {items.length > 0 && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-[14px] border border-[#e6e3dd] shadow-sm space-y-5">
              {/* Target Size Selector */}
              <div className="space-y-2 border-b border-[#e6e3dd] pb-4">
                <label className="text-xs font-black text-[#242322] uppercase tracking-wider block">
                  Select Portal File Size Limit:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { kb: 300, label: 'Strictly Under 300 KB', desc: 'For strict single-file upload limits' },
                    { kb: 500, label: 'Strictly Under 500 KB (Recommended)', desc: 'Standard balance for readable text scans' },
                    { kb: 1000, label: 'Strictly Under 1 MB', desc: 'For multi-page graduate transcripts' },
                  ].map((target) => (
                    <button
                      key={target.kb}
                      onClick={() => { setTargetSizeKb(target.kb); setDownloadUrl(null); }}
                      className={`p-3 rounded-[12px] border text-left transition-all cursor-pointer ${
                        targetSizeKb === target.kb
                          ? 'border-[#242322] bg-[#f5f4f1] text-[#242322] shadow-xs'
                          : 'border-[#e6e3dd] hover:border-[#d6d2ca] text-[#474542]'
                      }`}
                    >
                      <div className="font-black text-xs">{target.label}</div>
                      <div className="text-[11px] text-[#5c5955] mt-0.5">{target.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-black text-[#242322] uppercase tracking-wider">
                  <span>Document Sequence in Final PDF ({items.length} Files):</span>
                  <span className="text-[#5c5955] font-normal">Use arrows to rearrange</span>
                </div>

                <div className="space-y-2.5">
                  {items.map((item, idx) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-[12px] bg-[#faf9f7] border border-[#e6e3dd] flex flex-wrap items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-[#e6e3dd] text-[#474542] font-black flex items-center justify-center text-xs">
                          {idx + 1}
                        </span>
                        <div>
                          <input
                            type="text"
                            value={item.label}
                            onChange={(e) => updateLabel(item.id, e.target.value)}
                            className="font-bold text-[#242322] bg-transparent border-b border-dashed border-[#d6d2ca] focus:outline-none focus:border-[#242322] text-xs py-0.5 w-[220px] sm:w-[320px]"
                          />
                          <div className="text-[10px] text-[#5c5955] mt-0.5">
                            {item.file.name} ({item.sizeKb} KB)
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          disabled={idx === 0}
                          onClick={() => moveItem(idx, 'up')}
                          className="p-1.5 rounded-lg border border-[#e6e3dd] hover:bg-white disabled:opacity-30 cursor-pointer"
                          title="Move Up"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          disabled={idx === items.length - 1}
                          onClick={() => moveItem(idx, 'down')}
                          className="p-1.5 rounded-lg border border-[#e6e3dd] hover:bg-white disabled:opacity-30 cursor-pointer"
                          title="Move Down"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 cursor-pointer ml-1"
                          title="Remove"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <button
                  onClick={handleCombineAndCompress}
                  disabled={isProcessing}
                  className="fz-action w-full py-3.5 rounded-[12px] bg-[#242322] hover:bg-[#141413] text-white font-black text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      {progressMsg || 'Merging & Compressing...'}
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Merge &amp; Compress into 1 PDF (Under {targetSizeKb} KB)
                    </>
                  )}
                </button>
              </div>

              {/* Download Ready Banner */}
              {downloadUrl && (
                <div className={`p-4 rounded-[12px] border flex flex-wrap items-center justify-between gap-3 animate-in fade-in ${underLimit ? 'bg-green-50 border-green-200' : 'bg-amber-50 border-amber-200'}`}>
                  <div>
                    <div className={`text-xs font-black flex items-center gap-1.5 ${underLimit ? 'text-green-800' : 'text-amber-900'}`}>
                      {underLimit && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                      <span>{underLimit ? 'Combined PDF ready' : 'Best effort: not under the limit'} ({outputBytes?.toLocaleString()} bytes)</span>
                    </div>
                    <div className={underLimit ? "text-[11px] text-green-800" : "text-[11px] text-amber-900"}>
                      {underLimit ? `Under ${targetSizeKb} KB. Check legibility before submitting.` : `Over or at your ${targetSizeKb} KB limit. Do not submit as-is to a strict portal.`}
                    </div>
                  </div>
                  <DownloadActions source={downloadUrl} fileName={outputName} label={underLimit ? 'Download PDF' : 'Download best effort'} />
                </div>
              )}
            </div>
          </div>
        )}

        <FileReadyModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          downloadUrl={downloadUrl}
          fileName={outputName}
          fileSizeKb={outputBytes === null ? null : outputBytes / 1000}
          previewUrl={firstPagePreview}
          fileType="pdf"
          title="Your Combined Marksheet is Ready"
          subtitle={`Combined A4 PDF under ${targetSizeKb} KB. Check small text before submitting.`}
          onReset={() => {
            setItems([]);
            setDownloadUrl(null);
          }}
        />
      </div>
    </ToolLayout>
  );
}
