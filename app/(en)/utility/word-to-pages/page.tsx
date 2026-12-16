'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ToolLayout } from '@/components/ToolLayout';
import { FileUploader, FileItem } from '@/components/FileUploader';
import { convertWordToPages } from '@/lib/apple-engine';
import {
  Download,
  FileText,
  CheckCircle2,
  Sparkles,
  RefreshCw,
  ArrowLeftRight,
  ShieldCheck,
  Zap,
  Lock,
  Layers,
  Laptop,
  BookOpen,
} from 'lucide-react';
import { toast } from 'sonner';

export default function WordToPagesPage() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progressPercent, setProgressPercent] = useState(0);
  const [progressMessage, setProgressMessage] = useState('');
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [downloadName, setDownloadName] = useState('converted-document.pages');
  const [stats, setStats] = useState<{ pageCount: number; fileSizeKB: number } | null>(null);

  const handleFilesChange = (selected: FileItem[]) => {
    setFiles(selected);
    setDownloadUrl(null);
    setStats(null);
    setProgressPercent(0);
    setProgressMessage('');
  };

  const handleReset = () => {
    setFiles([]);
    setDownloadUrl(null);
    setStats(null);
    setProgressPercent(0);
    setProgressMessage('');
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
    setProgressPercent(10);
    setProgressMessage('Analyzing Word document layout & typography...');

    try {
      const result = await convertWordToPages(file, (percent, message) => {
        setProgressPercent(percent);
        setProgressMessage(message);
      });

      const url = URL.createObjectURL(result.blob);
      const baseName = file.name.replace(/\.[^/.]+$/, '');
      const outName = `${baseName}.pages`;

      setDownloadUrl(url);
      setDownloadName(outName);
      setStats({
        pageCount: result.pageCount,
        fileSizeKB: result.fileSizeKB,
      });

      toast.success('Word document successfully converted to Apple Pages (.pages)!');
    } catch (err: any) {
      console.error('Word to Pages conversion error:', err);
      toast.error(err?.message || 'Failed to convert Word document to Pages.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <ToolLayout
      slug="/utility/word-to-pages"
      title="Word to Pages Converter Online"
      subtitle="Convert Microsoft Word (.docx) documents to Apple Pages (.pages) format directly in your browser. 100% free with zero server uploads."
    >
      <div className="space-y-8">
        {/* 1-Click Interactive Direction Switcher */}
        <div className="bg-[#f5f4f1] p-1.5 rounded-[12px] flex items-center justify-center max-w-xl mx-auto border border-[#e6e3dd] shadow-2xs">
          <div className="flex-1 py-2.5 px-3 sm:px-4 rounded-xl bg-white text-[#b8322c] font-extrabold text-xs sm:text-sm shadow-xs flex items-center justify-center gap-1.5 sm:gap-2">
            <span className="w-2 h-2 rounded-full bg-[#242322] animate-pulse"></span>
            <span>Word (.docx) → Pages (.pages)</span>
          </div>

          <Link
            href="/utility/pages-to-word"
            className="flex-1 py-2.5 px-3 sm:px-4 rounded-xl text-[#474542] hover:text-[#242322] font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 sm:gap-2 group"
          >
            <ArrowLeftRight className="w-3.5 h-3.5 text-[#5c5955] group-hover:text-orange-600 transition-transform group-hover:rotate-180" />
            <span className="hidden xs:inline">Pages → Word</span>
            <span className="xs:hidden">Reverse</span>
          </Link>
        </div>

        {/* Visual Format Flow Hero */}
        <div className="relative overflow-hidden rounded-[14px] bg-white border border-[#e6e3dd] p-6 sm:p-8 shadow-sm">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-56 h-56 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-56 h-56 bg-orange-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 max-w-2xl mx-auto">
            {/* Source: Word */}
            <div className="flex items-center gap-3 w-full sm:w-auto p-4 rounded-[12px] bg-white border border-[#e6e3dd] shadow-2xs">
              <div className="w-12 h-12 rounded-xl bg-[#242322] text-white flex items-center justify-center shrink-0 shadow-xs">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#b8322c] block">Source Format</span>
                <h3 className="text-base font-black text-[#242322]">Microsoft Word</h3>
                <span className="text-xs text-[#5c5955] font-medium">.docx Document</span>
              </div>
            </div>

            {/* Middle Pipeline Arrow */}
            <div className="flex flex-col items-center justify-center shrink-0">
              <div className="p-3 rounded-full bg-[#f5f4f1] text-[#b8322c] border border-[#e6e3dd] shadow-2xs">
                <ArrowLeftRight className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-[#5c5955] mt-1 uppercase tracking-wider">Client Bridge</span>
            </div>

            {/* Target: Apple Pages */}
            <div className="flex items-center gap-3 w-full sm:w-auto p-4 rounded-[12px] bg-white border border-orange-100 shadow-2xs">
              <div className="w-12 h-12 rounded-xl bg-[#242322] text-white flex items-center justify-center shrink-0 shadow-xs">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-orange-700 block">Target Format</span>
                <h3 className="text-base font-black text-[#242322]">Apple Pages</h3>
                <span className="text-xs text-[#5c5955] font-medium">.pages package</span>
              </div>
            </div>
          </div>
        </div>

        {/* Conversion Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3">
          <div className="p-3 sm:p-4 rounded-[12px] bg-white border border-[#e6e3dd] shadow-2xs flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#f0fdf4] text-emerald-600 shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-black text-[#242322]">100% Private</h4>
              <p className="text-[10px] text-[#5c5955] font-medium">Zero cloud uploads</p>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-[12px] bg-white border border-[#e6e3dd] shadow-2xs flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#f5f4f1] text-[#b8322c] shrink-0">
              <Laptop className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-black text-[#242322]">No Mac Needed</h4>
              <p className="text-[10px] text-[#5c5955] font-medium">Runs on Windows PC</p>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-[12px] bg-white border border-[#e6e3dd] shadow-2xs flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-orange-50 text-orange-600 shrink-0">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-black text-[#242322]">Instant Speed</h4>
              <p className="text-[10px] text-[#5c5955] font-medium">Local browser engine</p>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-[12px] bg-white border border-[#e6e3dd] shadow-2xs flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#f5f4f1] text-[#b8322c] shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-black text-[#242322]">No Account</h4>
              <p className="text-[10px] text-[#5c5955] font-medium">100% free & unlimited</p>
            </div>
          </div>
        </div>

        {/* Uploader Section */}
        <div className="space-y-4">
          <FileUploader
            accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            multiple={false}
            files={files}
            onFilesSelected={handleFilesChange}
            onRemoveFile={handleReset}
            title="Upload Microsoft Word (.docx) document to convert to Pages"
            subtitle="Drag & drop or tap to select document from your computer or mobile device."
          />

          {files.length > 0 && !downloadUrl && (
            <div className="space-y-3">
              <button
                onClick={handleConvert}
                disabled={isProcessing}
                className="w-full py-4 rounded-[12px] bg-[#242322] hover:bg-[#141413] text-white font-black text-sm sm:text-base shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>Packaging Apple Pages Document...</span>
                  </>
                ) : (
                  <>
                    <BookOpen className="w-5 h-5" />
                    <span>Convert Word to Apple Pages (.pages)</span>
                  </>
                )}
              </button>

              {/* Live Progress Feedback */}
              {isProcessing && (
                <div className="p-4 rounded-[12px] bg-[#1e1d1c] text-white space-y-2.5 shadow-lg border border-[#353431]">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="flex items-center gap-2 text-[#d6d3ce]">
                      <Sparkles className="w-3.5 h-3.5 animate-spin" />
                      {progressMessage || 'Compiling Apple Pages (.pages) archive...'}
                    </span>
                    <span className="font-mono text-[#d6d3ce]">{progressPercent}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#292826] overflow-hidden">
                    <div
                      className="h-full bg-[#c93b35] transition-all duration-300 rounded-full"
                      style={{ width: `${Math.max(progressPercent, 5)}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Success Result Card */}
          {downloadUrl && (
            <div className="p-5 sm:p-6 rounded-[12px] sm:rounded-[14px] bg-[#f0fdf4] border border-[#bbf7d0] text-[#15803d] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md animate-in fade-in duration-200">
              <div className="flex items-center gap-3 text-left w-full sm:w-auto">
                <div className="w-11 h-11 rounded-[12px] bg-[#242322] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-black text-sm sm:text-base text-[#242322] flex items-center gap-1.5">
                    <span>Apple Pages Package (.pages) Ready!</span>
                  </h4>
                  <p className="text-xs text-[#474542] font-medium">
                    {stats
                      ? `${stats.pageCount} page(s) compiled • ${stats.fileSizeKB} KB`
                      : 'Converted 100% locally with zero server file uploads.'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-3.5 rounded-[12px] border border-[#e6e3dd] hover:bg-[#f5f4f1] text-[#474542] font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5"
                  title="Convert another Word document"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span className="hidden sm:inline">New File</span>
                </button>

                <a
                  href={downloadUrl}
                  download={downloadName}
                  className="flex-1 sm:flex-initial px-6 py-3.5 rounded-[12px] bg-[#242322] hover:bg-[#141413] active:scale-95 text-white font-black text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Pages (.pages)</span>
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Technical Deep Dive: Why Convert Word to Apple Pages? */}
        <section className="space-y-4">
          <div className="text-center max-w-2xl mx-auto space-y-1">
            <h2 className="text-lg sm:text-2xl font-black text-[#242322]">
              Why Convert Word Documents to Apple Pages?
            </h2>
            <p className="text-xs sm:text-sm text-[#5c5955] font-medium">
              Understand document package compatibility between Windows Word and macOS iWork.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-[12px] sm:rounded-[14px] bg-white border border-[#e6e3dd] shadow-2xs space-y-2">
              <div className="w-9 h-9 rounded-xl bg-[#f5f4f1] text-[#b8322c] flex items-center justify-center font-black text-xs">
                DOCX
              </div>
              <h3 className="text-sm font-black text-[#242322]">Microsoft OOXML Standard</h3>
              <p className="text-xs text-[#474542] leading-relaxed font-medium">
                DOCX documents store content in <code>word/document.xml</code> according to Microsoft Office Open XML specifications. While powerful, it often produces layout shifts and font discrepancies when viewed on Apple devices without conversion.
              </p>
            </div>

            <div className="p-5 rounded-[12px] sm:rounded-[14px] bg-white border border-[#e6e3dd] shadow-2xs space-y-2">
              <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-700 flex items-center justify-center font-black text-xs">
                PAGES
              </div>
              <h3 className="text-sm font-black text-[#242322]">Apple Typography & Canvas</h3>
              <p className="text-xs text-[#474542] leading-relaxed font-medium">
                Apple Pages features superior typographic rendering, seamless iCloud collaboration, and optimized touch interactions on iPad and iPhone. Converting ensures Mac teams receive a document tailored to their ecosystem.
              </p>
            </div>

            <div className="p-5 rounded-[12px] sm:rounded-[14px] bg-white border border-[#e6e3dd] shadow-2xs space-y-2">
              <div className="w-9 h-9 rounded-xl bg-[#f5f4f1] text-[#b8322c] flex items-center justify-center font-black text-xs">
                ZERO
              </div>
              <h3 className="text-sm font-black text-[#242322]">Safe Client-Side Creation</h3>
              <p className="text-xs text-[#474542] leading-relaxed font-medium">
                FileZenith packages the document directly in browser memory, assembling vector graphics, formatting streams, and embedded metadata so the generated file opens smoothly on macOS Pages and iOS devices.
              </p>
            </div>
          </div>
        </section>

        {/* Technical Specs & Compatibility Matrix */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-xl bg-[#f5f4f1] text-[#b8322c] border border-[#e6e3dd] shrink-0">
              <Layers className="w-4 h-4 text-[#b8322c]" />
            </div>
            <h2 className="text-base sm:text-xl font-black text-[#242322]">
              Technical Specifications & Compatibility
            </h2>
          </div>

          <div className="overflow-x-auto rounded-[12px] border border-[#e6e3dd] bg-white shadow-2xs">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#e6e3dd] bg-[#faf9f7]">
                  <th className="p-3 sm:p-4 font-black text-[#242322]">Specification</th>
                  <th className="p-3 sm:p-4 font-black text-[#b8322c]">FileZenith Engine</th>
                  <th className="p-3 sm:p-4 font-bold text-[#5c5955]">Compatibility Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e6e3dd] font-medium">
                <tr className="hover:bg-[#faf9f7]">
                  <td className="p-3 sm:p-4 font-bold text-[#242322]">Supported Input Formats</td>
                  <td className="p-3 sm:p-4 text-[#b8322c] font-bold">.docx</td>
                  <td className="p-3 sm:p-4 text-[#474542]">Microsoft Word 2007-2024, Office 365, Google Docs exports</td>
                </tr>
                <tr className="hover:bg-[#faf9f7]">
                  <td className="p-3 sm:p-4 font-bold text-[#242322]">Generated Output Format</td>
                  <td className="p-3 sm:p-4 text-[#b8322c] font-bold">.pages (Apple iWork)</td>
                  <td className="p-3 sm:p-4 text-[#474542]">Native Apple Pages package opens on macOS, iPadOS, iOS, and iCloud Pages</td>
                </tr>
                <tr className="hover:bg-[#faf9f7]">
                  <td className="p-3 sm:p-4 font-bold text-[#242322]">Device Requirement</td>
                  <td className="p-3 sm:p-4 text-[#b8322c] font-bold">Universal (Windows PC, Mac, Mobile)</td>
                  <td className="p-3 sm:p-4 text-[#474542]">Generate Apple Pages files directly from a Windows computer without macOS</td>
                </tr>
                <tr className="hover:bg-[#faf9f7]">
                  <td className="p-3 sm:p-4 font-bold text-[#242322]">Confidentiality Guarantee</td>
                  <td className="p-3 sm:p-4 text-[#b8322c] font-bold">100% In-Browser Isolation</td>
                  <td className="p-3 sm:p-4 text-[#474542]">Zero files sent over the network; legal, financial, and personal text is completely private</td>
                </tr>
                <tr className="hover:bg-[#faf9f7]">
                  <td className="p-3 sm:p-4 font-bold text-[#242322]">Pricing & Restrictions</td>
                  <td className="p-3 sm:p-4 text-[#b8322c] font-bold">100% Free Forever</td>
                  <td className="p-3 sm:p-4 text-[#474542]">No page limits, no watermarks, and no sign-up requirement</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </ToolLayout>
  );
}
