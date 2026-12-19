'use client';

import { useMemo, useRef, useState } from 'react';
import { trackToolResult } from '@/lib/tool-analytics';
import { FilePicker } from '@/components/FilePicker';
import { DownloadActions } from '@/components/DownloadActions';
import { looksBlank, planScanParts } from '@/lib/blank-scan';
import { outputName } from '@/lib/file-selection';

type Page = { thumbnail: string; suggested: boolean };
type Mode = 'remove' | 'split';

export function BlankScanStudio() {
  const [source, setSource] = useState<File | null>(null);
  const [pages, setPages] = useState<Page[]>([]);
  const [marked, setMarked] = useState<Set<number>>(new Set());
  const [mode, setMode] = useState<Mode>('remove');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [output, setOutput] = useState<{ blob: Blob; name: string }>();
  const lock = useRef(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [preview, setPreview] = useState<number>(0);
  const parts = useMemo(() => planScanParts(pages.length, marked, mode), [pages.length, marked, mode]);

  async function inspect(files: File[]) {
    const file = files[0];
    if (!file || lock.current) return;
    lock.current = true;
    setError(''); setSource(null); setPages([]); setMarked(new Set()); setOutput(undefined);
    setStatus('Reading PDF…');
    try {
      if (file.size > 60_000_000) throw new Error('Choose a PDF under 60 MB, or split the scan into smaller batches first.');
      const pdfjs = await import('pdfjs-dist');
      pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
      const task = pdfjs.getDocument({ data: await file.arrayBuffer(), stopAtErrors: true });
      try {
        const pdf = await task.promise;
        if (!pdf.numPages || pdf.numPages > 120) throw new Error('Choose a scan with 1 to 120 pages. For longer scans, work in batches.');
        const found: Page[] = [];
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d', { alpha: false, willReadFrequently: true });
        if (!context) throw new Error('Your browser could not create page previews.');
        try {
          for (let number = 1; number <= pdf.numPages; number++) {
            setStatus(`Checking page ${number} of ${pdf.numPages}…`);
            const page = await pdf.getPage(number);
            const natural = page.getViewport({ scale: 1 });
            const viewport = page.getViewport({ scale: 440 / Math.max(1, natural.width, natural.height) });
            canvas.width = Math.max(1, Math.ceil(viewport.width));
            canvas.height = Math.max(1, Math.ceil(viewport.height));
            await page.render({ canvas, canvasContext: context, viewport, background: '#fff' }).promise;
            const text = await page.getTextContent();
            const hasText = text.items.some(item => 'str' in item && item.str.trim().length > 0);
            const annotations = await page.getAnnotations();
            const suggested = !hasText && !annotations.length &&
              looksBlank(context.getImageData(0, 0, canvas.width, canvas.height).data, canvas.width, canvas.height);
            found.push({ thumbnail: canvas.toDataURL('image/jpeg', 0.85), suggested });
            page.cleanup();
          }
        } finally { canvas.width = 0; }
        setPages(found);
        setSource(file);
      } finally { await task.destroy(); }
    } catch (cause) {
      const info = cause instanceof Error ? cause.message : '';
      setError(/^(Choose|Your browser)/.test(info) ? info : 'Could not read every page. Try a valid PDF that opens without a password.');
    } finally { lock.current = false; setStatus(''); }
  }

  async function createOutput() {
    if (!source || !marked.size || !parts.length || lock.current) return;
    lock.current = true;
    setError(''); setStatus('Creating files…');
    try {
      const { PDFDocument } = await import('pdf-lib');
      const original = await PDFDocument.load(await source.arrayBuffer());
      if (original.getPageCount() !== pages.length) throw new Error('Page count changed');
      const name = source.name.replace(/\.pdf$/i, '');
      async function copy(indices: number[]) {
        const pdf = await PDFDocument.create();
        (await pdf.copyPages(original, indices)).forEach(page => pdf.addPage(page));
        return new Uint8Array(await pdf.save());
      }
      if (mode === 'remove') {
        setOutput({ blob: new Blob([await copy(parts[0])], { type: 'application/pdf' }), name: outputName(name + '-cleaned', '.pdf') });
      } else {
        const { default: JSZip } = await import('jszip');
        const zip = new JSZip();
        for (const [index, part] of parts.entries())
          zip.file('part-' + String(index + 1).padStart(2, '0') + '.pdf', await copy(part));
        setOutput({ blob: await zip.generateAsync({ type: 'blob' }), name: outputName(name + '-parts', '.zip') });
      }
      trackToolResult('blank_scan_export', 'success');
    } catch {
      setError('Could not create the result. Your original is unchanged. Try a smaller scan.');
    } finally { lock.current = false; setStatus(''); }
  }

  const suggestions = pages.reduce((count, page) => count + Number(page.suggested), 0);
  const select = (next: Set<number>) => { setMarked(next); setOutput(undefined); };
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <FilePicker kind="pdf" onFiles={inspect} disabled={!!status} compact={!!source} buttonLabel="Add scanned PDF" />
      {status && <p role="status" className="text-sm">{status}</p>}
      {error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm text-rose-900">{error}</p>}
      {source && <>
        <fieldset disabled={!!status} className="space-y-4">
          <legend className="text-sm font-semibold">What should happen to the marked pages?</legend>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={mode === 'remove' ? 'fz-btn-primary' : 'fz-btn-secondary'} aria-pressed={mode === 'remove'}
              onClick={() => { setMode('remove'); setOutput(undefined); }}>Remove blank pages</button>
            <button type="button" className={mode === 'split' ? 'fz-btn-primary' : 'fz-btn-secondary'} aria-pressed={mode === 'split'}
              onClick={() => { setMode('split'); setOutput(undefined); }}>Split at blank sheets</button>
          </div>
          <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-4" aria-label="Review pages">
            <p className="text-sm"><strong>{pages.length} pages</strong> · {suggestions} likely blank. {mode === 'split' ? 'Mark only the blank sheets that separate documents.' : 'Review the previews, then mark the pages to leave out.'}</p>
            <div className="flex flex-wrap gap-2">
              <button type="button" disabled={!suggestions} className="fz-btn-secondary" onClick={() => select(new Set(pages.flatMap((page, index) => page.suggested ? [index] : [])))}>Mark suggestions</button>
              {marked.size > 0 && <button type="button" className="fz-btn-secondary" onClick={() => select(new Set())}>Clear marks</button>}
            </div>
            <div className="grid max-h-[34rem] grid-cols-2 gap-3 overflow-auto p-1 sm:grid-cols-3">
              {pages.map((page, index) => (
                <div key={index} className={'rounded-lg border p-2 ' + (marked.has(index) ? 'border-sky-700 bg-sky-50' : 'border-slate-200')}>
                  <button type="button" aria-label={'Enlarge page ' + (index + 1)} className="mb-2 block w-full rounded border border-slate-100"
                    onClick={() => { setPreview(index); dialog.current?.showModal(); }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={page.thumbnail} alt="" loading="lazy" className="h-32 w-full object-contain" />
                  </button>
                  <label className="flex cursor-pointer items-center gap-2 text-sm"><input type="checkbox" checked={marked.has(index)} aria-label={'Mark page ' + (index + 1)}
                    onChange={event => {
                      const next = new Set(marked);
                      if (event.target.checked) next.add(index); else next.delete(index);
                      select(next);
                    }} /> Page {index + 1}</label>
                  {page.suggested && <span className="text-xs text-slate-700">Likely blank</span>}
                </div>
              ))}
            </div>
          </section>
          <div className="space-y-2">
            <p className="text-sm" aria-live="polite">{marked.size} marked · {pages.length - marked.size} kept
              {mode === 'split' && marked.size > 0 && ` · ${parts.length} output PDFs`}
            </p>
            {!output && <button type="button" className="fz-btn-primary" disabled={!marked.size || !parts.length}
              onClick={createOutput}>{mode === 'remove' ? 'Create cleaned PDF' : 'Create ZIP'}</button>}
            {output && <DownloadActions source={output.blob} fileName={output.name} />}
          </div>
          <p className="text-xs text-slate-600">Keep the original. The copy preserves the kept pages in order, but may not preserve bookmarks, interactive forms, or digital signatures.</p>
        </fieldset>
        <dialog ref={dialog} aria-label={'Preview of page ' + (preview + 1)}
          className="m-auto max-h-[90dvh] w-[min(95vw,36rem)] overflow-auto rounded-xl border border-slate-200 bg-white p-4 backdrop:bg-slate-900/60">
          <div className="mb-2 flex items-center justify-between gap-4">
            <h2 className="font-semibold">Page {preview + 1}</h2>
            <button type="button" className="fz-btn-secondary" onClick={() => dialog.current?.close()}>Close preview</button>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {pages[preview] && <img src={pages[preview].thumbnail} alt={'Preview of page ' + (preview + 1)} className="mx-auto max-h-[72dvh] max-w-full object-contain" />}
        </dialog>
      </>}
    </div>
  );
}
