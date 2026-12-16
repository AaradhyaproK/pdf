'use client';

import { useState } from 'react';
import { ToolLayout } from '@/components/ToolLayout';
import { FileUploader, FileItem } from '@/components/FileUploader';
import { unprotectPDF } from '@/lib/unprotect';
import { toast } from 'sonner';
import { triggerBrowserDownload } from '@/lib/download-helper';
import { Download, Unlock, Eye, EyeOff, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function RemovePasswordPDFPage() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const handleFileSelect = (selected: FileItem[]) => {
    setFiles(selected);
    setDownloadUrl(null);
  };

  const handleRemovePassword = async () => {
    if (files.length === 0) {
      toast.error('Please upload a PDF file first.');
      return;
    }

    setIsProcessing(true);
    try {
      const decryptedBytes = await unprotectPDF(files[0].file, password);
      const blob = new Blob([new Uint8Array(decryptedBytes)], { type: 'application/pdf' });
      setDownloadUrl(URL.createObjectURL(blob));
      toast.success('PDF document unlocked and password removed successfully!');
    } catch (err: any) {
      toast.error(err?.message || 'Failed to unlock PDF. Is the password correct?');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <ToolLayout
      slug="/pdf/remove-password"
      title="Remove PDF Password Online"
      subtitle="Unlock your protected PDF documents and remove passwords locally in your browser."
      badgeText="Secure & Private"
    >
      <div className="space-y-6">
        <FileUploader
          accept="application/pdf"
          multiple={false}
          files={files}
          onFilesSelected={handleFileSelect}
          onRemoveFile={() => {
            setFiles([]);
            setDownloadUrl(null);
          }}
          title="Upload protected PDF document to unlock"
        />

        {files.length > 0 && (
          <div className="space-y-6 pt-2">
            <div className="p-5 sm:p-6 rounded-[14px] bg-white border border-[#e6e3dd] shadow-md space-y-5 text-[#242322]">
              <div className="flex items-center justify-between pb-3 border-b border-[#e6e3dd]">
                <div className="flex items-center gap-2">
                  <span className="p-2 rounded-[10px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#b8322c]">
                    <Unlock className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-wider text-[#242322]">
                      Remove PDF Password
                    </h3>
                    <p className="text-xs text-[#5c5955] font-medium truncate max-w-[280px] sm:max-w-[400px]">
                      {files[0].file.name}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-black border border-amber-200 shadow-2xs">
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
                  Password Optional
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 max-w-md">
                <div className="space-y-1.5">
                  <label className="text-xs font-black uppercase tracking-wider text-[#242322] flex items-center justify-between">
                    <span>Current PDF Password (Leave blank if unknown)</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter the password (if required to open)"
                      className="w-full px-4 py-3 pr-10 rounded-xl border border-[#d6d2ca] bg-white text-[#242322] font-bold text-sm focus:outline-none focus:ring-2 focus:ring-[#242322]/15 shadow-2xs"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5c5955] hover:text-[#474542] transition-colors cursor-pointer"
                      title={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <button
                onClick={handleRemovePassword}
                disabled={isProcessing}
                className="w-full py-4 fz-btn-primary text-base disabled:opacity-40"
              >
                <Unlock className="w-5 h-5" />
                <span>{isProcessing ? 'Unlocking PDF Document...' : 'Unlock & Remove Password Now'}</span>
              </button>
            </div>
          </div>
        )}

        {downloadUrl && (
          <div className="p-6 rounded-[14px] bg-[#f0fdf4] border border-[#bbf7d0] text-[#15803d] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-in fade-in duration-200 shadow-md">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-[12px] bg-[#242322] text-white shadow-xs shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-black text-[#15803d]">Unlocked PDF Ready!</h4>
                <p className="text-xs text-[#15803d] font-medium">
                  Document has been unlocked and the password has been removed.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                if (downloadUrl) {
                  triggerBrowserDownload(downloadUrl, `unlocked-${files[0]?.file.name || 'document.pdf'}`);
                }
              }}
              className="w-full sm:w-auto px-6 py-3 rounded-[12px] bg-[#242322] hover:bg-[#141413] text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Unlocked PDF</span>
            </button>
          </div>
        )}
      </div>
    </ToolLayout>
  );
}
