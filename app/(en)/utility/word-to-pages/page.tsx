'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ToolLayout } from '@/components/ToolLayout';
import { FileUploader, FileItem } from '@/components/FileUploader';
import { convertWordToPagesCompat } from '@/lib/apple-engine';
import {
  Download,
  FileText,
  CheckCircle2,
  RefreshCw,
  ArrowLeftRight,
  ShieldCheck,
  Zap,
  Lock,
  BookOpen,
  Info,
} from 'lucide-react';
import { toast } from 'sonner';
import { triggerBrowserDownload } from '@/lib/download-helper';

export default function WordToPagesPage() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [outputMode, setOutputMode] = useState<'rtf' | 'docx'>('rtf');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progressPercent, setProgressPercent] = useState(0);
  const [progressMessage, setProgressMessage] = useState('');
  const [downloadBlob, setDownloadBlob] = useState<Blob | null>(null);
  const [downloadName, setDownloadName] = useState('converted-for-pages.rtf');
  const [stats, setStats] = useState<{ wordCount: number; pageCount: number; fileSizeKB: number } | null>(null);

  const handleFilesChange = (selected: FileItem[]) => {
    setFiles(selected);
    setDownloadBlob(null);
    setStats(null);
    setProgressPercent(0);
    setProgressMessage('');
  };

  const handleReset = () => {
    setFiles([]);
    setDownloadBlob(null);
    setStats(null);
    setProgressPercent(0);
    setProgressMessage('');
  };

  const handleConvert = async () => {
    if (files.length === 0) {
      toast.error('Please choose a Word (.docx) file first.');
      return;
    }

    const file = files[0].file;
    if (!file.name.toLowerCase().endsWith('.docx')) {
      toast.error('Only modern .docx files are supported. Re-save legacy .doc files as .docx first.');
      return;
    }

    setIsProcessing(true);
    setProgressPercent(10);
    setProgressMessage('Parsing Microsoft Word (.docx) structure...');

    try {
      const result = await convertWordToPagesCompat(file, outputMode, (percent, message) => {
        setProgressPercent(percent);
        setProgressMessage(message);
      });

      const baseName = file.name.replace(/\.[^/.]+$/, '');
      const outName = `${baseName}-apple-pages.${result.extension}`;

      setDownloadBlob(result.blob);
      setDownloadName(outName);
      setStats({
        wordCount: result.wordCount,
        pageCount: result.pageCount,
        fileSizeKB: result.fileSizeKB,
      });

      toast.success(`Apple Pages-compatible .${result.extension} file is ready.`);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to convert Word document.';
      toast.error(message);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <ToolLayout
      slug="/utility/word-to-pages"
      title="Word to Pages Converter (DOCX to Apple Pages)"
      subtitle="Prepare Microsoft Word (.docx) files for Apple Pages cleanly in your browser as editable Rich Text (.rtf) or stripped clean DOCX without uploading drafts."
      badgeText="DOCX to Apple Pages"
    >
      <div className="space-y-6">
        {/* Bidirectional Navigation Tab */}
        <div className="bg-[#f5f4f1] p-1.5 rounded-[12px] flex items-center justify-center max-w-xl mx-auto border border-[#e6e3dd]">
          <div className="flex-1 py-2.5 px-3 sm:px-4 rounded-xl bg-white text-[#b8322c] font-bold text-xs sm:text-sm shadow-xs flex items-center justify-center gap-2">
            <span>Word (.docx) → Apple Pages</span>
          </div>

          <Link
            href="/utility/pages-to-word"
            className="flex-1 py-2.5 px-3 sm:px-4 rounded-xl text-[#474542] hover:text-[#242322] font-semibold text-xs sm:text-sm transition-colors flex items-center justify-center gap-1.5"
          >
            <ArrowLeftRight className="w-3.5 h-3.5 text-[#5c5955]" />
            <span>Pages (.pages) → Word</span>
          </Link>
        </div>

        {/* Visual Flow Card */}
        <div className="rounded-[14px] bg-white border border-[#e6e3dd] p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-2xl mx-auto">
            <div className="flex items-center gap-3 w-full sm:w-auto p-3.5 rounded-[12px] bg-[#faf9f7] border border-[#e6e3dd]">
              <div className="w-10 h-10 rounded-[10px] bg-[#242322] text-white flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#b8322c] block">Input</span>
                <p className="text-sm font-semibold text-[#242322]">Word Document</p>
                <span className="text-xs text-[#5c5955]">.docx (OOXML)</span>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center shrink-0">
              <div className="p-2.5 rounded-full bg-[#f5f4f1] text-[#b8322c] border border-[#e6e3dd]">
                <ArrowLeftRight className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-mono text-[#5c5955] mt-1">Browser RAM</span>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto p-3.5 rounded-[12px] bg-[#faf9f7] border border-[#e6e3dd]">
              <div className="w-10 h-10 rounded-[10px] bg-[#242322] text-white flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#242322] block">Output</span>
                <p className="text-sm font-semibold text-[#242322]">Apple Pages Ready</p>
                <span className="text-xs text-[#5c5955]">.rtf (Editable) or clean .docx</span>
              </div>
            </div>
          </div>
        </div>

        {/* Output Format Selection */}
        <div className="bg-white rounded-[14px] border border-[#e6e3dd] p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-[#474542]">Select Pages Import Format</span>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                setOutputMode('rtf');
                setDownloadBlob(null);
              }}
              className={`p-3.5 rounded-[12px] border text-left transition-all cursor-pointer ${
                outputMode === 'rtf'
                  ? 'border-[#b8322c] bg-[#faf9f7] ring-1 ring-[#b8322c]'
                  : 'border-[#e6e3dd] bg-white hover:bg-[#faf9f7]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#242322]">Rich Text (.rtf)</span>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#f5f4f1] text-[#b8322c] border border-[#e6e3dd]">Recommended</span>
              </div>
              <p className="text-xs text-[#474542] mt-1">
                Opens cleanly in Apple Pages on macOS, iPad, and iPhone with headings, lists, and bold/italic text intact.
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                setOutputMode('docx');
                setDownloadBlob(null);
              }}
              className={`p-3.5 rounded-[12px] border text-left transition-all cursor-pointer ${
                outputMode === 'docx'
                  ? 'border-[#b8322c] bg-[#faf9f7] ring-1 ring-[#b8322c]'
                  : 'border-[#e6e3dd] bg-white hover:bg-[#faf9f7]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#242322]">Normalized Clean DOCX (.docx)</span>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#f5f4f1] text-[#474542] border border-[#e6e3dd]">Alternate</span>
              </div>
              <p className="text-xs text-[#474542] mt-1">
                Strips Word macros and XML bloat into plain paragraphs so Apple Pages / iCloud opens without warnings.
              </p>
            </button>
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
            title="Upload Word (.docx) file to prepare for Apple Pages"
            subtitle="Files stay inside your browser memory without uploading to external servers."
          />

          {files.length > 0 && !downloadBlob && (
            <div className="space-y-3">
              <button
                type="button"
                onClick={handleConvert}
                disabled={isProcessing}
                className="w-full py-3.5 fz-btn-primary text-sm sm:text-base cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>
                  {isProcessing
                    ? progressMessage || 'Converting Word document...'
                    : `Convert DOCX to Apple Pages (.${outputMode})`}
                </span>
              </button>

              {isProcessing && (
                <div className="p-4 rounded-[12px] bg-[#1e1d1c] text-white space-y-2 border border-[#353431]">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#d6d3ce]">{progressMessage}</span>
                    <span className="font-mono text-[#d6d3ce]">{progressPercent}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#292826] overflow-hidden">
                    <div
                      className="h-full bg-[#c93b35] transition-all duration-300 rounded-full"
                      style={{ width: `${Math.max(progressPercent, 8)}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {downloadBlob && (
            <div className="p-5 sm:p-6 rounded-[14px] bg-[#f0fdf4] border border-[#bbf7d0] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-left w-full sm:w-auto">
                <div className="w-10 h-10 rounded-[10px] bg-[#242322] text-white flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm sm:text-base text-[#242322]">
                    {downloadName} Ready ({stats?.fileSizeKB ?? 1} KB)
                  </h3>
                  <p className="text-xs text-[#474542]">
                    {stats ? `~${stats.wordCount} words · ~${stats.pageCount} page(s)` : 'Converted locally in browser'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => triggerBrowserDownload(downloadBlob, downloadName)}
                  className="flex-1 sm:flex-none fz-btn-primary px-5 py-2.5 text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download .{outputMode.toUpperCase()}</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-3.5 py-2.5 rounded-[10px] bg-white border border-[#e6e3dd] text-[#242322] text-xs font-medium hover:bg-[#f5f4f1] cursor-pointer flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Honest Format Transparency Note */}
        <div className="p-4 sm:p-5 rounded-[14px] bg-[#f5f4f1] border border-[#e6e3dd] flex items-start gap-3">
          <Info className="w-5 h-5 text-[#242322] shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs sm:text-sm text-[#474542] leading-relaxed">
            <p className="font-semibold text-[#242322]">How to open and save as native .pages on Mac, iPad, or iCloud</p>
            <p>
              Apple uses a proprietary binary `.iwa` format inside `.pages` bundles that browsers cannot reliably compile offline. Exporting cleanly as <strong>Rich Text (.rtf)</strong> preserves headings, lists, bold/italic formatting, and Unicode characters so double-clicking or choosing <strong>File → Open</strong> in Apple Pages opens the document for native editing immediately. Once open on Mac or iPad, choose <strong>File → Save</strong> if you need a native `.pages` file.
            </p>
          </div>
        </div>

        {/* Compact Capability Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-[12px] bg-white border border-[#e6e3dd] flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#15803d] shrink-0" />
            <span className="text-xs text-[#474542]">Processed locally in browser RAM</span>
          </div>
          <div className="p-3.5 rounded-[12px] bg-white border border-[#e6e3dd] flex items-center gap-2.5">
            <Zap className="w-4 h-4 text-[#b8322c] shrink-0" />
            <span className="text-xs text-[#474542]">No Apple ID or iCloud required</span>
          </div>
          <div className="p-3.5 rounded-[12px] bg-white border border-[#e6e3dd] flex items-center gap-2.5">
            <Lock className="w-4 h-4 text-[#242322] shrink-0" />
            <span className="text-xs text-[#474542]">No watermarks or file caps</span>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
