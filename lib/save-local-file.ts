import { dataUrlToBlob, triggerBrowserDownload } from './download-helper';

/** iPadOS can identify itself as a Mac when requesting desktop sites. */
export function isAppleMobile(nav: Pick<Navigator, 'userAgent' | 'maxTouchPoints'>) {
  return /iPhone|iPad|iPod/i.test(nav.userAgent) ||
    (/Macintosh/i.test(nav.userAgent) && nav.maxTouchPoints > 1);
}

/** Call directly in the tap handler: fetching first can lose Safari's user gesture. */
export function saveLocalFile(source: string | Blob, name: string, preparedBlob?: Blob) {
  const blob = source instanceof Blob ? source : preparedBlob;
  if (blob && blob.size > 0 && isAppleMobile(navigator) &&
      typeof navigator.share === 'function' && typeof navigator.canShare === 'function') {
    const files = [new File([blob], name, { type: blob.type || 'application/octet-stream' })];
    try {
      if (navigator.canShare({ files })) return navigator.share({ files });
    } catch {
      // If sharing isn't available, use the browser's download control.
    }
  }
  triggerBrowserDownload(source, name);
}

export function loadLocalDownload(source: string, signal: AbortSignal): Promise<Blob> {
  if (source.startsWith('data:')) return Promise.resolve(dataUrlToBlob(source));
  if (!source.startsWith('blob:')) return Promise.reject(new Error('Not a local file'));
  return fetch(source, { signal }).then(response => {
    if (!response.ok) throw new Error('Could not read the prepared file');
    return response.blob();
  });
}
