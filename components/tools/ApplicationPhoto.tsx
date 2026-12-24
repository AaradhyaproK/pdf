'use client';

import { useEffect, useRef, useState } from 'react';
import { Download } from 'lucide-react';
import { FilePicker } from '@/components/FilePicker';
import { triggerBrowserDownload } from '@/lib/download-helper';
import { drawBox, jpegUnderLimit, validSize } from '@/lib/application-photo';

export function ApplicationPhoto() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [photo, setPhoto] = useState<HTMLImageElement>();
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [maxKB, setMaxKB] = useState('');
  const [fill, setFill] = useState(false);
  const [left, setLeft] = useState(50);
  const [top, setTop] = useState(50);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [output, setOutput] = useState<Blob>();
  const valid = validSize(+width, +height, +maxKB);

  function clear() {
    setOutput(undefined);
    setError('');
  }

  async function read([file]: File[]) {
    clear();
    const source = URL.createObjectURL(file);
    const img = new Image();
    try {
      img.src = source;
      await img.decode();
      setPhoto(img);
      setLeft(50);
      setTop(50);
    } catch {
      setPhoto(undefined);
      setError('Could not open this image. Try a JPG or PNG.');
    } finally {
      URL.revokeObjectURL(source);
    }
  }

  useEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!photo || !ctx || !valid) return;
    const box = drawBox(photo.naturalWidth, photo.naturalHeight, +width, +height, fill, left, top);
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, +width, +height);
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(photo, box.x, box.y, box.w, box.h);
  }, [photo, valid, width, height, fill, left, top]);

  async function prepare() {
    const target = canvas.current;
    if (!photo || !target || !valid || busy) return;
    clear();
    setBusy(true);
    try {
      const jpg = await jpegUnderLimit(quality => new Promise<Blob>((resolve, reject) =>
        target.toBlob(blob => blob ? resolve(blob) : reject(new Error('Could not create a JPG.')), 'image/jpeg', quality)
      ), +maxKB * 1000);
      setOutput(jpg);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create the image.');
    } finally {
      setBusy(false);
    }
  }

  const fields = [
    { label: 'Width (px)', value: width, set: setWidth, sample: '200', min: 16, max: 3000 },
    { label: 'Height (px)', value: height, set: setHeight, sample: '230', min: 16, max: 3000 },
    { label: 'Maximum KB', value: maxKB, set: setMaxKB, sample: '50', min: 1, max: 10000 },
  ];

  return (
    <div className="space-y-5">
      <FilePicker kind="image" onFiles={read} disabled={busy} compact={!!photo}
        buttonLabel={photo ? 'Change image' : 'Choose a photo or signature'} />
      <fieldset disabled={busy} className="min-w-0 space-y-4 text-sm" onChange={clear}>
        <legend className="font-semibold">Enter the requirements from your form</legend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {fields.map(field => (
            <label className="space-y-1" key={field.label}>
              <span>{field.label}</span>
              <input type="number" inputMode="numeric" min={field.min} max={field.max}
                value={field.value} placeholder={'e.g. ' + field.sample}
                onChange={e => field.set(e.target.value)}
                className="block w-full min-h-11 border border-slate-300 rounded-xl px-3 text-base" />
            </label>
          ))}
        </div>
        <p className="text-xs text-slate-600">Use whole numbers. Each side can be 16–3,000 pixels. The limit can be 1–10,000 KB. We count 1 KB as 1,000 bytes.</p>
        <div className="flex flex-wrap gap-4">
          <label><input type="radio" name="fit" checked={!fill} onChange={() => setFill(false)} /> Fit with white margins</label>
          <label><input type="radio" name="fit" checked={fill} onChange={() => setFill(true)} /> Crop to fill</label>
        </div>
        {photo && valid && (
          <div className="space-y-3 bg-slate-50 p-4 rounded-xl">
            <p>Original {photo.naturalWidth} × {photo.naturalHeight} px → Output {width} × {height} px</p>
            <canvas ref={canvas} width={+width} height={+height} aria-label="Crop preview"
              className="block max-w-full max-h-72 h-auto w-auto mx-auto shadow-sm border border-slate-200" />
            {fill && <div className="grid gap-3 sm:grid-cols-2">
              <label>Horizontal position<input className="block w-full" type="range" value={left} onChange={e => setLeft(+e.target.value)} /></label>
              <label>Vertical position<input className="block w-full" type="range" value={top} onChange={e => setTop(+e.target.value)} /></label>
            </div>}
          </div>
        )}
      </fieldset>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      {output ? <div className="space-y-3">
        <p role="status" className="text-sm font-semibold">JPG · {width} × {height} px · {output.size / 1000} KB ({output.size} bytes)</p>
        <button type="button" className="fz-btn-primary" onClick={() =>
          triggerBrowserDownload(output, 'application-' + width + 'x' + height + '.jpg')}>
          <Download size={16} /> Download JPG
        </button>
        <button type="button" className="fz-btn-secondary ml-2" onClick={() => { clear(); setPhoto(undefined); }}>Start over</button>
      </div> : <button type="button" className="fz-btn-primary disabled:opacity-50" disabled={!photo || busy || !valid} onClick={prepare}>
        {busy ? 'Checking file size…' : 'Create JPG'}
      </button>}
    </div>
  );
}
