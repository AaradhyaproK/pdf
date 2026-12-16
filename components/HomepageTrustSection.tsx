import Link from 'next/link';
import { ShieldCheck, Zap, Cpu, Globe, Star, Lock, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

export function HomepageTrustSection() {
  const trustFeatures = [
    {
      icon: ShieldCheck,
      title: 'Client-Side Privacy',
      badge: 'Local Processing',
      badgeColor: 'bg-[#f5f4f1] text-[#242322] border-[#e6e3dd]',
      iconBg: 'bg-[#f5f4f1] text-[#242322] border-[#e6e3dd]',
      accentBorder: 'border-[#e6e3dd]',
      desc: 'Documents and images are processed directly inside your browser memory via WebAssembly. Files never touch remote servers.',
    },
    {
      icon: Zap,
      title: 'Instant Browser Speed',
      badge: 'Instant Processing',
      badgeColor: 'bg-[#fdf2f2] text-[#b8322c] border-[#f5d0ce]',
      iconBg: 'bg-[#fdf2f2] text-[#b8322c] border-[#f5d0ce]',
      accentBorder: 'border-[#e6e3dd]',
      desc: 'No cloud server queueing or upload bottlenecks. Documents process directly on your device CPU without waiting in server queues.',
    },
    {
      icon: Cpu,
      title: 'Browser-Native Technology',
      badge: 'WebAssembly Engine',
      badgeColor: 'bg-[#f5f4f1] text-[#242322] border-[#e6e3dd]',
      iconBg: 'bg-[#f5f4f1] text-[#242322] border-[#e6e3dd]',
      accentBorder: 'border-[#e6e3dd]',
      desc: 'Engineered for complete document protection. Processing executes directly on your local hardware without external server bottlenecks.',
    },
    {
      icon: Globe,
      title: 'Cross-Platform App',
      badge: '100% Mobile Ready',
      badgeColor: 'bg-[#f5f4f1] text-[#242322] border-[#e6e3dd]',
      iconBg: 'bg-[#f5f4f1] text-[#242322] border-[#e6e3dd]',
      accentBorder: 'border-[#e6e3dd]',
      desc: 'Works seamlessly on iPhone, Android, Mac, Windows, and Linux devices. No app store installation or subscription required.',
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8 sm:space-y-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="fz-eyebrow block">Client-Side Security Architecture</span>
        <h2 className="fz-display text-3xl sm:text-5xl text-[#242322] leading-[1.1]">
          Why You Can Trust FileZenith
        </h2>
        <p className="text-sm sm:text-base text-[#474542] leading-relaxed">
          Traditional cloud PDF tools upload your sensitive documents to remote servers. FileZenith processes your files directly on your local device.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/security"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#242322] underline underline-offset-4 decoration-[#d6d2ca] hover:decoration-[#242322]"
          >
            <span>Learn about secure in-browser processing</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <span className="hidden sm:inline text-[#e6e3dd]">•</span>
          <a
            href="https://www.producthunt.com/products/filezenith/reviews/new?utm_source=badge-product_review&utm_medium=badge&utm_source=badge-filezenith"
            target="_blank"
            rel="noopener noreferrer"
            className="fz-btn-secondary !min-h-[36px] !py-1.5 !px-3.5 !text-xs"
          >
            <span>Review on Product Hunt</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* 4-Up Clean White Feature Cards on Warm Canvas */}
      <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-1 px-1 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 sm:overflow-visible sm:pb-0 no-scrollbar">
        {trustFeatures.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="fz-tcard bg-white border-[#e6e3dd]">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-[8px] bg-[#faf9f7] border border-[#e6e3dd] text-[#242322] flex items-center justify-center">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.04em] px-2.5 py-0.5 rounded-[6px] bg-[#faf9f7] border border-[#e6e3dd] text-[#474542]">
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[#242322] leading-snug">{item.title}</h3>
                <p className="text-sm text-[#5c5955] leading-relaxed">{item.desc}</p>
              </div>

              <div className="pt-3 border-t border-[#e6e3dd] flex items-center text-xs font-medium text-[#474542] gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#15803d]" aria-hidden="true" />
                <span>100% Free &amp; Unlimited</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Crisp Hairline Trust Metrics Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div className="fz-tmet">
          <span className="fz-display text-2xl sm:text-3xl text-[#242322] block">100+ Tools</span>
          <span className="text-xs text-[#474542] font-medium flex items-center justify-center gap-1 mt-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#15803d]" aria-hidden="true" /> PDF, Image &amp; Utility
          </span>
        </div>

        <div className="fz-tmet">
          <span className="fz-display text-2xl sm:text-3xl text-[#242322] block">Private</span>
          <span className="text-xs text-[#474542] font-medium flex items-center justify-center gap-1 mt-1">
            <Lock className="w-3.5 h-3.5 text-[#242322]" aria-hidden="true" /> In-Browser Compute
          </span>
        </div>

        <div className="fz-tmet">
          <span className="fz-display text-2xl sm:text-3xl text-[#242322] block">100% Free</span>
          <span className="text-xs text-[#474542] font-medium mt-1 block">No Fees or Watermarks</span>
        </div>

        <div className="fz-tmet">
          <span className="fz-display text-2xl sm:text-3xl text-[#242322] block">Offline Ready</span>
          <span className="text-xs text-[#474542] font-medium mt-1 block">Mobile PWA Support</span>
        </div>
      </div>
    </section>
  );
}
