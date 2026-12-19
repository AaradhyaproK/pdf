'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { FilePlus2, ImagePlus, LoaderCircle, Plus, RefreshCw, Upload } from 'lucide-react';
import { fileTypes, formatsFor, validateSelection, type FileKind } from '@/lib/file-selection';

type Props = {
  kind: FileKind;
  onFiles: (files: File[]) => void | Promise<void>;
  multiple?: boolean;
  disabled?: boolean;
  compact?: boolean;
  buttonLabel?: string;
  children?: ReactNode;
};

export function FilePicker({ kind, onFiles, multiple = false, disabled, compact, buttonLabel, children }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [error, setError] = useState('');
  const [reading, setReading] = useState(false);
  const busy = reading || !!disabled;
  const { accept, label } = fileTypes[kind];
  const image = ['image', 'heic', 'pictures'].includes(kind);
  const Icon = image ? ImagePlus : FilePlus2;
  const select = async (files: File[]) => {
    if (busy || !files.length) return;
    const problem = validateSelection(kind, files, multiple);
    setError(problem);
    if (problem) return;
    try {
      setReading(true);
      await onFiles(files);
    } catch {
      setError('Unable to read this file. Check its contents and try again.');
    } finally {
      setReading(false);
    }
  };

  useEffect(() => {
    if (busy) return;
    function paste(event: ClipboardEvent) {
      if (event.defaultPrevented || !event.clipboardData?.files.length ||
        (event.target instanceof Element && event.target.closest('input, textarea, [contenteditable], [role="textbox"], dialog'))) return;
      event.preventDefault();
      void select(Array.from(event.clipboardData.files));
    }
    document.addEventListener('paste', paste);
    return () => document.removeEventListener('paste', paste);
  });

  const ActionIcon = busy ? LoaderCircle : compact && !multiple ? RefreshCw : Plus;
  return (
    <div className={'fz-picker' + (compact ? ' is-compact' : '') + (over ? ' is-over' : '')}
      onDragOver={event => {
        if (!event.dataTransfer.types.includes('Files')) return;
        event.preventDefault();
        if (!busy) setOver(true);
      }}
      onDragLeave={event => {
        if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setOver(false);
      }}
      onDrop={event => {
        event.preventDefault();
        setOver(false);
        void select(Array.from(event.dataTransfer.files));
      }}>
      <input type="file" hidden ref={input} disabled={busy} accept={accept} multiple={multiple}
        onChange={event => {
          const chosen = Array.from(event.target.files || []);
          event.target.value = '';
          void select(chosen);
        }} />
      <button type="button" className="fz-pick-target" disabled={busy} onClick={() => input.current?.click()}>
        {!compact && <span className="fz-paper-art" aria-hidden="true">
          <span><Icon size={34} strokeWidth={1.7} /></span>
        </span>}
        <span className={compact ? 'fz-btn-secondary' : 'fz-btn-primary'}>
          <ActionIcon size={compact ? 17 : 21} className={busy ? 'animate-spin' : ''} aria-hidden="true" />
          {busy ? 'Working…' : compact ? multiple ? 'Add more' : 'Replace file' :
            (buttonLabel || 'Add ' + label + (multiple ? 's' : ''))}
        </span>
        {!compact && <>
          <span className="fz-drophint">{over ? 'Drop to add' : 'or drag and drop ' + (multiple ? 'files' : 'a file') + ' here'}</span>
          <span className="fz-formats">{formatsFor(kind)}</span>
        </>}
      </button>
      {children}
      {!compact && <span className="fz-paste-tip"><Upload size={14} /> Paste with <kbd>Ctrl</kbd> / <kbd>⌘</kbd> + <kbd>V</kbd></span>}
      {error && <p role="alert" className="fz-pick-error">{error}</p>}
    </div>
  );
}
