'use client';

import { useReleaseUrl } from '@/lib/use-release-url';
import { DownloadActions } from '@/components/DownloadActions';
import { useState, useEffect } from 'react';
import { ToolLayout } from '@/components/ToolLayout';
import { FileUploader, FileItem } from '@/components/FileUploader';
import { compressPDF, renderPDFPagesToImages } from '@/lib/pdf-engine';
import { PDFPageGridList } from '@/components/PDFPageGridList';
import { toast } from 'sonner';
import { Download, Sliders, CheckCircle2, Sparkles, Target, Info, X } from 'lucide-react';
import { FileReadyModal } from '@/components/FileReadyModal';

export default function CompressPDFPage() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [mode, setMode] = useState<'preset' | 'target'>('preset');
  const [preset, setPreset] = useState<'extreme' | 'recommended' | 'low'>('recommended');
  const [targetVal, setTargetVal] = useState<number>(200);
  const [targetUnit, setTargetUnit] = useState<'KB' | 'MB'>('KB');
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  useReleaseUrl(downloadUrl);
  const [resultInfo, setResultInfo] = useState<{ origSize: number; compSize: number } | null>(null);
  const [thumbnails, setThumbnails] = useState<{ pageNumber: number; dataUrl: string }[]>([]);
  const [isLoadingPages, setIsLoadingPages] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const applyHashTarget = () => {
      if (typeof window === 'undefined') return;
      const h = window.location.hash.toLowerCase();
      if (h === '#50kb') {
        setMode('target');
        setTargetVal(50);
        setTargetUnit('KB');
      } else if (h === '#100kb') {
        setMode('target');
        setTargetVal(100);
        setTargetUnit('KB');
      } else if (h === '#200kb') {
        setMode('target');
        setTargetVal(200);
        setTargetUnit('KB');
      } else if (h === '#300kb') {
        setMode('target');
        setTargetVal(300);
        setTargetUnit('KB');
      } else if (h === '#500kb') {
        setMode('target');
        setTargetVal(500);
        setTargetUnit('KB');
      } else if (h === '#1mb') {
        setMode('target');
        setTargetVal(1);
        setTargetUnit('MB');
      }
    };

    applyHashTarget();
    window.addEventListener('hashchange', applyHashTarget);

    const handleOpenCustom = () => {
      setMode('target');
      setIsSettingsModalOpen(true);
    };
    window.addEventListener('open-compress-custom-size', handleOpenCustom);
    return () => {
      window.removeEventListener('hashchange', applyHashTarget);
      window.removeEventListener('open-compress-custom-size', handleOpenCustom);
    };
  }, []);

  const handleFileSelect = async (selected: FileItem[]) => {
    setFiles(selected);
    setThumbnails([]);
    setDownloadUrl(null);
    setResultInfo(null);
    window.dispatchEvent(new CustomEvent('compress-pdf-reset'));
    if (!selected.length) return;

    setIsLoadingPages(true);
    try {
      const rendered = await renderPDFPagesToImages(selected[0].file, 1.0);
      setThumbnails(rendered);
    } catch {
      // Ignore thumbnail render error for compress
    } finally {
      setIsLoadingPages(false);
    }
  };

  function clearResult() {
    setDownloadUrl(null);
    setResultInfo(null);
    window.dispatchEvent(new CustomEvent('compress-pdf-reset'));
  }

  const handleCompress = async () => {
    if (files.length === 0) {
      toast.error('Please upload a PDF file first.');
      return;
    }

    setIsProcessing(true);
    setDownloadUrl(null);
    setResultInfo(null);
    window.dispatchEvent(new CustomEvent('compress-pdf-reset'));

    try {
      const originalFile = files[0].file;
      let compressedBytes: Uint8Array;

      if (mode === 'preset') {
        compressedBytes = await compressPDF(originalFile, preset);
      } else {
        const targetKB = targetUnit === 'MB' ? targetVal * 1024 : targetVal;
        if (isNaN(targetKB) || targetKB <= 0) {
          toast.error('Please enter a valid target size.');
          setIsProcessing(false);
          return;
        }
        compressedBytes = await compressPDF(originalFile, 'target', targetKB);
      }

      const blob = new Blob([new Uint8Array(compressedBytes)], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);

      setDownloadUrl(url);
      setResultInfo({
        origSize: originalFile.size,
        compSize: blob.size,
      });

      // Notify Navbar of ready download URL
      window.dispatchEvent(
        new CustomEvent('compress-pdf-ready', {
          detail: { downloadUrl: url, filename: originalFile.name.replace(/\.[^.]+$/, '') + '.pdf' },
        })
      );

      setIsModalOpen(true);
      toast.success('PDF compressed successfully!');
    } catch (err: any) {
      toast.error(err?.message || 'Failed to compress PDF.');
    } finally {
      setIsProcessing(false);
    }
  };

  const getSavedPercent = () => {
    if (!resultInfo || resultInfo.origSize === 0) return 0;
    const diff = resultInfo.origSize - resultInfo.compSize;
    if (diff <= 0) return 0;
    return Math.round((diff / resultInfo.origSize) * 100);
  };

  const formatBytes = (bytes: number): string => {
    if (bytes <= 0) return '0 KB';
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(0)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  // Dynamic estimate calculation based on file size and selected options
  const getEstimatedSize = (level: 'extreme' | 'recommended' | 'low') => {
    if (files.length === 0) return null;
    const origBytes = files[0].file.size;
    let factor = 0.48; // default recommended
    if (level === 'extreme') factor = 0.22;
    if (level === 'low') factor = 0.78;

    const estBytes = Math.round(origBytes * factor);
    return formatBytes(estBytes);
  };

  const getTargetEstimatedSize = () => {
    if (files.length === 0) return null;
    const origBytes = files[0].file.size;
    const targetKB = targetUnit === 'MB' ? targetVal * 1024 : targetVal;
    const targetBytes = targetKB * 1024;

    if (targetBytes >= origBytes) {
      return {
        estText: formatBytes(Math.round(origBytes * 0.85)),
        reductionPct: '~15%',
      };
    }

    const estBytes = Math.min(origBytes, targetBytes);
    const savedPct = Math.round(((origBytes - estBytes) / origBytes) * 100);
    return {
      estText: `~${formatBytes(estBytes)}`,
      reductionPct: `~${savedPct}%`,
    };
  };

  return (
    <ToolLayout
      slug="/pdf/compress"
      title="Compress PDF"
      subtitle="Choose a compression level or set a target file size for email and application forms."
    >
      <div className="space-y-5">
        <FileUploader
          kind="document"
          multiple={false}
          files={files}
          isProcessing={isProcessing || isLoadingPages}
          onFilesSelected={handleFileSelect}
          onRemoveFile={() => {
            clearResult();
            setFiles([]);
            setThumbnails([]);
          }}
        />

        {thumbnails.length > 0 && !isLoadingPages && (
          <PDFPageGridList
            title="PDF Document Pages Preview"
            pages={thumbnails}
            selectable={false}
            showPreviewModal={false}
          />
        )}

        {files.length > 0 && (
          <div className="space-y-4 pt-2">
            <div className="p-4 sm:p-6 rounded-[14px] bg-white border border-[#e6e3dd] space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono uppercase tracking-wider text-[#474542] flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-[#b8322c] shrink-0" />
                  Select Compression Level
                </label>
                <span className="text-[10px] font-mono text-[#242322] bg-[#f5f4f1] border border-[#e6e3dd] px-2.5 py-1 rounded-[6px] font-semibold uppercase tracking-wide">
                  {mode === 'preset'
                    ? `Preset: ${preset.toUpperCase()} (${preset === 'extreme' ? getEstimatedSize('extreme') : preset === 'recommended' ? getEstimatedSize('recommended') : getEstimatedSize('low')})`
                    : `Target: ${targetVal} ${targetUnit}`}
                </span>
              </div>

              {/* Mode Toggle Tabs */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-[#f5f4f1] rounded-[10px] border border-[#e6e3dd]">
                <button
                  type="button"
                  onClick={() => { clearResult(); setMode('preset'); }}
                  className={`py-2 px-3 rounded-[7px] text-xs font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    mode === 'preset'
                      ? 'bg-[#242322] text-white'
                      : 'text-[#474542] hover:text-[#242322]'
                  }`}
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Compression Presets</span>
                </button>
                <button
                  type="button"
                  onClick={() => { clearResult(); setMode('target'); }}
                  className={`py-2 px-3 rounded-[7px] text-xs font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    mode === 'target'
                      ? 'bg-[#242322] text-white'
                      : 'text-[#474542] hover:text-[#242322]'
                  }`}
                >
                  <Target className="w-3.5 h-3.5" />
                  <span>Target File Size</span>
                </button>
              </div>

              {/* Preset Cards View */}
              {mode === 'preset' && (
                <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-1">
                  {/* Extreme */}
                  <button
                    type="button"
                    onClick={() => { clearResult(); setPreset('extreme'); }}
                    className={`p-3 sm:p-4 rounded-[12px] border text-center transition-all flex flex-col items-center justify-between gap-1 cursor-pointer active:scale-95 ${
                      preset === 'extreme'
                        ? 'border-2 border-[#242322] bg-white/90 text-[#242322] font-black shadow-md ring-2 ring-[#242322]/15'
                        : 'border-white/60 bg-white/60 hover:bg-white/90 text-[#474542] font-semibold'
                    }`}
                  >
                    <span className="text-[10px] font-black uppercase text-amber-700 bg-amber-100/80 px-2 py-0.5 rounded-full border border-amber-200">
                      Max Shrink
                    </span>
                    <div className="text-xs sm:text-sm font-black text-[#242322] mt-1">Extreme</div>
                    <div className="text-[9px] sm:text-xs text-[#5c5955] font-medium">Up to -80%</div>
                    {files.length > 0 && (
                      <span className="mt-1 text-[10px] font-extrabold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/60 shadow-2xs">
                        ~{getEstimatedSize('extreme')}
                      </span>
                    )}
                  </button>

                  {/* Recommended */}
                  <button
                    type="button"
                    onClick={() => { clearResult(); setPreset('recommended'); }}
                    className={`p-3 sm:p-4 rounded-[12px] border text-center transition-all flex flex-col items-center justify-between gap-1 cursor-pointer active:scale-95 ${
                      preset === 'recommended'
                        ? 'border-2 border-[#242322] bg-white/90 text-[#242322] font-black shadow-md ring-2 ring-[#242322]/15'
                        : 'border-white/60 bg-white/60 hover:bg-white/90 text-[#474542] font-semibold'
                    }`}
                  >
                    <span className="text-[10px] font-black uppercase text-[#15803d] bg-emerald-100/80 px-2 py-0.5 rounded-full border border-[#bbf7d0]">
                      Optimal
                    </span>
                    <div className="text-xs sm:text-sm font-black text-[#242322] mt-1">Recommended</div>
                    <div className="text-[9px] sm:text-xs text-[#5c5955] font-medium">Best Quality</div>
                    {files.length > 0 && (
                      <span className="mt-1 text-[10px] font-extrabold text-[#15803d] bg-[#f0fdf4] px-2 py-0.5 rounded-md border border-[#bbf7d0] shadow-2xs">
                        ~{getEstimatedSize('recommended')}
                      </span>
                    )}
                  </button>

                  {/* Light */}
                  <button
                    type="button"
                    onClick={() => { clearResult(); setPreset('low'); }}
                    className={`p-3 sm:p-4 rounded-[12px] border text-center transition-all flex flex-col items-center justify-between gap-1 cursor-pointer active:scale-95 ${
                      preset === 'low'
                        ? 'border-2 border-[#242322] bg-white/90 text-[#242322] font-black shadow-md ring-2 ring-[#242322]/15'
                        : 'border-white/60 bg-white/60 hover:bg-white/90 text-[#474542] font-semibold'
                    }`}
                  >
                    <span className="text-[10px] font-black uppercase text-[#242322] bg-[#f5f4f1] px-2 py-0.5 rounded-full border border-[#e6e3dd]">
                      High Res
                    </span>
                    <div className="text-xs sm:text-sm font-black text-[#242322] mt-1">Light</div>
                    <div className="text-[9px] sm:text-xs text-[#5c5955] font-medium">HD Output</div>
                    {files.length > 0 && (
                      <span className="mt-1 text-[10px] font-extrabold text-[#242322] bg-[#f5f4f1] px-2 py-0.5 rounded-md border border-[#e6e3dd] shadow-2xs">
                        ~{getEstimatedSize('low')}
                      </span>
                    )}
                  </button>
                </div>
              )}

              {/* Target File Size Controls View */}
              {mode === 'target' && (
                <div className="space-y-4 pt-1">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <div className="flex-1 space-y-1">
                      <label className="text-[11px] font-bold text-[#474542] uppercase tracking-wider">
                        Enter Desired Max Size
                      </label>
                      <div className="relative">
                        <input
                          type="number"
                          min="10"
                          max="50000"
                          value={targetVal}
                          onChange={(e) => { clearResult(); setTargetVal(Number(e.target.value)); }}
                          className="w-full pl-3.5 pr-20 py-2.5 rounded-[12px] border border-[#d6d2ca] focus:border-[#242322] focus:ring-2 focus:ring-[#242322]/15 text-[#242322] font-black text-sm outline-hidden transition-all bg-white"
                          placeholder="e.g. 200"
                        />
                        <div className="absolute right-1.5 top-1.5 bottom-1.5 flex items-center bg-[#f5f4f1] border border-[#e6e3dd] rounded-[7px] p-0.5">
                          <button
                            type="button"
                            onClick={() => { clearResult(); setTargetUnit('KB'); }}
                            className={`px-2.5 py-1 rounded-[5px] text-[10px] font-mono font-semibold transition-all cursor-pointer ${
                              targetUnit === 'KB'
                                ? 'bg-[#242322] text-white'
                                : 'text-[#5c5955] hover:text-[#242322]'
                            }`}
                          >
                            KB
                          </button>
                          <button
                            type="button"
                            onClick={() => { clearResult(); setTargetUnit('MB'); }}
                            className={`px-2.5 py-1 rounded-[5px] text-[10px] font-mono font-semibold transition-all cursor-pointer ${
                              targetUnit === 'MB'
                                ? 'bg-[#242322] text-white'
                                : 'text-[#5c5955] hover:text-[#242322]'
                            }`}
                          >
                            MB
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Quick Preset Size Pills */}
                    <div className="space-y-1">
                      <label className="text-[11px] font-mono text-[#5c5955] uppercase tracking-wider">
                        Quick Targets
                      </label>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {[
                          { val: 50, unit: 'KB' },
                          { val: 100, unit: 'KB' },
                          { val: 200, unit: 'KB' },
                          { val: 500, unit: 'KB' },
                          { val: 1, unit: 'MB' },
                          { val: 2, unit: 'MB' },
                        ].map((item) => (
                          <button
                            key={`${item.val}-${item.unit}`}
                            type="button"
                            onClick={() => {
                              clearResult();
                              setTargetVal(item.val);
                              setTargetUnit(item.unit as 'KB' | 'MB');
                            }}
                            className={`px-2.5 py-1.5 rounded-[7px] text-xs font-mono font-medium border transition-all cursor-pointer ${
                              targetVal === item.val && targetUnit === item.unit
                                ? 'border-[#242322] bg-[#242322] text-white'
                                : 'border-[#e6e3dd] bg-white hover:border-[#242322] text-[#242322]'
                            }`}
                          >
                            {item.val} {item.unit}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Approximate PDF Size Indicator Box */}
                  {files.length > 0 && getTargetEstimatedSize() && (
                    <div className="p-3.5 rounded-[10px] bg-[#f5f4f1] border border-[#e6e3dd] flex items-center justify-between gap-3 text-[#242322]">
                      <div className="flex items-center gap-2">
                        <Info className="w-4 h-4 text-[#b8322c] shrink-0" />
                        <div>
                          <p className="text-xs font-medium text-[#242322]">
                            Estimated PDF Size: <span className="font-mono font-semibold text-[#b8322c]">{getTargetEstimatedSize()?.estText}</span>
                          </p>
                          <p className="text-[10px] text-[#5c5955]">
                            Original file size is {formatBytes(files[0].file.size)}
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono bg-[#c93b35] text-white px-2 py-0.5 rounded-[5px] shrink-0">
                        {getTargetEstimatedSize()?.reductionPct} Reduction
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Main Desktop Action Compress Button */}
              <button
                onClick={handleCompress}
                disabled={isProcessing}
                className="w-full py-4 fz-btn-primary text-sm sm:text-base disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin text-amber-300" />
                    <span>Compressing PDF Locally...</span>
                  </>
                ) : (
                  <span>
                    {mode === 'target'
                      ? `Compress PDF to < ${targetVal} ${targetUnit}`
                      : 'Compress PDF File Now'}
                  </span>
                )}
              </button>
            </div>
          </div>
        )}

        {/* MOBILE LIQUID GLASS DYNAMIC ISLAND ACTION CAPSULE */}
        {files.length > 0 && (
          <div className="sm:hidden fz-floating-tools fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-sm apple-dynamic-island luma-glass-texture rounded-full p-1.5 shadow-2xl flex items-center justify-between gap-2 border border-white/80 animate-in slide-in-from-bottom-3 duration-200">
            <button
              type="button"
              onClick={() => setIsSettingsModalOpen(true)}
              className="px-3.5 py-2 rounded-full luma-glass-pill text-[#242322] font-black text-xs flex items-center gap-1.5 shrink-0 active:scale-95 transition-all cursor-pointer"
            >
              <Sliders className="w-3.5 h-3.5 text-[#b8322c]" />
              <span>{mode === 'preset' ? preset.toUpperCase() : `${targetVal}${targetUnit}`}</span>
            </button>

            {downloadUrl ? (
              <a
                href={downloadUrl}
                download={`compressed-${(files[0]?.file.name || 'document').replace(/\.[^.]+$/, '') + '.pdf'}`}
                className="fz-action flex-1 py-2.5 px-4 rounded-full bg-[#242322] hover:bg-[#141413] text-white font-black text-xs shadow-md flex items-center justify-center gap-1.5 active:scale-95 transition-all cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-white" />
                <span>Download PDF</span>
              </a>
            ) : (
              <button
                onClick={handleCompress}
                disabled={isProcessing}
                className="fz-action flex-1 py-2.5 px-4 rounded-full bg-[#1e1d1c] text-white font-black text-xs shadow-md flex items-center justify-center gap-1.5 disabled:opacity-50 active:scale-95 transition-all cursor-pointer"
              >
                {isProcessing && <Sparkles className="w-3.5 h-3.5 animate-spin text-amber-300" />}
                <span>Compress PDF</span>
              </button>
            )}
          </div>
        )}

        {/* MOBILE COMPRESSION OPTIONS MODAL */}
        {isSettingsModalOpen && (
          <div
            className="fixed inset-0 z-50 bg-[#1e1d1c]/60 backdrop-blur-md flex items-end justify-center p-0 animate-in fade-in duration-200"
            onClick={() => setIsSettingsModalOpen(false)}
          >
            <div
              className="bg-white w-full rounded-t-3xl border-t border-[#e6e3dd] shadow-2xl p-5 space-y-4 animate-in slide-in-from-bottom-6 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-2 border-b border-[#e6e3dd]">
                <h3 className="text-sm font-medium text-[#242322] flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-[#b8322c]" />
                  <span>Compression Level</span>
                </h3>
                <button
                  onClick={() => setIsSettingsModalOpen(false)}
                  className="p-1.5 rounded-full bg-[#f5f4f1] text-[#474542] hover:text-[#242322]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => {
                    clearResult();
                    setMode('preset');
                    setPreset('extreme');
                    setIsSettingsModalOpen(false);
                  }}
                  className={`w-full p-3.5 rounded-[10px] border text-left flex items-center justify-between gap-2 transition-colors ${
                    mode === 'preset' && preset === 'extreme'
                      ? 'border-[#242322] bg-[#f5f4f1] text-[#242322] font-semibold'
                      : 'border-[#e6e3dd] bg-white text-[#474542]'
                  }`}
                >
                  <div>
                    <div className="text-xs font-medium">Extreme (Max Shrink)</div>
                    <div className="text-[10px] text-[#5c5955]">Up to -80% size reduction</div>
                  </div>
                  <span className="text-xs font-mono text-amber-800 bg-amber-100 px-2 py-0.5 rounded-[5px]">
                    ~{getEstimatedSize('extreme')}
                  </span>
                </button>

                <button
                  onClick={() => {
                    clearResult();
                    setMode('preset');
                    setPreset('recommended');
                    setIsSettingsModalOpen(false);
                  }}
                  className={`w-full p-3.5 rounded-[10px] border text-left flex items-center justify-between gap-2 transition-colors ${
                    mode === 'preset' && preset === 'recommended'
                      ? 'border-[#242322] bg-[#f5f4f1] text-[#242322] font-semibold'
                      : 'border-[#e6e3dd] bg-white text-[#474542]'
                  }`}
                >
                  <div>
                    <div className="text-xs font-medium">Optimal (Recommended)</div>
                    <div className="text-[10px] text-[#5c5955]">Best balance of quality & size</div>
                  </div>
                  <span className="text-xs font-mono text-[#15803d] bg-[#f0fdf4] px-2 py-0.5 rounded-[5px]">
                    ~{getEstimatedSize('recommended')}
                  </span>
                </button>

                <button
                  onClick={() => {
                    clearResult();
                    setMode('preset');
                    setPreset('low');
                    setIsSettingsModalOpen(false);
                  }}
                  className={`w-full p-3.5 rounded-[10px] border text-left flex items-center justify-between gap-2 transition-colors ${
                    mode === 'preset' && preset === 'low'
                      ? 'border-[#242322] bg-[#f5f4f1] text-[#242322] font-semibold'
                      : 'border-[#e6e3dd] bg-white text-[#474542]'
                  }`}
                >
                  <div>
                    <div className="text-xs font-medium">Light (High Res)</div>
                    <div className="text-[10px] text-[#5c5955]">HD Output quality preservation</div>
                  </div>
                  <span className="text-xs font-mono text-[#474542] bg-[#f5f4f1] border border-[#e6e3dd] px-2 py-0.5 rounded-[5px]">
                    ~{getEstimatedSize('low')}
                  </span>
                </button>
              </div>

              <button
                onClick={() => setIsSettingsModalOpen(false)}
                className="w-full py-3 rounded-[12px] bg-[#1e1d1c] text-white font-black text-xs shadow-md"
              >
                Apply Selection
              </button>
            </div>
          </div>
        )}

        {/* Compression Result Banner */}
        {resultInfo && downloadUrl && (
          <div className="p-5 sm:p-6 rounded-[12px] sm:rounded-[14px] bg-[#f0fdf4] border border-[#bbf7d0] text-[#15803d] space-y-4 shadow-md animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-left w-full sm:w-auto">
                <div className="w-10 h-10 rounded-[12px] bg-[#242322] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-black text-[#242322] flex items-center gap-1.5">
                    <span>PDF Successfully Compressed!</span>
                    {getSavedPercent() > 0 && (
                      <span className="text-[10px] font-black bg-[#242322] text-white px-2 py-0.5 rounded-md shadow-2xs">
                        {getSavedPercent()}% Saved
                      </span>
                    )}
                  </h4>
                  <p className="text-xs text-[#474542] font-medium mt-0.5">
                    Reduced from {formatBytes(resultInfo.origSize)} to{' '}
                    <strong className="text-[#15803d] font-bold">{formatBytes(resultInfo.compSize)}</strong>
                  </p>
                </div>
              </div>

              <DownloadActions source={downloadUrl} fileName={`compressed-${(files[0]?.file.name || 'document').replace(/\.[^.]+$/, '') + '.pdf'}`} />
            </div>
          </div>
        )}

        <FileReadyModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          downloadUrl={downloadUrl}
          fileName={`compressed-${(files[0]?.file.name || 'document').replace(/\.[^.]+$/, '') + '.pdf'}`}
          fileSizeKb={resultInfo ? Math.round(resultInfo.compSize / 1024) : null}
          previewUrl={thumbnails[0]?.dataUrl || null}
          fileType="pdf"
          title="Your Compressed PDF is Ready"
          subtitle={`Size reduced by ${getSavedPercent()}% (${resultInfo ? formatBytes(resultInfo.origSize) : ''} → ${resultInfo ? formatBytes(resultInfo.compSize) : ''}) with zero cloud uploads.`}
          onReset={() => {
            clearResult();
            setFiles([]);
            setThumbnails([]);
          }}
        />
      </div>
    </ToolLayout>
  );
}

