export type ProcessingMode = 'local' | 'local-with-cdn-assets' | 'server-assisted';

export interface ToolProcessingProfile {
  mode: ProcessingMode;
  badge: string;
  shortNotice: string;
  cardTitle: string;
  cardSubtitle: string;
  cardDescription: string;
  cardBadges: string[];
  externalHosts?: string[];
}

const LOCAL_CDN_TOOLS: Record<string, { assetLabel: string; hosts: string[] }> = {
  '/pdf/ocr': {
    assetLabel: 'Tesseract.js WASM runtime & OCR language data',
    hosts: ['cdn.jsdelivr.net'],
  },
  '/image/remove-background': {
    assetLabel: 'ONNX segmentation model & WebAssembly weights',
    hosts: ['staticimgly.com'],
  },
};

const SERVER_ASSISTED_TOOLS: Record<
  string,
  {
    summary: string;
    hosts: string[];
  }
> = {
  '/tools/html-to-pdf': {
    summary:
      'Converting raw HTML code or uploaded .html files runs locally in your browser. Only the "Fetch from Live URL" tab calls FileZenith’s /api/fetch-url proxy to retrieve public HTML across CORS.',
    hosts: ['filezenith.com (/api/fetch-url)'],
  },
  '/social/youtube-thumbnail-downloader': {
    summary:
      'Fetches public video metadata from YouTube oEmbed / noembed and downloads thumbnails through /api/download-image so save-to-disk headers work cleanly.',
    hosts: ['www.youtube.com', 'noembed.com', 'img.youtube.com', 'filezenith.com (/api/download-image)'],
  },
  '/social/youtube-tag-extractor': {
    summary:
      'Fetches public video titles and oEmbed metadata for the YouTube URL you enter. No authentication tokens or files are uploaded.',
    hosts: ['www.youtube.com', 'noembed.com'],
  },
  '/contact': {
    summary:
      'Form submissions send your entered name, email, subject, and message to FileZenith’s /api/contact endpoint for support delivery.',
    hosts: ['filezenith.com (/api/contact)'],
  },
};

export function normalizeToolSlug(slug: string): string {
  const clean = (slug || '').trim().toLowerCase();
  if (!clean || clean === '/') return '/';
  return clean.startsWith('/') ? clean.replace(/\/+$/, '') : `/${clean.replace(/\/+$/, '')}`;
}

export function getToolProcessingProfile(slug: string): ToolProcessingProfile {
  const norm = normalizeToolSlug(slug);

  if (norm in LOCAL_CDN_TOOLS) {
    const info = LOCAL_CDN_TOOLS[norm];
    return {
      mode: 'local-with-cdn-assets',
      badge: 'Local Processing + CDN Model Assets',
      shortNotice: `Your file is processed locally in your browser without uploading document bytes to FileZenith. When you run this tool, your browser fetches ${info.assetLabel} from ${info.hosts.join(', ')}.`,
      cardTitle: 'Local Processing (On-Demand Model Assets)',
      cardSubtitle: 'File bytes stay in your browser',
      cardDescription: `Document and pixel operations run inside your browser memory without uploading your file to FileZenith. On activation, the tool downloads ${info.assetLabel} from ${info.hosts.join(', ')}.`,
      cardBadges: ['Files Stay Local', 'CDN Model Fetch', 'No Account Needed'],
      externalHosts: info.hosts,
    };
  }

  if (norm in SERVER_ASSISTED_TOOLS) {
    const info = SERVER_ASSISTED_TOOLS[norm];
    return {
      mode: 'server-assisted',
      badge: 'Network-Assisted Request',
      shortNotice: `${info.summary} No document files are permanently stored on FileZenith servers.`,
      cardTitle: 'Network-Assisted Utility',
      cardSubtitle: 'Transient public URL / API lookup',
      cardDescription: info.summary,
      cardBadges: ['Transient Request', 'No Account Needed', 'Zero File Storage'],
      externalHosts: info.hosts,
    };
  }

  return {
    mode: 'local',
    badge: 'Local Browser Processing',
    shortNotice:
      'Processed locally in your browser where supported. Your file is not uploaded to FileZenith.',
    cardTitle: 'Local Browser Processing',
    cardSubtitle: 'No file upload to FileZenith servers',
    cardDescription:
      'Designed for privacy-sensitive workflows: conversions, resizing, compression, PDF edits, and calculations run inside your browser memory on your device without uploading document files to FileZenith servers.',
    cardBadges: ['Browser RAM Only', 'No File Upload', 'No Account Needed'],
  };
}
