'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Download, FileText, UploadCloud } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { hasGlobalPrivacyControl, readStoredConsent } from '@/lib/consent';
import { triggerBrowserDownload } from '@/lib/download-helper';
import {
  extractGroup, fitPage, groupPaper, inspectPaper, outputSizes, pageRanges,
  paperReport, pointsPerMm, resizePaper, samplePaper, zipGroups,
  type PaperGroup, type PaperMode, type PaperPage, type ResizeOptions,
} from '@/lib/pdf-paper';

type DocumentInfo = Awaited<ReturnType<typeof inspectPaper>> & { name: string; sample: boolean };
const modes = { check: 'Check dimensions', split: 'Split by size', resize: 'Resize pages' };
const units = { mm: pointsPerMm, in: 72, pt: 1 };
type Unit = keyof typeof units;
const selectStyle = 'block mt-1 w-full rounded-lg bg-white border border-[#c3cfe2] p-2 text-sm font-normal min-h-10';

function Measurements({ pages, options, resizing }: {
  pages: PaperPage[];
  options: ResizeOptions;
  resizing: boolean;
}) {
  const [unit, setUnit] = useState<Unit>('mm');
  const [offset, setOffset] = useState(0);
  const batch = 25;
  const digits = unit === 'in' ? 3 : 2;
  const measure = (value: number) => Number((value / units[unit]).toFixed(digits));

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-semibold">{resizing ? 'Scale preview' : 'Page dimensions'}</h2>
        <select aria-label="Measurement unit" className="bg-white rounded-lg border border-[#c3cfe2] p-2"
          value={unit} onChange={e => setUnit(e.target.value as Unit)}>
          <option value="mm">Millimetres</option>
          <option value="in">Inches</option>
          <option value="pt">Points</option>
        </select>
      </div>
      <div className="overflow-x-auto rounded-xl border border-[#dfe6f1]">
        <table className="w-full text-left text-xs sm:text-sm tabular-nums whitespace-nowrap">
          <thead className="bg-[#eff4fb]">
            <tr>
              <th className="p-3">Page</th><th className="p-3">Paper</th>
              <th className="p-3">Width × height ({unit})</th>
              <th className="p-3">{resizing ? 'Scale' : 'Rotation'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#dfe6f1]">
            {pages.slice(offset, offset + batch).map(page => (
              <tr key={page.number}>
                <th className="p-3 font-medium">{page.number}</th>
                <td className="p-3">{page.paper} · {page.orientation}{page.cropped ? ' · Cropped' : ''}</td>
                <td className="p-3">{measure(page.width)} × {measure(page.height)}</td>
                <td className="p-3">{resizing
                  ? (fitPage(page, options).scale * 100).toFixed(1) + '%'
                  : page.rotation + '°'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {pages.length > batch && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button className="fz-btn-secondary disabled:opacity-40" disabled={!offset}
            onClick={() => setOffset(offset - batch)}>Previous</button>
          <span>{offset + 1}–{Math.min(offset + batch, pages.length)} of {pages.length}</span>
          <button className="fz-btn-secondary disabled:opacity-40" disabled={offset + batch >= pages.length}
            onClick={() => setOffset(offset + batch)}>Next</button>
        </div>
      )}
    </section>
  );
}

function ResizeSettings({ options, change }: { options: ResizeOptions; change: (o: ResizeOptions) => void }) {
  return (
    <div className="grid gap-3 sm:grid-cols-3 text-sm font-medium">
      <label>Paper size
        <select className={selectStyle} value={options.size}
          onChange={e => change({ ...options, size: e.target.value as ResizeOptions['size'] })}>
          {outputSizes.map(size => <option key={size}>{size}</option>)}
        </select>
      </label>
      <label>Orientation
        <select className={selectStyle} value={options.orientation}
          onChange={e => change({ ...options, orientation: e.target.value as ResizeOptions['orientation'] })}>
          <option value="auto">Match each page</option>
          <option value="portrait">All portrait</option>
          <option value="landscape">All landscape</option>
        </select>
      </label>
      <label>Minimum margin
        <select className={selectStyle} value={options.margin}
          onChange={e => change({ ...options, margin: Number(e.target.value) })}>
          {[0, 5, 10, 15, 20].map(mm => <option key={mm} value={mm}>{mm} mm</option>)}
        </select>
      </label>
      <label className="sm:col-span-3 flex items-center gap-2 font-normal">
        <input className="size-4 accent-[#142440]" type="checkbox" checked={options.enlarge}
          onChange={e => change({ ...options, enlarge: e.target.checked })} />
        Enlarge small pages to fit
      </label>
    </div>
  );
}

export function PdfPaperStudio({ initialMode, slug }: { initialMode: PaperMode; slug: string }) {
  const [mode, setMode] = useState(initialMode);
  const [source, setSource] = useState<DocumentInfo | null>(null);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [byOrientation, setByOrientation] = useState(false);
  const [options, setOptions] = useState<ResizeOptions>({
    size: 'A4', orientation: 'auto', margin: 0, enlarge: false,
  });
  const groups = useMemo(() => groupPaper(source?.pages ?? [], mode === 'split' && byOrientation),
    [source, mode, byOrientation]);

  function record(action: string) {
    if (!source?.sample && !hasGlobalPrivacyControl() && readStoredConsent()?.analytics_storage === 'granted') {
      trackEvent('download_clicked', { toolSlug: slug, presetName: action });
    }
  }

  async function open(file?: File) {
    if (status) return;
    setError('');
    setStatus('Reading page sizes…');
    try {
      const bytes = file ? await file.arrayBuffer() : await samplePaper();
      const result = await inspectPaper(bytes);
      setSource({ ...result, name: file?.name ?? 'Sample · mixed paper sizes.pdf', sample: !file });
    } catch (cause) {
      setError(cause instanceof Error && /encrypt|password/i.test(cause.message)
        ? 'This PDF is locked. Open an unlocked copy to check its pages.'
        : 'Could not read this file. Choose a valid PDF with at least one page, or try a smaller copy.');
    } finally {
      setStatus('');
    }
  }

  async function download(group?: PaperGroup) {
    if (!source || status) return;
    setStatus('Preparing download…');
    setError('');
    try {
      if (mode === 'resize') {
        const bytes = await resizePaper(source.doc, source.pages, options);
        triggerBrowserDownload(bytes, 'resized-' + options.size + '.pdf', 'application/pdf');
        record('resize_pdf');
      } else if (group) {
        triggerBrowserDownload(await extractGroup(source.doc, group), group.filename, 'application/pdf');
        record('paper_group');
      } else {
        triggerBrowserDownload(await zipGroups(source.doc, groups), 'pdf-by-paper-size.zip', 'application/zip');
        record('paper_zip');
      }
    } catch {
      setError('Could not create the download. Try a smaller PDF or a copy exported from your PDF viewer.');
    } finally {
      setStatus('');
    }
  }

  return (
    <div className="space-y-4 text-sm">
      <fieldset className="space-y-5 min-w-0 disabled:opacity-60" disabled={!!status}>
        {source ? (
          <>
            <div className="flex items-center gap-3">
              <FileText className="shrink-0" aria-hidden="true" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold truncate">{source.name}</p>
                <p className="text-[#566780]" role="status">
                  {source.pages.length} {source.pages.length === 1 ? 'page' : 'pages'} · {groups.length} {groups.length === 1 ? 'group' : 'groups'}
                </p>
              </div>
              <button className="fz-btn-secondary" onClick={() => {
                setSource(null); setError(''); setMode(initialMode);
              }}>Change PDF</button>
            </div>
            <div className="grid grid-cols-3 gap-1 bg-[#eff4fb] rounded-xl p-1" role="group" aria-label="Work with this PDF">
              {(Object.keys(modes) as PaperMode[]).map(key => (
                <button key={key} aria-pressed={mode === key} onClick={() => { setMode(key); setError(''); }}
                  className="rounded-lg p-2 min-h-11 text-xs sm:text-sm cursor-pointer font-medium aria-pressed:bg-blue-600 aria-pressed:text-white">
                  {modes[key]}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="space-y-3">
            <label className="block relative cursor-pointer text-center rounded-xl p-6 sm:p-8 bg-[#f7f9fd] border border-dashed border-[#c8c5bf] hover:border-[#142440] focus-within:ring-2"
              onDragOver={event => event.preventDefault()}
              onDrop={event => {
                event.preventDefault();
                if (event.dataTransfer.files.length === 1) void open(event.dataTransfer.files[0]);
                else setError('Choose one PDF at a time.');
              }}>
              <input type="file" className="sr-only" accept=".pdf,application/pdf" aria-label="Choose a PDF"
                onChange={event => {
                  const file = event.target.files?.[0];
                  event.target.value = '';
                  if (file) void open(file);
                }} />
              <UploadCloud className="mx-auto mb-3 size-7" aria-hidden="true" />
              <span className="fz-btn-primary">Choose a PDF</span>
              <span className="block mt-3 text-[#566780]">Or drop one PDF here. Your file stays on this device.</span>
            </label>
            <button className="block mx-auto underline underline-offset-4 py-2 cursor-pointer"
              onClick={() => open()}>Try an 8-page sample PDF</button>
          </div>
        )}
        {mode === 'resize' && <ResizeSettings options={options} change={setOptions} />}
        {mode === 'split' && (
          <label className="flex gap-2 items-center">
            <input type="checkbox" className="size-4 accent-[#142440]" checked={byOrientation}
              onChange={e => setByOrientation(e.target.checked)} />
            Separate portrait and landscape pages too
          </label>
        )}
        {source && (
          <>
            {mode !== 'check' && (
              <p className="text-xs leading-relaxed text-[#566780]">
                Keep the original. Exported copies may lose interactive forms, bookmarks and digital signatures.
                {mode === 'resize' && ' Resizing places the visible page content on a new sheet. Annotations and form fields are omitted.'}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              {mode === 'resize' ? (
                <button className="fz-btn-primary" onClick={() => download()}>
                  <Download size={16} /> Download {options.size} PDF
                </button>
              ) : (
                <>
                  {mode === 'split' && (
                    <button className="fz-btn-primary" onClick={() => download()}>
                      <Download size={16} /> Download all as ZIP
                    </button>
                  )}
                  <button className={mode === 'check' ? 'fz-btn-primary' : 'fz-btn-secondary'} onClick={() => {
                    triggerBrowserDownload(new Blob([paperReport(groups)], { type: 'text/csv;charset=utf-8' }), 'print-order.csv');
                    record('paper_csv');
                  }}><Download size={16} /> Download CSV report</button>
                </>
              )}
            </div>
            {mode !== 'resize' && (
              <section className="space-y-2">
                <h2 className="font-semibold">{groups.length === 1 ? 'One paper group' : 'Pages by paper size'}</h2>
                <div className="divide-y divide-[#dfe6f1] border border-[#dfe6f1] rounded-xl max-h-80 overflow-y-auto">
                  {groups.map(group => (
                    <div key={group.name} className="flex flex-wrap gap-3 items-center p-3">
                      <div className="flex-1 min-w-32">
                        <p className="font-semibold">{group.name} · {group.pages.length} {group.pages.length === 1 ? 'page' : 'pages'}</p>
                        <p className="mt-1 text-xs text-[#566780] select-all break-words">Original pages {pageRanges(group.pages)}</p>
                      </div>
                      {mode === 'split' && (
                        <button aria-label={'Download ' + group.name + ' PDF'} className="fz-btn-secondary" onClick={() => download(group)}>
                          <Download size={16} /> PDF
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <p className="text-xs leading-relaxed text-[#566780]">
                  Paper names allow a 0.5 mm difference per side. Custom sizes are grouped to 0.1 mm.
                  {mode === 'split' && ' The ZIP includes print-order.csv to help reassemble the sheets.'}
                </p>
              </section>
            )}
            {mode !== 'split' && <Measurements pages={source.pages} options={options} resizing={mode === 'resize'} />}
          </>
        )}
      </fieldset>
      {status && <p role="status">{status}</p>}
      {error && <p className="text-red-800" role="alert">{error}</p>}
      <Link href="/blog/print-mixed-page-sizes-pdf" prefetch={false}
        className="block text-sm underline underline-offset-4">How to print mixed paper sizes with one tray or two</Link>
    </div>
  );
}
