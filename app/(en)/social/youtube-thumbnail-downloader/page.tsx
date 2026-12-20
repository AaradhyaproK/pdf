'use client';

import { useState } from 'react';
import { ToolLayout } from '@/components/ToolLayout';
import { triggerBrowserDownload } from '@/lib/download-helper';
import { toast } from 'sonner';
import { Download, Video, CheckCircle2, ShieldCheck, Info } from 'lucide-react';

interface VideoInfo {
  id: string;
  title: string;
  author: string;
}

function extractYouTubeId(inputUrl: string): string | null {
  const url = inputUrl.trim();
  if (!url) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(url)) return url;
  const match = url.match(
    /(?:watch\?v=|shorts\/|youtu\.be\/|embed\/|live\/|v\/|watch\?.+&v=)([a-zA-Z0-9_-]{11})/
  );
  return match?.[1] ?? null;
}

const THUMBNAIL_VARIANTS = [
  {
    key: 'maxresdefault',
    label: 'Full HD Cover (MaxRes)',
    dimensions: '1280 × 720 px JPG',
    badge: 'MaxRes',
  },
  {
    key: 'sddefault',
    label: 'Standard Definition (SD)',
    dimensions: '640 × 480 px JPG',
    badge: 'SD 640p',
  },
  {
    key: 'hqdefault',
    label: 'High Quality Preview (HQ)',
    dimensions: '480 × 360 px JPG',
    badge: 'HQ 480p',
  },
  {
    key: 'mqdefault',
    label: 'Medium Thumbnail (MQ)',
    dimensions: '320 × 180 px JPG',
    badge: 'MQ 320p',
  },
] as const;

export default function YouTubeThumbnailDownloaderPage() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [video, setVideo] = useState<VideoInfo | null>(null);
  const [failedVariants, setFailedVariants] = useState<Record<string, boolean>>({});

  const handleFetch = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const id = extractYouTubeId(url);
    if (!id) {
      toast.error('Enter a valid YouTube video URL, Shorts link, or 11-character video ID.');
      return;
    }

    setLoading(true);
    setFailedVariants({});
    let title = `YouTube Video (${id})`;
    let author = 'YouTube';

    try {
      const watchUrl = `https://www.youtube.com/watch?v=${id}`;
      const res = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(watchUrl)}&format=json`);
      if (res.ok) {
        const data = await res.json();
        if (typeof data.title === 'string' && data.title) title = data.title;
        if (typeof data.author_name === 'string' && data.author_name) author = data.author_name;
      }
    } catch {
      // Metadata lookup is optional; public static cover URLs still resolve cleanly by ID.
    } finally {
      setVideo({ id, title, author });
      setLoading(false);
      toast.success('Loaded public YouTube cover images.');
    }
  };

  const handleSave = (variant: string, label: string) => {
    if (!video) return;
    const remoteUrl = `https://img.youtube.com/vi/${video.id}/${variant}.jpg`;
    const filename = `youtube-thumbnail-${variant}-${video.id}.jpg`;
    const proxyUrl = `/api/download-image?url=${encodeURIComponent(remoteUrl)}&filename=${encodeURIComponent(filename)}`;
    triggerBrowserDownload(proxyUrl, filename);
    toast.success(`Downloading ${label}...`);
  };

  return (
    <ToolLayout
      slug="/social/youtube-thumbnail-downloader"
      title="YouTube Thumbnail Downloader"
      subtitle="Preview and download public Full HD (1280×720), SD, and HQ YouTube video cover photos directly as JPG."
    >
      <div className="space-y-6">
        <form onSubmit={handleFetch} className="space-y-3">
          <label
            htmlFor="yt-url-input"
            className="block text-xs font-semibold uppercase tracking-wider text-[#40526e]"
          >
            Paste YouTube Video, Shorts, or Live Link
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              id="yt-url-input"
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="flex-1 min-h-[46px] px-4 py-2.5 rounded-[12px] border border-[#cad9f0] bg-white text-sm text-[#142440] placeholder:text-[#566780] focus:border-[#205ded] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="fz-btn-primary shrink-0"
            >
              <Video className="w-4 h-4" aria-hidden="true" />
              <span>{loading ? 'Loading...' : 'Get Thumbnails'}</span>
            </button>
          </div>
          <p className="text-xs text-[#566780]">
            Supports standard watch URLs, mobile <span className="font-mono">youtu.be</span> links, Shorts URLs, or an 11-character video ID.
          </p>
        </form>

        {video && (
          <div className="space-y-5 pt-2">
            <div className="p-4 rounded-[14px] bg-[#eff4fb] border border-[#dfe6f1] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#142440] truncate">{video.title}</p>
                <p className="text-xs text-[#566780] truncate">
                  {video.author} · ID: <span className="font-mono">{video.id}</span>
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857] shrink-0">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                Ready
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {THUMBNAIL_VARIANTS.map((item) => {
                const imgSrc = `https://img.youtube.com/vi/${video.id}/${item.key}.jpg`;
                const isUnavailable = Boolean(failedVariants[item.key]);

                return (
                  <div
                    key={item.key}
                    className="p-4 rounded-[16px] bg-white border border-[#dfe6f1] space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <h2 className="text-sm font-semibold text-[#142440]">{item.label}</h2>
                          <p className="text-xs text-[#566780]">{item.dimensions}</p>
                        </div>
                        <span className="fz-badge-mono">{item.badge}</span>
                      </div>

                      <div className="w-full aspect-video rounded-[10px] overflow-hidden bg-[#f7f9fd] border border-[#dfe6f1] flex items-center justify-center">
                        {isUnavailable ? (
                          <p className="text-xs text-[#566780] px-4 text-center">
                            This video does not expose a {item.badge} cover image. Try SD or HQ below.
                          </p>
                        ) : (
                          <img
                            src={imgSrc}
                            alt={`${video.title} — ${item.label}`}
                            width={1280}
                            height={720}
                            loading="lazy"
                            onError={() =>
                              setFailedVariants((prev) => ({ ...prev, [item.key]: true }))
                            }
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={isUnavailable}
                      onClick={() => handleSave(item.key, item.label)}
                      className={
                        item.key === 'maxresdefault'
                          ? 'fz-btn-primary w-full'
                          : 'fz-btn-secondary w-full'
                      }
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Download {item.badge} JPG</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="p-4 rounded-[14px] bg-[#eff4fb] border border-[#dfe6f1] flex items-start gap-3 text-xs text-[#40526e] leading-relaxed">
          <Info className="w-4 h-4 text-[#205ded] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-semibold text-[#142440]">How this thumbnail tool works</p>
            <p>
              Extracts the video ID in your browser and loads public still cover images hosted on YouTube’s public image CDN (<span className="font-mono">img.youtube.com</span>). This tool saves cover thumbnails only and does not download video or audio streams. Respect creator copyrights when reusing images.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[#566780]">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#047857]" aria-hidden="true" />
            Public cover images only — no login or account access
          </span>
        </div>
      </div>
    </ToolLayout>
  );
}
