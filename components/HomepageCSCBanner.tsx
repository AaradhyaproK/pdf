import Link from 'next/link';
import {
  Printer,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  FileCheck,
  Stamp,
  GraduationCap,
  CreditCard,
  UserCheck,
} from 'lucide-react';

export function HomepageCSCBanner() {
  const QUICK_TOOLS = [
    {
      name: 'Aadhaar Card Print (A4 & PVC)',
      slug: '/tools/aadhaar-card-print',
      badge: 'A4 & PVC',
      icon: Printer,
    },
    {
      name: 'PAN Card Photo 213x213',
      slug: '/tools/pan-card-photo-resizer',
      badge: 'NSDL / UTI',
      icon: UserCheck,
    },
    {
      name: 'Combine Marksheets (<500KB)',
      slug: '/pdf/combine-marksheets',
      badge: '<500KB',
      icon: GraduationCap,
    },
    {
      name: 'Signature Resizer 10-20KB',
      slug: '/tools/signature-resizer-10-to-20kb',
      badge: '10-20KB',
      icon: Stamp,
    },
    {
      name: 'Photo Name & Date Stamp',
      slug: '/tools/photo-name-date-generator',
      badge: 'DOP Stamp',
      icon: UserCheck,
    },
    {
      name: 'Free Invoice & Rent Receipt',
      slug: '/utility/invoice-generator',
      badge: 'HRA / Bill',
      icon: FileCheck,
    },
  ];

  return (
    <section
      aria-label="CSC & Cyber Cafe Fast Toolkit Spotlight"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
    >
      <div className="rounded-[16px] bg-[#faf9f7] border border-[#e6e3dd] p-6 sm:p-10 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="fz-eyebrow">CSC VLE &amp; Cyber Cafe Suite</span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] text-[11px] font-medium bg-white text-[#242322] border border-[#e6e3dd]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                100% Private In-Browser
              </span>
            </div>

            <h2 className="fz-display text-2xl sm:text-4xl text-[#242322] leading-[1.15]">
              Fast Daily Toolkit for CSC Centers, Jan Seva Kendras &amp; Cyber Cafes
            </h2>

            <p className="text-sm sm:text-base text-[#474542] leading-relaxed">
              Crop e-Aadhaar for 1-click A4 &amp; PVC card printing, resize PAN photos to exact 213×213 px, merge customer marksheets strictly under 500KB, and clean signatures to 10–20KB without Photoshop.
            </p>
          </div>

          <div className="shrink-0 flex sm:flex-col items-center sm:items-end justify-between gap-2">
            <Link
              href="/csc-cyber-cafe-tools"
              className="fz-btn-primary w-full sm:w-auto"
            >
              <span>Open CSC &amp; Cafe Hub</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <span className="text-xs text-[#5c5955] font-medium text-right">
              12+ Pre-Calibrated Sarkari Presets
            </span>
          </div>
        </div>

        {/* Quick-Access White Hairline Product Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
          {QUICK_TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link key={tool.slug} href={tool.slug} prefetch={false} className="group/item fz-csc-tile">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-[6px] bg-[#faf9f7] border border-[#e6e3dd] text-[#242322] flex items-center justify-center group-hover/item:bg-[#242322] group-hover/item:text-white transition-colors shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-[6px] bg-[#faf9f7] text-[#474542] border border-[#e6e3dd]">
                    {tool.badge}
                  </span>
                </div>
                <h3 className="text-[13px] font-semibold text-[#242322] line-clamp-2 leading-snug">
                  {tool.name}
                </h3>
              </Link>
            );
          })}
        </div>

        {/* Trust Guarantee Highlights */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#e6e3dd] text-xs font-medium text-[#474542]">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0" aria-hidden="true" />
            <span>Zero Customer Data Stored or Uploaded</span>
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0" aria-hidden="true" />
            <span>Instant Local Canvas (No Photoshop Action Needed)</span>
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0" aria-hidden="true" />
            <span>100% Free for Shop Owners &amp; Students</span>
          </span>
        </div>
      </div>
    </section>
  );
}

