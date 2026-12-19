'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeftRight, Download, Images } from 'lucide-react';
import { toast } from 'sonner';
import { type FileItem, FileUploader } from '@/components/FileUploader';
import { DownloadActions } from '@/components/DownloadActions';
import { formatBytes, imageFilename, uniqueName } from '@/lib/file-selection';
import { triggerBrowserDownload } from '@/lib/download-helper';
import { trackToolResult } from '@/lib/tool-analytics';

interface Result {
  name: string;
  blob: Blob;
  url: string;
}

type Output = 'JPG' | 'PNG' | 'WebP';
const outputMimes = { JPG: 'image/jpeg', PNG: 'image/png', WebP: 'image/webp' } as const;

async function convert(file: File, quality: number, background: string, output: Output) {
  if (output === 'JPG' && /\.hei[cf]$/i.test(file.name)) {
    const { convertHEICToJPG } = await import('@/lib/image-engine');
    return convertHEICToJPG(file, quality);
  }
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Unable to create the image canvas');
    if (output === 'JPG') {
      context.fillStyle = background;
      context.fillRect(0, 0, canvas.width, canvas.height);
    }
    context.drawImage(image, 0, 0);
    return await new Promise<Blob>((resolve, reject) => {
      const mime = outputMimes[output];
      canvas.toBlob(blob => blob && blob.type === mime ? resolve(blob) : reject(new Error('Image encoding failed or format unsupported')), mime, quality);
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function JpgStudio({ format, output = 'JPG' }: { format: 'JPG' | 'PNG' | 'WebP' | 'HEIC'; output?: Output }) {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [quality, setQuality] = useState(format === 'HEIC' ? 90 : 92);
  const [background, setBackground] = useState('#ffffff');
  const [progress, setProgress] = useState<number | null>(null);
  const [packing, setPacking] = useState(false);
  const [results, setResults] = useState<Result[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const busy = progress !== null || packing;

  useEffect(() => () => {
    for (const item of results) URL.revokeObjectURL(item.url);
  }, [results]);

  function reset(next = files) {
    setFiles(next);
    setResults([]);
    setErrors([]);
  }

  async function convertAll() {
    reset();
    setProgress(0);
    const done: Result[] = [];
    const names = new Set<string>();
    const failed: string[] = [];
    for (const { file } of files) {
      try {
        if (format === 'JPG' && file.type !== 'image/jpeg' && !(!file.type && /\.jpe?g$/i.test(file.name))) {
          throw new Error('Select JPEG images');
        }
        const blob = await convert(file, quality / 100, background, output);
        const name = uniqueName(imageFilename(file.name, outputMimes[output]), names);
        done.push({ name, blob, url: URL.createObjectURL(blob) });
      } catch {
        failed.push(file.name);
      }
      setProgress(done.length + failed.length);
    }
    setProgress(null);
    setResults(done);
    setErrors(failed);
    if (format === 'JPG' && output !== 'JPG') {
      trackToolResult(output === 'PNG' ? 'jpg_to_png' : 'jpg_to_webp',
        !done.length ? 'failed' : failed.length ? 'partial' : 'success');
    }
  }

  async function downloadZip() {
    setPacking(true);
    try {
      const { default: JSZip } = await import('jszip');
      const zip = new JSZip();
      for (const item of results) zip.file(item.name, item.blob);
      triggerBrowserDownload(await zip.generateAsync({ type: 'blob' }), 'converted-images.zip');
    } catch {
      toast.error('Could not create the ZIP. Try downloading the images individually.');
    } finally {
      setPacking(false);
    }
  }

  return (
    <div className="space-y-5">
      <FileUploader kind={format === 'HEIC' ? 'heic' : 'image'} multiple files={files} onFilesSelected={reset}
        onRemoveFile={id => reset(files.filter(file => file.id !== id))} isProcessing={busy}
        progressPercent={progress === null ? undefined : progress * 100 / files.length}
        progressStatus={packing ? 'Preparing ZIP…' : `Converting images to ${output}…`} />
      {!!files.length && <>
        <fieldset disabled={busy} className="flex flex-wrap items-center gap-5 text-sm font-medium">
          {output !== 'PNG' && <label className="flex-1 min-w-44">
            {output} quality · {quality}%
            <input type="range" min="10" max="100" value={quality} className="block w-full mt-2 cursor-pointer"
              onChange={e => { reset(); setQuality(Number(e.target.value)); }} />
          </label>}
          {output === 'JPG' && format !== 'HEIC' && <div>
            <span>Fill transparent areas</span>
            <div className="mt-2 flex gap-2 items-center">
              {['#ffffff', '#000000'].map(color => <button type="button" key={color}
                aria-label={color === '#ffffff' ? 'White background' : 'Black background'}
                aria-pressed={background === color} onClick={() => { reset(); setBackground(color); }}
                className="w-9 h-9 rounded-full border border-slate-300 cursor-pointer aria-pressed:ring-2 ring-offset-2 ring-blue-600"
                style={{ backgroundColor: color }} />)}
              <input type="color" aria-label="Custom background" value={background}
                className="size-9 cursor-pointer" onChange={e => { reset(); setBackground(e.target.value); }} />
              <span className="font-mono text-xs">{background}</span>
            </div>
          </div>}
        </fieldset>
        {(!results.length || !!errors.length) && <button className="fz-btn-primary w-full" disabled={busy} onClick={convertAll}>
          <Images size={18} /> {busy ? 'Working…' : `Convert to ${output}`}
        </button>}
      </>}
      {!!errors.length && <p className="fz-pick-error" role="alert">Could not convert {errors.join(', ')}. Check the input format or try another browser.</p>}
      {!!results.length && <section className="space-y-3">
        <div className="flex flex-wrap gap-2 items-center justify-between">
          <h2 role="status" className="font-semibold">{results.length} of {files.length} ready</h2>
          {results.length > 1 && <button className="fz-btn-primary" disabled={packing} onClick={downloadZip}>
            <Download size={17} />Download all as ZIP
          </button>}
        </div>
        {results.map(item => <div key={item.url} className="fz-result-row">
          {/* Object URLs are local and cannot be optimized by the server. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.url} alt="" />
          <div className="fz-file-label"><strong>{item.name}</strong><span>{formatBytes(item.blob.size)}</span></div>
          <DownloadActions source={item.blob} fileName={item.name} />
        </div>)}
      </section>}
      {(format === 'PNG' || format === 'WebP') && <Link href={format === 'PNG' ? '/image/webp-to-jpg' : '/image/png-to-jpg'} className="fz-more">
        <ArrowLeftRight size={16} />Switch to {format === 'PNG' ? 'WebP' : 'PNG'} to JPG
      </Link>}
    </div>
  );
}
