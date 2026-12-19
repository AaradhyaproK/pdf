'use client';

import { useState } from 'react';
import Link from 'next/link';
import { trackToolResult } from '@/lib/tool-analytics';
import { FilePicker } from '@/components/FilePicker';
import { checkPhoto, identifyPhoto, ibpsSource, referencePhotoRules, type PhotoFacts, type PhotoRules } from '@/lib/photo-spec';

type Preset = keyof typeof referencePhotoRules | 'custom' | 'none';

export function PhotoSizeChecker() {
  const [fact, setFact] = useState<(PhotoFacts & { name: string })>();
  const [preset, setPreset] = useState<Preset>('none');
  const [dimensions, setDimensions] = useState({ width: '', height: '' });
  const [kb, setKB] = useState({ min: '', max: '' });
  const [jpegOnly, setJpegOnly] = useState(false);
  const [error, setError] = useState('');
  const rule: PhotoRules = preset === 'custom' ? {
    width: Number(dimensions.width) || undefined, height: Number(dimensions.height) || undefined,
    minKb: kb.min, maxKb: kb.max, jpegOnly,
  } : preset === 'none' ? {} : referencePhotoRules[preset];
  const result = fact && checkPhoto(fact, rule);
  const dimensionsValid = preset !== 'custom' || Object.values(dimensions).every(n => !n || /^[1-9]\d{0,4}$/.test(n));

  async function read(files: File[]) {
    const file = files[0];
    if (!file) return;
    setFact(undefined);
    setError('');
    let url: string | undefined;
    try {
      if (file.size > 25_000_000) throw new Error('Choose an image under 25 MB.');
      const format = identifyPhoto(new Uint8Array(await file.slice(0, 32).arrayBuffer()));
      if (!format) throw new Error('The contents do not match a supported photo format. Convert HEIC to JPG first, or select a JPG, PNG, WebP, AVIF, GIF or BMP.');
      url = URL.createObjectURL(file);
      const img = new Image();
      img.src = url;
      try { await img.decode(); } catch { throw new Error('This image could not be decoded. Try opening and exporting a new copy.'); }
      if (!img.naturalWidth || !img.naturalHeight) throw new Error('This file has no readable pixel dimensions.');
      setFact({ name: file.name, format, bytes: file.size, width: img.naturalWidth, height: img.naturalHeight });
      trackToolResult('photo_size_check', 'success');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not check this image.');
    } finally { if (url) URL.revokeObjectURL(url); }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <FilePicker kind="image" onFiles={read} buttonLabel="Add a photo or signature" compact={!!fact} />
      {error && <p role="alert" className="rounded-lg bg-rose-50 p-3 text-sm text-rose-900">{error}</p>}
      {fact && <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-4" aria-live="polite">
        <h2 className="break-all font-semibold">{fact.name}</h2>
        <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
          <div><dt>Dimensions</dt><dd className="font-semibold">{fact.width} × {fact.height} px</dd></div>
          <div><dt>File size</dt><dd className="font-semibold">{(fact.bytes / 1000).toFixed(3)} KB</dd><dd>{fact.bytes.toLocaleString('en-IN')} bytes</dd></div>
          <div><dt>Actual format</dt><dd className="font-semibold">{fact.format}</dd></div>
        </dl>
      </div>}
      <label className="grid gap-1 text-sm font-semibold">
        Compare with upload rules <span className="sr-only">(optional)</span>
        <select className="min-h-11 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 font-normal"
          value={preset} onChange={event => setPreset(event.target.value as Preset)}>
          <option value="none">Just measure the file</option>
          <option value="custom">Enter my form’s requirements</option>
          <optgroup label="IBPS CSA XV examples (2025 notice)">
            {Object.entries(referencePhotoRules).map(([id, entry]) => <option key={id} value={id}>{entry.name} · {entry.width} × {entry.height} px · {entry.minKb}–{entry.maxKb} KB</option>)}
          </optgroup>
        </select>
      </label>
      {preset === 'custom' && <fieldset className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 p-3 text-sm">
        <legend className="px-1">Leave any field blank to skip it</legend>
        {(['width', 'height'] as const).map(axis => <label key={axis} className="grid gap-1 capitalize">{axis} (px)
          <input type="text" inputMode="numeric" className="min-h-11 w-full rounded-lg border border-slate-300 px-2"
            value={dimensions[axis]} maxLength={5} onChange={event => setDimensions({ ...dimensions, [axis]: event.target.value })} />
        </label>)}
        {(['min', 'max'] as const).map(limit => <label key={limit} className="grid gap-1 capitalize">{limit === 'min' ? 'Minimum' : 'Maximum'} (KB)
          <input type="text" inputMode="decimal" className="min-h-11 w-full rounded-lg border border-slate-300 px-2"
            value={kb[limit]} maxLength={10} onChange={event => setKB({ ...kb, [limit]: event.target.value })} />
        </label>)}
        <label className="col-span-2 flex items-center gap-2"><input type="checkbox" checked={jpegOnly} onChange={event => setJpegOnly(event.target.checked)} /> Require JPEG</label>
      </fieldset>}
      {preset !== 'none' && preset !== 'custom' && <p className="text-xs text-slate-700">
        Examples from the <a className="underline" href={ibpsSource}>2025 IBPS CSA XV notice, Annexure IV</a>. Pixels are preferred dimensions. Check your own notice for current limits and other requirements.
      </p>}
      {preset !== 'none' && result && <section className="space-y-2 rounded-xl border border-slate-200 p-4 text-sm" aria-label="Upload rule results" aria-live="polite">
        <h2 className="font-semibold">Technical checks</h2>
        {(result.badRange || !dimensionsValid) ? <p role="alert">Use positive whole pixels and a valid KB range (up to three decimal places).</p> :
          <ul className="space-y-1">
            {rule.jpegOnly && <li>Format: {result.formatMatches ? 'matches JPEG' : 'JPEG needed, this file is not JPEG'}</li>}
            {(rule.minKb || rule.maxKb) && <li>Size: {result.size === 'small' ? 'below the minimum' : result.size === 'large' ? 'above the maximum' : 'within your selected range'} (1 KB = 1,000 bytes)</li>}
            {(rule.width || rule.height) && <li>Pixels: {result.dimensionsMatch ? 'match' : preset === 'custom' ? 'differ from your input' : 'differ from the preferred dimensions'}</li>}
            {!rule.jpegOnly && !rule.minKb && !rule.maxKb && !rule.width && !rule.height && <li>Add at least one rule to compare.</li>}
          </ul>}
        <p className="text-slate-600">This cannot check photo content, DPI, signature validity, or acceptance by a portal.</p>
        {result.size === 'large' && <Link href="/image/compress" className="block underline">Reduce the file size</Link>}
        {result.size === 'small' && <p>Start with a higher-quality original rather than enlarging an already blurry image.</p>}
        {!result.dimensionsMatch && <Link href="/image/resize" className="block underline">Resize the image</Link>}
        {!result.formatMatches && <Link href={fact?.format === 'WebP' ? '/image/webp-to-jpg' : '/image/png-to-jpg'} className="block underline">Convert a supported image to JPG</Link>}
      </section>}
    </div>
  );
}
