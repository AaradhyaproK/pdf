'use client';

import { useReleaseUrl } from '@/lib/use-release-url';
import { DownloadActions } from '@/components/DownloadActions';
import { useState } from 'react';
import Link from 'next/link';
import { ToolLayout } from '@/components/ToolLayout';
import { FileUploader, FileItem } from '@/components/FileUploader';
import { CheckCircle2, Sparkles, RefreshCw, Layers, FileSpreadsheet } from 'lucide-react';
import { toast } from 'sonner';

export default function NumbersToExcelPage() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progressPercent, setProgressPercent] = useState(0);
  const [progressMessage, setProgressMessage] = useState('');
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  useReleaseUrl(downloadUrl);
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
      const { convertNumbersToExcel } = await import('@/lib/apple-engine');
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
      title="Numbers to Excel converter"
      subtitle="Convert an Apple Numbers spreadsheet into an Excel workbook."
    >
      <div className="space-y-8">
        {/* Uploader Section */}
        <div className="space-y-4">
          <FileUploader
            kind="numbers"
            multiple={false}
            files={files}
            isProcessing={isProcessing}
            onFilesSelected={handleFilesChange}
            onRemoveFile={handleReset}
          />

          {files.length > 0 && !downloadUrl && (
            <div className="space-y-3">
              <button
                onClick={handleConvert}
                disabled={isProcessing}
                className="fz-action w-full py-4 rounded-[12px] bg-[#242322] hover:bg-[#141413] text-white font-black text-sm sm:text-base shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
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

                <DownloadActions source={downloadUrl} fileName={downloadName} />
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
      <Link prefetch={false} className="fz-more mt-4" href="/utility/pages-to-word">Also try Pages to Word</Link>
    </ToolLayout>
  );
}
