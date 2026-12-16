'use client';

import { useState } from 'react';
import { ToolLayout } from '@/components/ToolLayout';
import { parseSocialMediaURL } from '@/lib/social-engine';
import { toast } from 'sonner';
import { triggerBrowserDownload } from '@/lib/download-helper';
import { Video, Download, Image as ImageIcon, Copy, Check, Sparkles } from 'lucide-react';

export default function YouTubeThumbnailDownloaderPage() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [videoId, setVideoId] = useState<string | null>(null);

  const handleFetch = async () => {
    if (!url.trim()) {
      toast.error('Please enter a YouTube video URL.');
      return;
    }
    setLoading(true);
    try {
      const data = await parseSocialMediaURL(url);
      if (data.videoId) {
        setVideoId(data.videoId);
        toast.success('Extracted YouTube cover thumbnail!');
      } else {
        toast.error('Could not extract YouTube video ID from URL.');
      }
    } catch {
      toast.error('Failed to parse YouTube URL.');
    } finally {
      setLoading(false);
    }
  };

  const downloadThumbnail = (imgUrl: string, filename: string) => {
    const proxyUrl = `/api/download-image?url=${encodeURIComponent(imgUrl)}&filename=${encodeURIComponent(filename)}`;
    triggerBrowserDownload(proxyUrl, filename);
    toast.success('Saving cover image...');
  };

  return (
    <ToolLayout
      slug="/social/youtube-thumbnail-downloader"
      title="YouTube Thumbnail Downloader & Photo Download (Full HD 1080p)"
      subtitle="Download YouTube video cover photos and thumbnails in 1080p Full HD MaxRes, 640p HD, and 480p HQ. 100% free with instant one-click save."
      badgeText="1080p Full HD Downloader"
    >
      <div className="space-y-6 text-[#242322]">
        <div className="bg-white p-5 sm:p-6 rounded-[14px] border border-[#e6e3dd] shadow-md space-y-4">
          <label className="block text-xs font-black uppercase text-[#474542]">Paste YouTube Video or Shorts URL</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ"
              className="flex-1 p-3.5 rounded-[12px] border border-[#d6d2ca] bg-[#faf9f7] font-bold text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
            />
            <button
              onClick={handleFetch}
              disabled={loading}
              className="px-6 py-3.5 rounded-[12px] bg-rose-600 hover:bg-rose-500 text-white font-black text-xs flex items-center justify-center gap-2 shadow-md transition shrink-0"
            >
              <Video className="w-4 h-4" /> {loading ? 'Fetching...' : 'Get Thumbnails'}
            </button>
          </div>
        </div>

        {/* Thumbnail Preview Grid */}
        {videoId && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 1080p MaxRes */}
            <div className="bg-white p-5 rounded-[14px] border border-[#e6e3dd] shadow-md space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-black uppercase text-[#242322]">1080p Full HD (MaxRes)</span>
                <span className="px-2.5 py-1 bg-rose-100 text-rose-800 text-xs font-extrabold rounded-full">Max Quality</span>
              </div>
              <img
                src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
                alt="1080p YouTube Thumbnail"
                className="w-full h-auto rounded-[12px] object-cover border border-[#e6e3dd] shadow-sm"
              />
              <button
                onClick={() => downloadThumbnail(`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`, `yt-thumbnail-1080p-${videoId}.jpg`)}
                className="w-full py-3 rounded-[12px] bg-rose-600 hover:bg-rose-500 text-white font-black text-xs flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Download className="w-4 h-4" /> Save 1080p HD Cover
              </button>
            </div>

            {/* 640p Standard HD */}
            <div className="bg-white p-5 rounded-[14px] border border-[#e6e3dd] shadow-md space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-black uppercase text-[#242322]">640p Standard HD</span>
                <span className="px-2.5 py-1 bg-[#f5f4f1] text-[#242322] text-xs font-extrabold rounded-full">Standard</span>
              </div>
              <img
                src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
                alt="640p YouTube Thumbnail"
                className="w-full h-auto rounded-[12px] object-cover border border-[#e6e3dd] shadow-sm"
              />
              <button
                onClick={() => downloadThumbnail(`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`, `yt-thumbnail-640p-${videoId}.jpg`)}
                className="w-full py-3 rounded-[12px] bg-[#1e1d1c] hover:bg-[#141413] text-white font-black text-xs flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Download className="w-4 h-4" /> Save 640p Cover
              </button>
            </div>
          </div>
        )}

        {/* Trademark Disclaimer & Usage Policy */}
        <div className="p-4 rounded-[12px] bg-[#f5f4f1] border border-[#e6e3dd] text-[11px] text-[#5c5955] leading-relaxed space-y-1">
          <p className="font-bold text-[#474542]">Trademark &amp; Fair Use Disclaimer</p>
          <p>
            YouTube is a registered trademark of Google LLC. FileZenith is an independent online utility and is not affiliated with, endorsed by, or sponsored by YouTube or Google LLC. This tool accesses public video thumbnail covers via standard public image URLs for preview and design reference only.
          </p>
        </div>
      </div>
    </ToolLayout>
  );
}
