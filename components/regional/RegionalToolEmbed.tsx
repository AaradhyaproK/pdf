'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Download, Minimize2, Unlock, Eye, EyeOff, CheckCircle2, ShieldCheck } from 'lucide-react';
import { FileUploader, type FileItem } from '@/components/FileUploader';
import { PanCardResizerStudio } from '@/components/tools/PanCardResizerStudio';
import { AadhaarPrintStudio } from '@/components/tools/AadhaarPrintStudio';
import { ExamResizerStudio, type ExamResizerStudioProps } from '@/components/tools/ExamResizerStudio';
import type { RegionalLocale, RegionalWidgetKind } from '@/lib/regional-pages';

function LocalPdfCompressPanel({ locale, defaultKB = 200 }: { locale: RegionalLocale; defaultKB?: number }) {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [targetKB, setTargetKB] = useState<number>(defaultKB);
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [stats, setStats] = useState<{ origKB: number; compKB: number } | null>(null);

  const labels =
    locale === 'hi'
      ? {
          heading: 'ब्राउज़र-लोकल PDF साइज कंप्रेसर',
          dropTitle: 'अपनी PDF फ़ाइल यहाँ ड्रॉप करें या चुनें',
          dropSub: 'बिना सर्वर अपलोड सीधे आपके डिवाइस में प्रोसेसिंग',
          targetLabel: 'लक्ष्य अधिकतम साइज (KB में):',
          cta: 'PDF साइज कम करें',
          working: 'ब्राउज़र में प्रोसेस हो रहा है...',
          ready: 'कम्प्रेशन पूरा हुआ!',
          dl: 'कम्प्रेस्ड PDF डाउनलोड करें',
          noFile: 'कृपया पहले एक PDF फ़ाइल चुनें।',
        }
      : {
          heading: 'ब्राउझर-लोकल PDF कॉम्प्रेसर',
          dropTitle: 'तुमची PDF फाईल येथे ड्रॉप करा किंवा निवडा',
          dropSub: 'सर्व्हर अपलोडशिवाय थेट तुमच्या ब्राउझरमध्ये प्रोसेसिंग',
          targetLabel: 'लक्ष्य कमाल साईझ (KB मध्ये):',
          cta: 'PDF साईझ कमी करा',
          working: 'ब्राउझरमध्ये प्रक्रिया सुरू आहे...',
          ready: 'PDF कॉम्प्रेशन पूर्ण झाले!',
          dl: 'लहान केलेली PDF डाउनलोड करा',
          noFile: 'कृपया प्रथम एक PDF फाईल निवडा.',
        };

  const handleCompress = async () => {
    if (files.length === 0) {
      toast.error(labels.noFile);
      return;
    }
    const kb = Math.max(25, Number(targetKB) || 200);
    setIsProcessing(true);
    setDownloadUrl(null);
    setStats(null);
    try {
      const originalFile = files[0].file;
      const { compressPDF } = await import('@/lib/pdf-engine');
      const bytes = await compressPDF(originalFile, 'target', kb);
      const blob = new Blob([new Uint8Array(bytes)], { type: 'application/pdf' });
      setDownloadUrl(URL.createObjectURL(blob));
      setStats({
        origKB: Math.round(originalFile.size / 1024),
        compKB: Math.max(1, Math.round(blob.size / 1024)),
      });
      toast.success(labels.ready);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'PDF processing failed');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-8 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2 font-black text-sm sm:text-base text-slate-900">
          <Minimize2 className="w-5 h-5 text-indigo-600" aria-hidden="true" />
          <span>{labels.heading}</span>
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
          100% Client-Side
        </span>
      </div>

      <FileUploader
        accept=".pdf,application/pdf"
        multiple={false}
        files={files}
        onFilesSelected={(sel) => {
          setFiles(sel);
          setDownloadUrl(null);
          setStats(null);
        }}
        onRemoveFile={() => {
          setFiles([]);
          setDownloadUrl(null);
          setStats(null);
        }}
        title={labels.dropTitle}
        subtitle={labels.dropSub}
      />

      <div className="space-y-3 bg-slate-50 rounded-2xl p-4 border border-slate-200/80">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="regional-kb-input" className="text-xs sm:text-sm font-extrabold text-slate-800">
            {labels.targetLabel}
          </label>
          <div className="flex items-center gap-1.5">
            {[100, 200, 300, 500].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setTargetKB(preset)}
                className={`px-3 py-1 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer ${
                  targetKB === preset
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {preset} KB
              </button>
            ))}
            <input
              id="regional-kb-input"
              type="number"
              min={25}
              max={5000}
              value={targetKB}
              onChange={(e) => setTargetKB(Number(e.target.value))}
              className="w-20 px-2.5 py-1 rounded-xl border border-slate-300 text-xs font-black text-slate-900 bg-white"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={handleCompress}
          disabled={isProcessing || files.length === 0}
          className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-black text-sm shadow-sm transition-all cursor-pointer"
        >
          {isProcessing ? labels.working : `${labels.cta} (${targetKB} KB)`}
        </button>
      </div>

      {downloadUrl && stats && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-emerald-900 text-xs sm:text-sm font-bold">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
            <span>
              {labels.ready} ({stats.origKB} KB → {stats.compKB} KB)
            </span>
          </div>
          <a
            href={downloadUrl}
            download={`filezenith-compressed-${stats.compKB}kb.pdf`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm transition-colors"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{labels.dl}</span>
          </a>
        </div>
      )}
    </div>
  );
}

function LocalPdfUnlockPanel({ locale }: { locale: RegionalLocale }) {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const labels =
    locale === 'hi'
      ? {
          heading: 'PDF पासवर्ड हटाएँ (ब्राउज़र में अनलॉक)',
          dropTitle: 'पासवर्ड वाली PDF फ़ाइल यहाँ चुनें',
          dropSub: 'e-Aadhaar, बैंक स्टेटमेंट या सैलरी स्लिप (पासवर्ड सर्वर पर नहीं जाता)',
          pwLabel: 'PDF खोलने का पासवर्ड दर्ज करें:',
          pwPh: 'जैसे: RAHU1996 या बैंक पासवर्ड',
          cta: 'पासवर्ड हटाएँ और अनलॉक करें',
          working: 'डिक्रिप्ट हो रहा है...',
          ready: 'PDF सफलतापूर्वक अनलॉक हो गई!',
          dl: 'अनलॉक की गई PDF डाउनलोड करें',
        }
      : {
          heading: 'PDF पासवर्ड काढा (ब्राउझर अनलॉक)',
          dropTitle: 'पासवर्ड असलेली PDF फाईल निवडा',
          dropSub: 'e-Aadhaar किंवा बँक स्टेटमेंट (तुमचा पासवर्ड सर्व्हरवर जात नाही)',
          pwLabel: 'PDF उघडण्याचा पासवर्ड टाका:',
          pwPh: 'उदा. AMIT1995 किंवा बँक पासवर्ड',
          cta: 'पासवर्ड काढा व अनलॉक करा',
          working: 'प्रक्रिया सुरू आहे...',
          ready: 'PDF पासवर्ड काढला गेला!',
          dl: 'अनलॉक PDF डाउनलोड करा',
        };

  const handleUnlock = async () => {
    if (files.length === 0) {
      toast.error('PDF file required');
      return;
    }
    setIsProcessing(true);
    setDownloadUrl(null);
    try {
      const { unprotectPDF } = await import('@/lib/unprotect');
      const bytes = await unprotectPDF(files[0].file, password);
      const blob = new Blob([new Uint8Array(bytes)], { type: 'application/pdf' });
      setDownloadUrl(URL.createObjectURL(blob));
      toast.success(labels.ready);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Incorrect PDF password');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-8 space-y-5">
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2 font-black text-sm sm:text-base text-slate-900">
          <Unlock className="w-5 h-5 text-indigo-600" aria-hidden="true" />
          <span>{labels.heading}</span>
        </div>
        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
          Local Decryption
        </span>
      </div>

      <FileUploader
        accept=".pdf,application/pdf"
        multiple={false}
        files={files}
        onFilesSelected={(sel) => {
          setFiles(sel);
          setDownloadUrl(null);
        }}
        onRemoveFile={() => {
          setFiles([]);
          setDownloadUrl(null);
        }}
        title={labels.dropTitle}
        subtitle={labels.dropSub}
      />

      <div className="space-y-3 bg-slate-50 rounded-2xl p-4 border border-slate-200/80">
        <label htmlFor="regional-pw-input" className="block text-xs sm:text-sm font-extrabold text-slate-800">
          {labels.pwLabel}
        </label>
        <div className="relative">
          <input
            id="regional-pw-input"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={labels.pwPh}
            className="w-full px-3.5 py-2.5 pr-10 rounded-xl border border-slate-300 text-sm font-bold text-slate-900 bg-white"
          />
          <button
            type="button"
            onClick={() => setShowPassword((p) => !p)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        <button
          type="button"
          onClick={handleUnlock}
          disabled={isProcessing || files.length === 0}
          className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-black text-sm shadow-sm transition-all cursor-pointer"
        >
          {isProcessing ? labels.working : labels.cta}
        </button>
      </div>

      {downloadUrl && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-emerald-900 text-xs sm:text-sm font-bold">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
            <span>{labels.ready}</span>
          </div>
          <a
            href={downloadUrl}
            download="filezenith-unlocked.pdf"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm transition-colors"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{labels.dl}</span>
          </a>
        </div>
      )}
    </div>
  );
}

export function RegionalToolEmbed({
  widget,
  locale,
  examPreset,
}: {
  widget: RegionalWidgetKind;
  locale: RegionalLocale;
  examPreset?: ExamResizerStudioProps;
}) {
  if (widget === 'pan-photo') {
    return <PanCardResizerStudio />;
  }
  if (widget === 'aadhaar-print') {
    return <AadhaarPrintStudio />;
  }
  if (widget === 'pdf-compress-200kb' || widget === 'satbara-pdf') {
    return <LocalPdfCompressPanel locale={locale} defaultKB={200} />;
  }
  if (widget === 'pdf-unlock') {
    return <LocalPdfUnlockPanel locale={locale} />;
  }
  if (examPreset) {
    return <ExamResizerStudio {...examPreset} />;
  }
  return null;
}
