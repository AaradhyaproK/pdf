const idPattern = /^[\w-]{11}$/;
export function extractYouTubeId(input: string): string | null {
  const value = input.trim();
  if (idPattern.test(value)) return value;
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : 'https://' + value);
    const host = url.hostname.replace(/^(?:www|m|music)\./, '');
    const parts = url.pathname.split('/').filter(Boolean);
    let id: string | null = null;
    if (host === 'youtu.be' && parts.length === 1) id = parts[0];
    if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      if (url.pathname === '/watch') id = url.searchParams.get('v');
      else if (parts.length === 2 && ['shorts', 'live', 'embed', 'v'].includes(parts[0])) id = parts[1];
    }
    return id && idPattern.test(id) ? id : null;
  } catch {
    return null;
  }
}

export async function getThumbnailJpeg(url: string): Promise<Blob> {
  const res = await fetch('/api/download-image?url=' + encodeURIComponent(url), {
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok || res.headers.get('content-type')?.split(';')[0] !== 'image/jpeg') {
    throw new Error('Image unavailable');
  }
  const blob = await res.blob();
  const bytes = new Uint8Array(await blob.slice(0, 3).arrayBuffer());
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) {
    throw new Error('Expected a JPEG file');
  }
  return blob;
}
