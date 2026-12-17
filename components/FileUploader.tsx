'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowUp, ArrowDownAZ, ArrowUpDown, FileText, Trash2, X } from 'lucide-react';
import { FilePicker } from './FilePicker';
import { formatBytes, type FileKind } from '@/lib/file-selection';

export interface FileItem {
  id: string;
  file: File;
  previewUrl?: string;
}

export interface FileUploaderProps {
  kind: FileKind;
  multiple?: boolean;
  onFilesSelected: (files: FileItem[]) => void | Promise<void>;
  files: FileItem[];
  onRemoveFile: (id: string) => void;
  onReorderFiles?: (reordered: FileItem[]) => void;
  isProcessing?: boolean;
  progressPercent?: number;
  progressStatus?: string;
}

export function FileUploader({
  kind, multiple = false, onFilesSelected, files, onRemoveFile, onReorderFiles,
  isProcessing = false, progressPercent, progressStatus,
}: FileUploaderProps) {
  const previews = useRef(new Set<string>());
  useEffect(() => {
    const owned = previews.current;
    return () => {
      for (const url of owned) URL.revokeObjectURL(url);
      owned.clear();
    };
  }, []);
  useEffect(() => {
    const active = new Set(files.map(item => item.previewUrl));
    for (const url of previews.current) {
      if (!active.has(url)) {
        URL.revokeObjectURL(url);
        previews.current.delete(url);
      }
    }
  }, [files]);

  function add(selected: File[]) {
    const items = selected.map(file => {
      const id = crypto.randomUUID?.() ?? Date.now() + '-' + Math.random();
      if (!file.type.startsWith('image/') || /\.hei[cf]$/i.test(file.name)) return { id, file };
      const previewUrl = URL.createObjectURL(file);
      previews.current.add(previewUrl);
      return { id, file, previewUrl };
    });
    return onFilesSelected(multiple ? [...files, ...items] : items);
  }

  function move(index: number, offset: number) {
    const copy = [...files];
    const [item] = copy.splice(index, 1);
    copy.splice(index + offset, 0, item);
    onReorderFiles?.(copy);
  }

  const count = files.length;
  const ordered = count > 1 && onReorderFiles;
  const percent = progressPercent == null ? undefined : Math.max(0, Math.min(100, Math.round(progressPercent)));

  return (
    <div className="fz-files">
      <div className={count ? 'fz-filebar' : undefined}>
        {count > 0 && <p role="status">
          <strong>{count} {count === 1 ? 'file' : 'files'}</strong>
          <span>{formatBytes(files.reduce((sum, item) => sum + item.file.size, 0))}</span>
        </p>}
        <FilePicker kind={kind} onFiles={add} multiple={multiple} compact={count > 0} disabled={isProcessing} />
      </div>
      {count > 0 && <>
        {count > 1 && <div className="fz-file-tools">
          {ordered && <>
            <button type="button" disabled={isProcessing} onClick={() => onReorderFiles([...files].sort((a,b) =>
              a.file.name.localeCompare(b.file.name, undefined, { numeric: true, sensitivity: 'base' })))}>
              <ArrowDownAZ size={16} />Sort by name
            </button>
            <button type="button" disabled={isProcessing} onClick={() => onReorderFiles([...files].reverse())}>
              <ArrowUpDown size={16} />Reverse
            </button>
          </>}
          <button type="button" disabled={isProcessing} onClick={() => onFilesSelected([])}><X size={16} />Clear all</button>
        </div>}
        <ol className="fz-queue">
          {files.map(({ id, file, previewUrl }, index) => (
            <li key={id}>
              {count > 1 && <span className="fz-index">{index + 1}</span>}
              {previewUrl ? <Image unoptimized src={previewUrl} alt="" width={40} height={40} />
                : <FileText size={28} aria-hidden="true" />}
              <div className="fz-file-label">
                <strong title={file.name}>{file.name}</strong>
                <span>{formatBytes(file.size)}</span>
              </div>
              {ordered && <>
                <button type="button" title="Move up" aria-label={'Move ' + file.name + ' up'}
                  disabled={isProcessing || !index} onClick={() => move(index, -1)}><ArrowUp size={17} /></button>
                <button type="button" title="Move down" aria-label={'Move ' + file.name + ' down'}
                  disabled={isProcessing || index === count - 1} onClick={() => move(index, 1)}><ArrowDown size={17} /></button>
              </>}
              <button type="button" className="fz-remove" title="Remove" aria-label={'Remove ' + file.name}
                disabled={isProcessing} onClick={() => onRemoveFile(id)}><Trash2 size={17} /></button>
            </li>
          ))}
        </ol>
      </>}
      {isProcessing && <div role="status" className="fz-progress">
        <span>{progressStatus || 'Processing on your device…'}</span>
        {percent !== undefined && <strong>{percent}%</strong>}
        <progress aria-label="File processing" max={100} value={percent} />
      </div>}
    </div>
  );
}
