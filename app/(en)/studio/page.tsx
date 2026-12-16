'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { ToolLayout } from '@/components/ToolLayout';
import { toast } from 'sonner';
import { triggerBrowserDownload } from '@/lib/download-helper';
import { matchTool, rankToolsForSearch, isPicsToPdfQuery } from '@/lib/tool-search';
import {
  Edit3,
  Minimize2,
  Combine,
  Split,
  Grid,
  FileCheck,
  Stamp,
  Lock,
  ImageIcon,
  Camera,
  FileImage,
  FileText,
  UserCheck,
  Scissors,
  Smartphone,
  Sparkles,
  Upload,
  RefreshCw,
  Download,
  ArrowRight,
  Zap,
} from 'lucide-react';
import { compressPDF, renderPDFPagesToImages } from '@/lib/pdf-engine';
import { imagesToPDF } from '@/lib/image-engine';

export const MASTER_TOOLS = [
  { id: 'edit-pdf', name: 'Edit PDF Online', slug: '/pdf/edit', desc: 'Add text, whiteout content, draw & sign', icon: Edit3, category: 'pdf', badge: 'Interactive' },
  { id: 'compress-pdf', name: 'Compress PDF', slug: '/pdf/compress', desc: 'Shrink PDF size up to 80%', icon: Minimize2, category: 'pdf', badge: 'Popular' },
  { id: 'compress-200kb', name: 'Compress PDF to 200KB', slug: '/pdf/compress-to-200kb', desc: 'Target size for form uploads', icon: Minimize2, category: 'pdf' },
  { id: 'merge-pdf', name: 'Merge PDF', slug: '/pdf/merge', desc: 'Combine multiple PDFs into one', icon: Combine, category: 'pdf' },
  { id: 'split-pdf', name: 'Split PDF', slug: '/pdf/split', desc: 'Extract pages & custom page ranges', icon: Split, category: 'pdf' },
  { id: 'organize-pdf', name: 'Organize PDF', slug: '/pdf/organize', desc: 'Rotate, reorder & delete pages', icon: Grid, category: 'pdf' },
  { id: 'ocr-pdf', name: 'PDF OCR Text Extractor', slug: '/pdf/ocr', desc: 'Extract editable text via AI Tesseract', icon: FileCheck, category: 'pdf', badge: 'AI Wasm' },
  { id: 'watermark-pdf', name: 'Watermark PDF', slug: '/pdf/watermark', desc: 'Add text watermark overlays', icon: Stamp, category: 'pdf' },
  { id: 'protect-pdf', name: 'Password Protect PDF', slug: '/pdf/protect', desc: 'Encrypt PDF with password', icon: Lock, category: 'pdf' },
  { id: 'pdf-to-word', name: 'PDF to Word (DOCX)', slug: '/pdf/pdf-to-word', desc: 'Convert PDF to editable Word document', icon: FileText, category: 'pdf', badge: 'Popular' },
  { id: 'word-to-pdf', name: 'Word to PDF Converter', slug: '/pdf/word-to-pdf', desc: 'Convert Word DOCX to crisp PDF', icon: FileText, category: 'pdf', badge: 'New' },
  { id: 'pdf-to-image', name: 'PDF to JPG / PNG', slug: '/pdf/to-image', desc: 'Convert PDF pages into high-res images', icon: ImageIcon, category: 'pdf' },
  { id: 'pics-to-pdf', name: 'Pics to PDF (JPG / PNG to PDF)', slug: '/image/pics-to-pdf', desc: 'Turn photos, scans, JPG & PNG into PDF', icon: Camera, category: 'image', badge: 'Popular', keywords: ['jpg to pdf', 'jpeg to pdf', 'png to pdf', 'image to pdf', 'photo to pdf', 'photos to pdf', 'pics to pdf', 'pic to pdf', 'convert photo to pdf', 'convert jpg to pdf', 'jpg2pdf'] },
  { id: 'png-to-jpg', name: 'PNG to JPG Converter', slug: '/image/png-to-jpg', desc: 'Bulk convert PNG to JPG with background color', icon: FileImage, category: 'image', badge: 'Bulk' },
  { id: 'png-to-pdf', name: 'PNG to PDF Converter', slug: '/image/pics-to-pdf', desc: 'Combine PNG images into a PDF document', icon: FileText, category: 'image', keywords: ['png to pdf', 'png2pdf', 'image to pdf'] },
  { id: 'jpg-to-png', name: 'JPG to PNG Converter', slug: '/image/jpg-to-png', desc: 'Lossless quality JPG to PNG conversion', icon: FileImage, category: 'image' },
  { id: 'compress-img', name: 'Compress Image (Target KB)', slug: '/image/compress', desc: 'Compress to <20KB, <50KB, <100KB', icon: Minimize2, category: 'image', badge: 'Target KB' },
  { id: 'passport-maker', name: 'Passport Photo Maker', slug: '/image/passport-maker', desc: 'Crop to US, UK, Schengen & India specs', icon: UserCheck, category: 'image', badge: 'Presets' },
  { id: 'remove-bg', name: 'AI Background Remover', slug: '/image/remove-background', desc: 'Remove photo backgrounds 100% locally', icon: Scissors, category: 'image', badge: 'AI' },
  { id: 'heic-to-jpg', name: 'Apple HEIC to JPG', slug: '/image/convert-heic', desc: 'Convert iPhone HEIC photos to JPG', icon: Smartphone, category: 'image' },
  { id: 'resize-img', name: 'Resize Image (Pixels / %)', slug: '/image/resize', desc: 'Resize image dimensions cleanly', icon: ImageIcon, category: 'image' },
  { id: 'to-pdf', name: 'Image to PDF Converter', slug: '/image/pics-to-pdf', desc: 'Combine JPG, PNG, WebP into PDF', icon: FileText, category: 'image', keywords: ['jpg to pdf', 'png to pdf', 'image to pdf'] },
];

