'use client';

import { useEffect, useState } from 'react';
import { Download, Pencil, Check } from 'lucide-react';
import { outputName } from '@/lib/file-selection';
import { triggerBrowserDownload } from '@/lib/download-helper';
import { isAppleMobile, loadLocalDownload, saveLocalFile } from '@/lib/save-local-file';

interface Props {
  fileName: string;
  source: string | Blob;
  label?: string;
  showName?: boolean;
  allowRename?: boolean;
  compact?: boolean;
}

export function DownloadActions(props: Props) {
  return <DownloadControls key={props.fileName} {...props} />;
}

function DownloadControls({ source, fileName, label, showName = false, allowRename = true, compact = false }: Props) {
  const dot = fileName.lastIndexOf('.');
  const extension = dot > 0 ? fileName.slice(dot) : '';
  const [stem, setStem] = useState(dot > 0 ? fileName.slice(0, dot) : fileName);
  const [editing, setEditing] = useState(showName);
  const [prepared, setPrepared] = useState<{ source: string; blob?: Blob }>();
  const [errorSource, setErrorSource] = useState<string | Blob>();
  const [appleMobile, setAppleMobile] = useState(false);

  useEffect(() => {
    const apple = isAppleMobile(navigator);
    setAppleMobile(apple);
    if (!apple || typeof source !== 'string' || !/^(blob|data):/.test(source) ||
        typeof navigator.share !== 'function' || typeof navigator.canShare !== 'function') return;

    const controller = new AbortController();
    loadLocalDownload(source, controller.signal).then(
      blob => { if (!controller.signal.aborted) setPrepared({ source, blob }); },
      () => { if (!controller.signal.aborted) setPrepared({ source }); },
    );
    return () => controller.abort();
  }, [source]);

  const pendingLocalFile = appleMobile && typeof source === 'string' && /^(blob|data):/.test(source) &&
    typeof navigator.share === 'function' && typeof navigator.canShare === 'function' && prepared?.source !== source;
  const name = outputName(stem, extension);
  const save = () => {
    setErrorSource(undefined);
    try {
      void saveLocalFile(source, name, prepared?.source === source ? prepared?.blob : undefined)?.catch(error => {
        if (error?.name !== 'AbortError') setErrorSource(source);
      });
    } catch {
      setErrorSource(source);
    }
  };

  return (
    <div className={compact ? 'min-w-0' : 'fz-download'}>
      {editing && <label className="fz-input-name">
        <input aria-label="Output file name" value={stem} maxLength={180} placeholder="download"
          onChange={event => setStem(event.target.value)} />
        <span>{extension}</span>
      </label>}
      <div className={compact ? 'flex items-center gap-2' : 'fz-save-row'}>
        <button type="button" className={compact ? 'fz-btn-secondary' : 'fz-btn-primary'} title={name} disabled={pendingLocalFile} onClick={save}>
          <Download size={18} aria-hidden="true" /> {label || ('Download ' + extension.slice(1).toUpperCase()).trim()}
        </button>
        {allowRename && !showName && <button type="button" className="fz-rename" aria-expanded={editing}
          title={editing ? 'Finish renaming' : 'Rename download'} aria-label={editing ? 'Finish renaming' : 'Rename download'}
          onClick={() => setEditing(!editing)}>
          {editing ? <Check size={17} /> : <Pencil size={16} />}
        </button>}
      </div>
      {appleMobile && !compact && <p className="mt-1 text-xs text-slate-600">
        If the Share menu opens, choose <strong>Save to Files</strong>. If an in-app browser won’t save it, open this page in Safari and try again.
      </p>}
      {errorSource === source && <p className="mt-1 text-sm" role="status">
        Couldn’t open the Share menu.{' '}
        <button type="button" className="underline" onClick={() => triggerBrowserDownload(source, name)}>
          Try browser download
        </button>
      </p>}
    </div>
  );
}
