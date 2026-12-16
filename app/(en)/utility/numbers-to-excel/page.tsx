'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ToolLayout } from '@/components/ToolLayout';
import { FileUploader, FileItem } from '@/components/FileUploader';
import { convertNumbersToExcel } from '@/lib/apple-engine';
import {
  Download,
  Table,
  CheckCircle2,
  Sparkles,
  RefreshCw,
  ArrowLeftRight,
  ShieldCheck,
  Zap,
  Lock,
  Layers,
  FileSpreadsheet,
  Laptop,
  HelpCircle,
} from 'lucide-react';
import { toast } from 'sonner';

export default function NumbersToExcelPage() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progressPercent, setProgressPercent] = useState(0);
  const [progressMessage, setProgressMessage] = useState('');
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [downloadName, setDownloadName] = useState('converted-spreadsheet.xlsx');
  const [stats, setStats] = useState<{ rowCount: number; sheetCount: number; fileSizeKB?: number } | null>(null);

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
      toast.error('Please upload an Apple Numbers file first.');
      return;
    }

    const file = files[0].file;
    if (!file.name.toLowerCase().endsWith('.numbers')) {
      toast.error('Please upload an Apple Numbers spreadsheet (.numbers).');
      return;
    }

    setIsProcessing(true);
    setProgressPercent(10);
    setProgressMessage('Inspecting Apple Numbers container package...');

    try {
      const result = await convertNumbersToExcel(file, (percent, message) => {
        setProgressPercent(percent);
        setProgressMessage(message);
      });

      const url = URL.createObjectURL(result.blob);
      const baseName = file.name.replace(/\.[^/.]+$/, '');
      const outName = `${baseName}.xlsx`;

      setDownloadUrl(url);
      setDownloadName(outName);
      setStats({
        rowCount: result.rowCount,
        sheetCount: result.sheetCount,
        fileSizeKB: Math.round(result.blob.size / 1024),
      });

      toast.success('Apple Numbers spreadsheet successfully converted to Excel (.xlsx)!');
    } catch (err: any) {
      console.error('Numbers to Excel conversion error:', err);
      toast.error(err?.message || 'Failed to convert Numbers spreadsheet. Ensure the file is not encrypted.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <ToolLayout
      slug="/utility/numbers-to-excel"
      title="Numbers to Excel Converter Online"
      subtitle="Convert Apple Numbers (.numbers) spreadsheets to Microsoft Excel (.xlsx) format directly in your browser. 100% free with zero server uploads."
    >
      <div className="space-y-8">
        {/* 1-Click Interactive Direction Switcher */}
        <div className="bg-[#f5f4f1] p-1.5 rounded-[12px] flex items-center justify-center max-w-xl mx-auto border border-[#e6e3dd] shadow-2xs">
          <Link
            href="/utility/excel-to-numbers"
            className="flex-1 py-2.5 px-3 sm:px-4 rounded-xl text-[#474542] hover:text-[#242322] font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 sm:gap-2 group"
          >
            <ArrowLeftRight className="w-3.5 h-3.5 text-[#5c5955] group-hover:text-emerald-600 transition-transform group-hover:rotate-180" />
            <span className="hidden xs:inline">Excel → Numbers</span>
            <span className="xs:hidden">Reverse</span>
          </Link>

          <div className="flex-1 py-2.5 px-3 sm:px-4 rounded-xl bg-white text-[#b8322c] font-extrabold text-xs sm:text-sm shadow-xs flex items-center justify-center gap-1.5 sm:gap-2">
            <span className="w-2 h-2 rounded-full bg-[#242322] animate-pulse"></span>
            <span>Numbers (.numbers) → Excel (.xlsx)</span>
          </div>
        </div>

        {/* Visual Format Flow Hero */}
        <div className="relative overflow-hidden rounded-[14px] bg-white border border-[#e6e3dd] p-6 sm:p-8 shadow-sm">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-56 h-56 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-56 h-56 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 max-w-2xl mx-auto">
            {/* Source: Apple Numbers */}
            <div className="flex items-center gap-3 w-full sm:w-auto p-4 rounded-[12px] bg-white border border-amber-100 shadow-2xs">
              <div className="w-12 h-12 rounded-xl bg-[#242322] text-white flex items-center justify-center shrink-0 shadow-xs">
                <Table className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 block">Source Format</span>
                <h3 className="text-base font-black text-[#242322]">Apple Numbers</h3>
                <span className="text-xs text-[#5c5955] font-medium">.numbers spreadsheet</span>
              </div>
            </div>

            {/* Middle Pipeline Arrow */}
            <div className="flex flex-col items-center justify-center shrink-0">
              <div className="p-3 rounded-full bg-[#f0fdf4] text-emerald-600 border border-[#bbf7d0] shadow-2xs">
                <ArrowLeftRight className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-[#5c5955] mt-1 uppercase tracking-wider">Client Bridge</span>
            </div>

            {/* Target: Excel */}
            <div className="flex items-center gap-3 w-full sm:w-auto p-4 rounded-[12px] bg-white border border-[#bbf7d0] shadow-2xs">
              <div className="w-12 h-12 rounded-xl bg-[#242322] text-white flex items-center justify-center shrink-0 shadow-xs">
                <FileSpreadsheet className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#15803d] block">Target Format</span>
                <h3 className="text-base font-black text-[#242322]">Microsoft Excel</h3>
                <span className="text-xs text-[#5c5955] font-medium">.xlsx OpenXML Workbook</span>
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
              <p className="text-[10px] text-[#5c5955] font-medium">Zero server uploads</p>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-[12px] bg-white border border-[#e6e3dd] shadow-2xs flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#f5f4f1] text-[#b8322c] shrink-0">
              <Laptop className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-black text-[#242322]">Opens on Windows</h4>
              <p className="text-[10px] text-[#5c5955] font-medium">No iCloud needed</p>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-[12px] bg-white border border-[#e6e3dd] shadow-2xs flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600 shrink-0">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-black text-[#242322]">Instant Convert</h4>
              <p className="text-[10px] text-[#5c5955] font-medium">In-browser processing</p>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-[12px] bg-white border border-[#e6e3dd] shadow-2xs flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#f5f4f1] text-[#b8322c] shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-black text-[#242322]">Free Forever</h4>
              <p className="text-[10px] text-[#5c5955] font-medium">No registration required</p>
            </div>
          </div>
        </div>

        {/* Uploader Section */}
        <div className="space-y-4">
          <FileUploader
            accept=".numbers,application/vnd.apple.numbers,application/x-iwork-numbers-sffnumbers,application/zip"
            multiple={false}
            files={files}
            onFilesSelected={handleFilesChange}
            onRemoveFile={handleReset}
            title="Upload Apple Numbers (.numbers) spreadsheet to convert to Excel"
            subtitle="Drag & drop or tap to select .numbers file from your Mac, PC, or phone."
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
                    <span>Converting Numbers to Excel...</span>
                  </>
                ) : (
                  <>
                    <FileSpreadsheet className="w-5 h-5" />
                    <span>Convert to Microsoft Excel (.xlsx)</span>
                  </>
                )}
              </button>

              {/* Live Progress Feedback */}
              {isProcessing && (
                <div className="p-4 rounded-[12px] bg-[#1e1d1c] text-white space-y-2.5 shadow-lg border border-[#353431]">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="flex items-center gap-2 text-[#d6d3ce]">
                      <Sparkles className="w-3.5 h-3.5 animate-spin" />
                      {progressMessage || 'Compiling Microsoft Excel (.xlsx) workbook...'}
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
                    <span>Microsoft Excel Workbook (.xlsx) Ready!</span>
                  </h4>
                  <p className="text-xs text-[#474542] font-medium">
                    {stats
                      ? `${stats.sheetCount} sheet(s) • ${stats.rowCount.toLocaleString()} rows${stats.fileSizeKB ? ` • ${stats.fileSizeKB} KB` : ''}`
                      : 'Converted 100% locally with zero server file uploads.'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-3.5 rounded-[12px] border border-[#e6e3dd] hover:bg-[#f5f4f1] text-[#474542] font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5"
                  title="Convert another Numbers spreadsheet"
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
                  <span>Download Excel (.xlsx)</span>
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Technical Deep Dive: Why Can't Windows Open Apple Numbers Files? */}
        <section className="space-y-4">
          <div className="text-center max-w-2xl mx-auto space-y-1">
            <h2 className="text-lg sm:text-2xl font-black text-[#242322]">
              Why Won&apos;t Apple Numbers Files Open on Windows PC?
            </h2>
            <p className="text-xs sm:text-sm text-[#5c5955] font-medium">
              The technical explanation of why Microsoft Excel rejects .numbers files and how FileZenith solves it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-[12px] sm:rounded-[14px] bg-white border border-[#e6e3dd] shadow-2xs space-y-2">
              <div className="w-9 h-9 rounded-xl bg-red-50 text-red-700 flex items-center justify-center font-black text-xs">
                IWA
              </div>
              <h3 className="text-sm font-black text-[#242322]">Proprietary Protobuf Bundles</h3>
              <p className="text-xs text-[#474542] leading-relaxed font-medium">
                An Apple Numbers file is actually a zipped macOS bundle folder holding compressed <code>.iwa</code> (iWork Archive) files serialized via Google Protocol Buffers with Snappy compression, which Windows Excel has zero built-in ability to read.
              </p>
            </div>

            <div className="p-5 rounded-[12px] sm:rounded-[14px] bg-white border border-[#e6e3dd] shadow-2xs space-y-2">
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-black text-xs">
                ZIP
              </div>
              <h3 className="text-sm font-black text-[#242322]">The &ldquo;Rename to .ZIP&rdquo; Myth</h3>
              <p className="text-xs text-[#474542] leading-relaxed font-medium">
                Older tech blogs recommend renaming <code>.numbers</code> to <code>.zip</code>. While this occasionally reveals a preview PDF in older iWork 09 files, modern Numbers 13+ files contain raw binary tables that still won&apos;t open in Excel without real conversion.
              </p>
            </div>

            <div className="p-5 rounded-[12px] sm:rounded-[14px] bg-white border border-[#e6e3dd] shadow-2xs space-y-2">
              <div className="w-9 h-9 rounded-xl bg-[#f0fdf4] text-[#15803d] flex items-center justify-center font-black text-xs">
                XLSX
              </div>
              <h3 className="text-sm font-black text-[#242322]">True OpenXML Reconstruction</h3>
              <p className="text-xs text-[#474542] leading-relaxed font-medium">
                FileZenith safely inspects the Numbers package in local browser memory, extracts table records, sheet names, and values, and compiles them into a standard OpenXML <code>.xlsx</code> workbook that opens smoothly across Windows, Office 365, and Google Sheets.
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
                  <td className="p-3 sm:p-4 text-[#b8322c] font-bold">.numbers</td>
                  <td className="p-3 sm:p-4 text-[#474542]">Apple Numbers packages created on macOS, iOS (iPad/iPhone), or iCloud Numbers</td>
                </tr>
                <tr className="hover:bg-[#faf9f7]">
                  <td className="p-3 sm:p-4 font-bold text-[#242322]">Generated Output Format</td>
                  <td className="p-3 sm:p-4 text-[#b8322c] font-bold">.xlsx (Microsoft Excel)</td>
                  <td className="p-3 sm:p-4 text-[#474542]">Standard OpenXML format recognized by Microsoft Excel, Google Sheets, LibreOffice Calc</td>
                </tr>
                <tr className="hover:bg-[#faf9f7]">
                  <td className="p-3 sm:p-4 font-bold text-[#242322]">Target Operating Systems</td>
                  <td className="p-3 sm:p-4 text-[#b8322c] font-bold">Windows, Android, Mac, Linux</td>
                  <td className="p-3 sm:p-4 text-[#474542]">Open Numbers spreadsheets instantly on Windows 11/10 without requiring a Mac</td>
                </tr>
                <tr className="hover:bg-[#faf9f7]">
                  <td className="p-3 sm:p-4 font-bold text-[#242322]">Cloud Server Upload</td>
                  <td className="p-3 sm:p-4 text-[#b8322c] font-bold">0 KB (Zero Uploads)</td>
                  <td className="p-3 sm:p-4 text-[#474542]">Confidential payroll, taxes, and financial figures remain strictly in your browser</td>
                </tr>
                <tr className="hover:bg-[#faf9f7]">
                  <td className="p-3 sm:p-4 font-bold text-[#242322]">Apple ID / Account Needed</td>
                  <td className="p-3 sm:p-4 text-[#b8322c] font-bold">No Account Required</td>
                  <td className="p-3 sm:p-4 text-[#474542]">Instant direct download with zero sign-up forms, email gates, or captchas</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </ToolLayout>
  );
}
