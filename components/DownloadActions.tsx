'use client';

import { useState } from 'react';
import { Download, Pencil, Check } from 'lucide-react';
import { outputName } from '@/lib/file-selection';
import { triggerBrowserDownload } from '@/lib/download-helper';

interface Props {
  fileName: string;
  source: string | Blob;
  label?: string;
  showName?: boolean;
}

export function DownloadActions(props: Props) {
  return <DownloadControls key={props.fileName} {...props} />;
}

function DownloadControls({ source, fileName, label, showName = false }: Props) {
  const dot = fileName.lastIndexOf('.');
  const extension = dot > 0 ? fileName.slice(dot) : '';
  const [stem, setStem] = useState(dot > 0 ? fileName.slice(0, dot) : fileName);
  const [editing, setEditing] = useState(showName);
  const name = outputName(stem, extension);
  return (
    <div className="fz-download">
      {editing && <label className="fz-input-name">
        <input aria-label="Output file name" value={stem} maxLength={180} placeholder="download"
          onChange={event => setStem(event.target.value)} />
        <span>{extension}</span>
      </label>}
      <div className="fz-save-row">
        <button type="button" className="fz-btn-primary" title={name} onClick={() => triggerBrowserDownload(source, name)}>
          <Download size={18} aria-hidden="true" /> {label || ('Download ' + extension.slice(1).toUpperCase()).trim()}
        </button>
        {!showName && <button type="button" className="fz-rename" aria-expanded={editing}
          title={editing ? 'Finish renaming' : 'Rename download'} aria-label={editing ? 'Finish renaming' : 'Rename download'}
          onClick={() => setEditing(!editing)}>
          {editing ? <Check size={17} /> : <Pencil size={16} />}
        </button>}
      </div>
    </div>
  );
}