export default function FlagshipStudioPage() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'pdf' | 'image'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const q = new URLSearchParams(window.location.search).get('q')?.trim();
    if (q) {
      queueMicrotask(() => setSearchQuery(q));
    }
  }, []);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [selectedToolId, setSelectedToolId] = useState<string>('compress-pdf');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);

  const filteredTools = useMemo(() => {
    const isImageToPdf = isPicsToPdfQuery(searchQuery);
    const categoryTools = MASTER_TOOLS.filter((tool) => {
      if (activeCategory === 'all') return true;
      if (isImageToPdf && (tool.id === 'pics-to-pdf' || tool.id === 'to-pdf')) return true;
      return tool.category === activeCategory;
    });
    const matches = categoryTools.filter((tool) => matchTool(tool, searchQuery));
    return rankToolsForSearch(matches, searchQuery);
  }, [activeCategory, searchQuery]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    if (!selected.length) return;
    setUploadedFiles((prev) => [...prev, ...selected]);
    toast.success(`Loaded ${selected.length} file(s) into Master Studio Canvas.`);
  };

  const handleQuickExecute = async () => {
    if (!uploadedFiles.length) {
      toast.error('Please upload at least one file to execute tools.');
      return;
    }

    setIsProcessing(true);
    toast.info('Processing file in Flagship All-in-One Studio...');

    try {
      const file = uploadedFiles[0];

      if (selectedToolId === 'compress-pdf' && file.type === 'application/pdf') {
        const compressedBytes = await compressPDF(file, 'recommended');
        const blob = new Blob([new Uint8Array(compressedBytes)], { type: 'application/pdf' });
        setOutputUrl(URL.createObjectURL(blob));
        toast.success('PDF compressed successfully!');
      } else if ((selectedToolId === 'pics-to-pdf' || selectedToolId === 'to-pdf') && file.type.startsWith('image/')) {
        const pdfBytes = await imagesToPDF(uploadedFiles, 'portrait', 'a4', 20);
        const blob = new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });
        setOutputUrl(URL.createObjectURL(blob));
        toast.success('Images converted to PDF successfully!');
      } else if (selectedToolId === 'pdf-to-image' && file.type === 'application/pdf') {
        const pageImages = await renderPDFPagesToImages(file, 1.5);
        if (pageImages.length > 0) {
          setOutputUrl(pageImages[0].dataUrl);
          toast.success('PDF Page 1 rendered to Image!');
        }
      } else {
        const tool = MASTER_TOOLS.find((t) => t.id === selectedToolId);
        toast.info(`Redirecting to dedicated ${tool?.name} workspace...`);
        window.location.href = tool?.slug || '/pdf/compress';
      }
    } catch {
      toast.error('Failed to execute tool. Opening dedicated workspace...');
      const tool = MASTER_TOOLS.find((t) => t.id === selectedToolId);
      window.location.href = tool?.slug || '/pdf/compress';
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <ToolLayout
      slug="/studio"
      title="Flagship All-in-One PDF & Image Studio"
      subtitle="Access all 100+ PDF editing, compression, OCR, watermark, protection, conversion, passport maker, background removal, and resize tools at a glance on one single interactive page."
      badgeText="Flagship All-in-One Suite"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Master Banner & Quick Workspace */}
        <div className="bg-white p-8 sm:p-12 rounded-[16px] text-[#242322] border border-[#e6e3dd] space-y-8">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] bg-[#f5f4f1] text-[#242322] font-mono font-semibold text-xs border border-[#e6e3dd]">
              <Sparkles className="w-3.5 h-3.5 text-[#c93b35]" /> Flagship All-in-One Master Workspace
            </span>
            <h2 className="fz-display text-2xl sm:text-4xl text-[#242322]">
              One Single Page. All Tools At A Glance.
            </h2>
            <p className="text-[#474542] text-xs sm:text-sm max-w-2xl leading-relaxed">
              Upload any document or image once and execute PDF compression, editing, OCR, format conversions, passport photos, and background removal seamlessly.
            </p>
          </div>

          {/* Master Drag & Drop File Upload */}
          <div className="bg-[#faf9f7] p-6 sm:p-8 rounded-[12px] border border-dashed border-[#d6d3ce] text-center space-y-4">
            <div className="w-12 h-12 rounded-[8px] bg-[#242322] text-white flex items-center justify-center mx-auto">
              <Upload className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#242322]">Upload PDFs or Images into Master Studio</h3>
              <p className="text-xs text-[#5c5955] mt-1">
                Supports PDF, JPG, PNG, WebP, HEIC files. 100% private client-side processing.
              </p>
            </div>

            <label className="fz-btn-primary px-6 py-3.5 text-sm cursor-pointer">
              <Upload className="w-4 h-4 text-white" />
              <span>Upload Files to Master Studio</span>
              <input
                type="file"
                accept="image/*,application/pdf"
                multiple
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            {uploadedFiles.length > 0 && (
              <div className="pt-4 border-t border-[#e6e3dd] flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-[#242322]">
                <span>Loaded ({uploadedFiles.length} files):</span>
                {uploadedFiles.map((f, i) => (
                  <span key={i} className="bg-white border border-[#e6e3dd] text-[#242322] px-2.5 py-1 rounded-[6px] text-[11px] truncate max-w-[150px]">
                    {f.name}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Tools Catalog Bar & Search (All 20 Tools at a Glance) */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-5 rounded-[14px] border border-[#e6e3dd]">
            <div className="fz-pill-group">
              <button
                onClick={() => setActiveCategory('all')}
                className={`fz-pill ${activeCategory === 'all' ? 'active' : ''}`}
              >
                All Tools ({MASTER_TOOLS.length})
              </button>
              <button
                onClick={() => setActiveCategory('pdf')}
                className={`fz-pill ${activeCategory === 'pdf' ? 'active' : ''}`}
              >
                PDF Tools (10)
              </button>
              <button
                onClick={() => setActiveCategory('image')}
                className={`fz-pill ${activeCategory === 'image' ? 'active' : ''}`}
              >
                Image Tools (10)
              </button>
            </div>

            <div className="w-full sm:w-72">
              <input
                type="text"
                placeholder="Search tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#faf9f7] border border-[#e6e3dd] rounded-[8px] px-4 py-2.5 text-xs font-medium text-[#242322] placeholder:text-[#5c5955] focus:outline-none focus:bg-white focus:border-[#242322]"
              />
            </div>
          </div>

          {/* 20 Master Tools Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredTools.map((tool) => {
              const Icon = tool.icon;
              const isSelected = selectedToolId === tool.id;

              return (
                <div
                  key={tool.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedToolId(tool.id);
                    }
                  }}
                  onClick={() => setSelectedToolId(tool.id)}
                  className={`p-5 rounded-[14px] border transition-all cursor-pointer flex flex-col justify-between group relative ${
                    isSelected
                      ? 'border-2 border-[#c93b35] bg-[#f5f4f1]'
                      : 'bg-white border-[#e6e3dd] hover:border-[#242322]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-10 h-10 rounded-[8px] flex items-center justify-center border transition-colors ${
                          isSelected
                            ? 'bg-[#c93b35] text-white border-[#c93b35]'
                            : 'bg-[#f5f4f1] text-[#242322] border-[#e6e3dd] group-hover:bg-[#242322] group-hover:text-white group-hover:border-[#242322]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>

                      {(() => {
                        const isRecommended = isPicsToPdfQuery(searchQuery) && (tool.id === 'pics-to-pdf' || tool.id === 'to-pdf');
                        const badgeText = isRecommended ? 'Recommended' : tool.badge;
                        return badgeText ? (
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-[6px] border ${
                            isRecommended ? 'bg-[#c93b35] text-white border-[#c93b35]' : 'bg-[#f5f4f1] text-[#474542] border-[#e6e3dd]'
                          }`}>
                            {badgeText}
                          </span>
                        ) : null;
                      })()}
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-[#242322]">
                        {tool.name}
                      </h4>
                      <p className="text-xs text-[#474542] mt-1 line-clamp-2">{tool.desc}</p>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#e6e3dd] flex items-center justify-between text-xs font-semibold text-[#242322]">
                    <span>{isSelected ? 'Selected in Master Studio' : 'Open Tool'}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Tool Direct Action Bar */}
        <div className="bg-white p-6 rounded-[14px] border border-[#e6e3dd] space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#15803d]" />
              <h3 className="text-base font-semibold text-[#242322]">
                Active Master Tool: {MASTER_TOOLS.find((t) => t.id === selectedToolId)?.name}
              </h3>
            </div>

            <Link
              href={MASTER_TOOLS.find((t) => t.id === selectedToolId)?.slug || '/pdf/compress'}
              className="text-xs font-semibold text-[#242322] hover:underline underline-offset-4 flex items-center gap-1"
            >
              <span>Go to Full Page Tool</span> <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <button
            onClick={handleQuickExecute}
            disabled={isProcessing}
            className="fz-btn-primary w-full py-4 text-sm cursor-pointer disabled:opacity-50"
          >
            {isProcessing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
            <span>Execute {MASTER_TOOLS.find((t) => t.id === selectedToolId)?.name} Now</span>
          </button>

          {outputUrl && (
            <div className="p-5 rounded-[14px] bg-[#f5f4f1] border border-[#e6e3dd] flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-[#242322]">Result Processed in Master Studio!</p>
                <p className="text-[11px] text-[#5c5955] font-medium">Your processed file is ready for download.</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (outputUrl) {
                    const ext = selectedToolId === 'to-image' ? 'png' : 'pdf';
                    triggerBrowserDownload(outputUrl, `filezenith-studio-result.${ext}`);
                  }
                }}
                className="fz-btn-primary px-5 py-2.5 text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-4 h-4" /> Download Result
              </button>
            </div>
          )}
        </div>
      </div>
    </ToolLayout>
  );
}
