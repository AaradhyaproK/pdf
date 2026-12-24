import { NextResponse } from 'next/server';

const ALLOWED_THUMB_PATH = /^\/vi\/[a-zA-Z0-9_-]{11}\/(maxresdefault|sddefault|hqdefault|mqdefault|0)\.jpg$/;
const ALLOWED_HOSTS = new Set(['img.youtube.com', 'i.ytimg.com']);

/**
 * Restricted proxy strictly for public YouTube static thumbnail assets so users
 * can save cover images with Content-Disposition: attachment cleanly across CORS.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const imageUrl = searchParams.get('url');
  const filename = searchParams.get('filename') || 'youtube-thumbnail.jpg';

  if (!imageUrl) {
    return NextResponse.json({ error: 'Missing image URL parameter' }, { status: 400 });
  }

  let parsed: URL;
  try {
    parsed = new URL(imageUrl);
  } catch {
    return NextResponse.json({ error: 'Invalid URL' }, { status: 400 });
  }

  if (
    parsed.protocol !== 'https:' ||
    parsed.username || parsed.password || parsed.port || parsed.search || parsed.hash ||
    !ALLOWED_HOSTS.has(parsed.hostname.toLowerCase()) ||
    !ALLOWED_THUMB_PATH.test(parsed.pathname)
  ) {
    return NextResponse.json({ error: 'URL not allowed' }, { status: 403 });
  }

  try {
    const res = await fetch(parsed.toString(), {
      headers: { Accept: 'image/jpeg' },
      redirect: 'error',
      signal: AbortSignal.timeout(12000),
    });

    if (!res.ok || res.headers.get('content-type')?.split(';')[0] !== 'image/jpeg') {
      return NextResponse.json(
        { error: `Thumbnail resolution not available (${res.status})` },
        { status: res.status === 404 ? 404 : 502 }
      );
    }

    const safeFilename = filename.replace(/[^a-zA-Z0-9_.-]/g, '_');
    return new NextResponse(res.body, {
      status: 200,
      headers: {
        'Content-Type': 'image/jpeg',
        'X-Robots-Tag': 'noindex',
        'Content-Disposition': `attachment; filename="${safeFilename}"`,
        'Cache-Control': 'public, max-age=86400, s-maxage=86400',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to retrieve thumbnail image' }, { status: 502 });
  }
}
