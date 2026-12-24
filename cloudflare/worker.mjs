import openNextWorker, {
  DOQueueHandler,
  DOShardedTagCache,
  BucketCachePurge,
} from '../.open-next/worker.js';

export { DOQueueHandler, DOShardedTagCache, BucketCachePurge };

const NEXT_NAV_HEADERS = [
  'rsc',
  'next-router-state-tree',
  'next-router-prefetch',
  'next-router-segment-prefetch',
  'next-url',
];

function isCacheablePublicRequest(request, url) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return false;
  if (url.hostname !== 'www.filezenith.com') return false;
  if (url.pathname.startsWith('/_next/') || url.pathname === '/sw.js') return false;
  if (url.searchParams.has('_rsc')) return false;
  if (url.pathname.startsWith('/api/') && url.pathname !== '/api/og') return false;

  for (const h of NEXT_NAV_HEADERS) {
    if (request.headers.has(h)) return false;
  }
  return true;
}

const worker = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (!isCacheablePublicRequest(request, url) || typeof caches === 'undefined') {
      return openNextWorker.fetch(request, env, ctx);
    }

    const version = env?.CF_VERSION_METADATA?.id || 'v1';
    const cacheUrl = new URL(url.toString());
    cacheUrl.searchParams.set('__fz_v', version);
    const cacheKey = new Request(cacheUrl.toString(), { method: 'GET' });
    const cache = caches.default;

    const cached = await cache.match(cacheKey);
    if (cached) {
      const hitHeaders = new Headers(cached.headers);
      hitHeaders.set('X-FZ-Edge-Cache', 'HIT');
      return new Response(request.method === 'HEAD' ? null : cached.body, {
        status: cached.status,
        statusText: cached.statusText,
        headers: hitHeaders,
      });
    }

    const response = await openNextWorker.fetch(request, env, ctx);
    if (response.status !== 200) {
      return response;
    }

    const originCacheControl = response.headers.get('cache-control') || '';
    if (
      response.headers.has('set-cookie') ||
      /\b(?:no-store|private)\b/i.test(originCacheControl)
    ) {
      return response;
    }

    const edgeHeaders = new Headers(response.headers);
    // Isolated non-RSC cache copy: strip Next router Vary headers so edge POPs serve HTML directly
    edgeHeaders.delete('vary');
    if (url.pathname === '/robots.txt' || url.pathname === '/sitemap.xml') {
      edgeHeaders.set('cache-control', 'public, max-age=300, s-maxage=3600');
    } else if (url.pathname === '/api/og') {
      edgeHeaders.set('cache-control', 'public, max-age=86400, s-maxage=2592000');
    } else {
      edgeHeaders.set('cache-control', 'public, max-age=60, s-maxage=86400, stale-while-revalidate=604800');
    }
    edgeHeaders.set('X-FZ-Edge-Cache', 'MISS');

    const responseForCache = new Response(response.clone().body, {
      status: response.status,
      statusText: response.statusText,
      headers: edgeHeaders,
    });

    if (request.method === 'GET' && ctx?.waitUntil) {
      ctx.waitUntil(cache.put(cacheKey, responseForCache.clone()));
    }

    return new Response(request.method === 'HEAD' ? null : responseForCache.body, {
      status: responseForCache.status,
      statusText: responseForCache.statusText,
      headers: edgeHeaders,
    });
  },
};

export default worker;
