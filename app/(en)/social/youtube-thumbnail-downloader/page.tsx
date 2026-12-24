'use client';

import { useState } from 'react';
import { extractYouTubeId, getThumbnailJpeg } from '@/lib/youtube-thumbnail';
import { ToolLayout } from '@/components/ToolLayout';
import { triggerBrowserDownload } from '@/lib/download-helper';
import { toast } from 'sonner';
import { Download, Video, ShieldCheck, Info } from 'lucide-react';

interface VideoInfo {
  id: string;
  title: string;
  author: string;
}

const variants = [
  ['maxresdefault', 'Maximum resolution'],
  ['sddefault', 'Standard definition'],
  ['hqdefault', 'High quality'],
  ['mqdefault', 'Medium quality'],
] as const;

type Dimensions = { width: number; height: number };

export default function YouTubeThumbnailDownloaderPage() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [video, setVideo] = useState<VideoInfo | null>(null);
  const [dimensions, setDimensions] = useState<Record<string, Dimensions | null>>({});
  const [saving, setSaving] = useState('');
  const ready = Object.values(dimensions).filter(Boolean).length;
  const checked = Object.keys(dimensions).length;

  const handleFetch = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (loading || saving) return;
    setVideo(null);
    setDimensions({});
    const id = extractYouTubeId(url);
    if (!id) {
      toast.error('Enter a valid YouTube video URL, Shorts link, or 11-character video ID.');
      return;
    }

    setLoading(true);
    let title = `YouTube Video (${id})`;
    let author = 'YouTube';

    try {
      const watchUrl = `https://www.youtube.com/watch?v=${id}`;
      const res = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(watchUrl)}&format=json`, { signal: AbortSignal.timeout(3500) });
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
    }
  };

  const handleSave = async (variant: string, imageUrl: string) => {
    if (!video || saving || !dimensions[variant]) return;
    setSaving(variant);
    try {
      const jpeg = await getThumbnailJpeg(imageUrl);
      triggerBrowserDownload(jpeg, `youtube-thumbnail-${video.id}-${variant}.jpg`);
    } catch {
      toast.error('Could not save this image. Open the preview or try another size.');
    } finally {
      setSaving('');
    }
  };

  return (
    <ToolLayout
      slug="/social/youtube-thumbnail-downloader"
      title="YouTube Thumbnail Downloader"
      subtitle="Paste a video or Shorts link to compare thumbnail sizes and download the original JPG."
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
              disabled={loading || !!saving}
              onChange={(e) => { setUrl(e.target.value); setVideo(null); setDimensions({}); }}
              placeholder="https://www.youtube.com/watch?v=..."
              className="flex-1 min-h-[46px] px-4 py-2.5 rounded-[12px] border border-[#cad9f0] bg-white text-sm text-[#142440] placeholder:text-[#566780] focus:border-[#205ded] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !!saving}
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
            <div className="p-4 rounded-xl bg-slate-50">
              <h2 className="font-semibold break-words">{video.title}</h2>
              <p className="text-sm text-slate-600">{video.author} · {video.id}</p>
              <p role="status" className="mt-2 text-sm">
                {checked < variants.length ? 'Checking available sizes…' : ready
                  ? `${ready} of ${variants.length} sizes available. Check the pixel dimensions before saving.`
                  : 'No thumbnails found. Check that the video is public and the ID is correct.'}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {variants.map(([key, label]) => {
                const imageUrl = `https://img.youtube.com/vi/${video.id}/${key}.jpg`;
                const size = dimensions[key];
                const record = (value: Dimensions | null) =>
                  setDimensions(prev => ({ ...prev, [key]: value }));
                return (
                  <div key={imageUrl} className="p-4 rounded-2xl border border-slate-200 space-y-3">
                    <h3 className="font-semibold">{label}</h3>
                    {size === null ? (
                      <p className="text-sm text-slate-500">Unavailable for this video.</p>
                    ) : (
                      <>
                        <div className="aspect-video bg-slate-50 rounded-lg overflow-hidden">
                          <img src={imageUrl} alt={video.title + ' — ' + label}
                            width={1280} height={720} className="object-contain w-full h-full"
                            referrerPolicy="no-referrer" onError={() => record(null)}
                            onLoad={({ currentTarget: img }) => {
                              // YouTube sometimes returns a tiny placeholder for a missing size.
                              const { naturalWidth: width, naturalHeight: height } = img;
                              record(width > 120 && height > 90 ? { width, height } : null);
                            }} />
                        </div>
                        <div className="flex flex-wrap justify-between gap-2 text-sm">
                          <span>{size ? `${size.width} × ${size.height} px` : 'Checking…'}</span>
                          {size && <a href={imageUrl} target="_blank" rel="noopener noreferrer" className="underline">Open original</a>}
                        </div>
                        <button type="button" className="fz-btn-primary w-full"
                          disabled={!size || !!saving} onClick={() => handleSave(key, imageUrl)}>
                          <Download className="w-4 h-4" aria-hidden="true" />
                          {saving === key ? 'Preparing JPG…' : 'Download JPG'}
                        </button>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="p-4 rounded-xl bg-slate-50 flex items-start gap-3 text-sm text-slate-600">
          <Info className="w-4 h-4 text-[#205ded] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-semibold text-[#142440]">How this thumbnail tool works</p>
            <p>
              A 1080p video can have a 1280 × 720 thumbnail. We show the dimensions of each image YouTube provides and save it without enlarging it. Use images you own or have permission to reuse.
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
