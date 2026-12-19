'use client';

import { useState } from 'react';
import { FilePicker } from '@/components/FilePicker';
import { DownloadActions } from '@/components/DownloadActions';

type Source = { file: File; width: number; height: number };

async function decode(file: File) {
  if (file.size > 20_000_000) throw new Error('Choose an image under 20 MB.');
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.src = url;
  try {
    await img.decode();
    if (!img.naturalWidth || !img.naturalHeight) throw new Error();
    if (img.naturalWidth * img.naturalHeight > 26_000_000) throw new Error('Choose a smaller image (under 26 megapixels).');
    return img;
  } catch (error) {
    throw error instanceof Error && error.message.startsWith('Choose') ? error : new Error('Could not read the image. Try a standard JPG or PNG.');
  } finally { URL.revokeObjectURL(url); }
}

function encode(canvas: HTMLCanvasElement, quality: number) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(blob => blob && blob.type === 'image/jpeg' ? resolve(blob) : reject(new Error('JPEG export failed.')), 'image/jpeg', quality);
  });
}

export function PhotoSignatureJoiner() {
  const [photo, setPhoto] = useState<Source>();
  const [signature, setSignature] = useState<Source>();
  const [limit, setLimit] = useState(0);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ blob: Blob; width: number; height: number }>();

  async function add(files: File[], kind: 'photo' | 'signature') {
    if (!files[0]) return;
    setBusy(true); setError(''); setResult(undefined);
    const setter = kind === 'photo' ? setPhoto : setSignature;
    setter(undefined);
    try {
      const image = await decode(files[0]);
      setter({ file: files[0], width: image.naturalWidth, height: image.naturalHeight });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Image unavailable.');
    } finally { setBusy(false); }
  }

  async function make() {
    if (!photo || !signature || busy) return;
    setBusy(true); setError(''); setResult(undefined);
    const base = document.createElement('canvas');
    const canvas = document.createElement('canvas');
    try {
      const [top, bottom] = await Promise.all([decode(photo.file), decode(signature.file)]);
      // Keep both images fully visible. Fit extreme image ratios without creating a giant canvas.
      const width = Math.min(760, Math.max(photo.width, signature.width));
      const fit = (source: Source, maxHeight: number) => {
        const factor = Math.min(1, width / source.width, maxHeight / source.height);
        return { w: Math.max(1, Math.round(source.width * factor)), h: Math.max(1, Math.round(source.height * factor)) };
      };
      const a = fit(photo, 1200);
      const b = fit(signature, 360);
      const gap = 12;
      base.width = width;
      base.height = a.h + gap + b.h;
      const ctx = base.getContext('2d');
      if (!ctx) throw new Error('This browser cannot create the image.');
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, width, base.height);
      ctx.drawImage(top, (width - a.w) / 2, 0, a.w, a.h);
      ctx.drawImage(bottom, (width - b.w) / 2, a.h + gap, b.w, b.h);
      const ctxOut = canvas.getContext('2d');
      if (!ctxOut) throw new Error('This browser cannot create the output.');
      let best: { blob: Blob; width: number; height: number } | undefined;
      for (const scale of limit ? [1, 0.85, 0.72] : [1]) {
        canvas.width = Math.max(1, Math.round(base.width * scale));
        canvas.height = Math.max(1, Math.round(base.height * scale));
        ctxOut.drawImage(base, 0, 0, canvas.width, canvas.height);
        for (const quality of limit ? [0.94, 0.83, 0.7, 0.58, 0.46, 0.35] : [0.94]) {
          const blob = await encode(canvas, quality);
          const copy = { blob, width: canvas.width, height: canvas.height };
          if (!best || blob.size < best.blob.size) best = copy;
          if (!limit || blob.size <= limit * 1000) { setResult(copy); return; }
        }
      }
      if (!best) throw new Error('No JPEG was generated.');
      setResult(best);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not combine these images.');
    } finally { base.width = 0; canvas.width = 0; setBusy(false); }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <section className="min-w-0 space-y-2"><h2 className="font-semibold">1. Photo (top)</h2>
          <FilePicker kind="image" buttonLabel="Add photo" compact={!!photo} disabled={busy} onFiles={files => add(files, 'photo')} />
          {photo && <p className="break-all text-sm">{photo.file.name}</p>}
        </section>
        <section className="min-w-0 space-y-2"><h2 className="font-semibold">2. Signature (bottom)</h2>
          <FilePicker kind="image" buttonLabel="Add signature" compact={!!signature} disabled={busy} onFiles={files => add(files, 'signature')} />
          {signature && <p className="break-all text-sm">{signature.file.name}</p>}
        </section>
      </div>
      <label className="grid gap-1 text-sm font-semibold">
        File size limit (optional)
        <select className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 font-normal"
          disabled={busy} value={limit} onChange={event => { setLimit(Number(event.target.value)); setResult(undefined); }}>
          <option value={0}>No limit</option>
          {[20, 50, 100, 200].map(kb => <option key={kb} value={kb}>{kb} KB maximum</option>)}
        </select>
      </label>
      <button type="button" className="fz-btn-primary w-full" disabled={!photo || !signature || busy} onClick={make}>
        {busy ? 'Working…' : 'Create combined JPG'}
      </button>
      {error && <p role="alert" className="text-sm text-rose-800">{error}</p>}
      {result && <section className="rounded-xl border border-slate-200 p-4 space-y-2" aria-live="polite">
        <h2 className="font-semibold">{limit && result.blob.size > limit * 1000 ? 'Best effort: over the selected limit' : 'Combined JPG ready'}</h2>
        <p className="text-sm">{result.width} × {result.height} px · {(result.blob.size / 1000).toFixed(3)} KB · {result.blob.size.toLocaleString('en-IN')} bytes</p>
        <DownloadActions source={result.blob} fileName="photo-and-signature.jpg" />
        <p className="text-xs text-slate-600">Open the downloaded file and make sure the signature is readable. Only use a combined image when your form asks for one.</p>
      </section>}
    </div>
  );
}
