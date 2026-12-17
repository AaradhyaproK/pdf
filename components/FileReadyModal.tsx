'use client';

import { useEffect, useId, useRef } from 'react';
import { CheckCircle2, RotateCcw, Share2, X } from 'lucide-react';
import { DownloadActions } from './DownloadActions';
import { formatBytes } from '@/lib/file-selection';

interface FileReadyModalProps {
  isOpen: boolean;
  onClose: () => void;
  downloadUrl: string | null;
  fileName: string;
  fileSizeKb?: number | null;
  previewUrl?: string | null;
  fileType?: 'pdf' | 'image' | 'file';
  title?: string;
  subtitle?: string;
  onReset?: () => void;
}

export function FileReadyModal({
  isOpen, onClose, downloadUrl, fileName, fileSizeKb, previewUrl,
  title = 'Your file is ready', subtitle, onReset,
}: FileReadyModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const heading = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !isOpen || !downloadUrl) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
    };
  }, [isOpen, downloadUrl]);

  if (!isOpen || !downloadUrl) return null;
  return (
    <dialog className="fz-ready" ref={ref} aria-labelledby={heading} onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div>
        <div className="flex items-center justify-between">
          <CheckCircle2 size={30} className="text-emerald-600" />
          <button type="button" className="fz-rename" onClick={onClose} aria-label="Close"><X size={20} /></button>
        </div>
        <h2 className="fz-display text-2xl" id={heading}>{title}</h2>
        {subtitle && <p className="text-sm text-slate-600">{subtitle}</p>}
        {previewUrl && <div className="fz-ready-preview">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={previewUrl} alt="Output preview" />
        </div>}
        <p className="text-sm font-medium">File name {fileSizeKb != null && fileSizeKb > 0 && ' · ' + formatBytes(fileSizeKb * 1024)}</p>
        <DownloadActions fileName={fileName} source={downloadUrl} showName />
        <div className="fz-result-actions">
          {onReset && <button type="button" onClick={() => { onClose(); onReset(); }}>
            <RotateCcw size={16} />Start over
          </button>}
          <button type="button" onClick={() => window.open('https://api.whatsapp.com/send?text=' +
            encodeURIComponent(window.location.origin + window.location.pathname), '_blank', 'noopener,noreferrer')}>
            <Share2 size={16} />Share tool on WhatsApp
          </button>
        </div>
      </div>
    </dialog>
  );
}
