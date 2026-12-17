import Link from 'next/link';
import {
  ArrowRight,
  GraduationCap,
  FileText,
  CheckCircle2,
} from 'lucide-react';

const FEATURED_GUIDES = [
  {
    slug: 'aadhaar-card-print-size-guide',
    title: 'Aadhaar Card PVC & Paper Print Size Guide (85.6 × 54 mm)',
    desc: 'Exact CR80 card dimensions, 100% browser scale settings, and lamination pouch sizes for e-Aadhaar printouts.',
    category: 'Identity Print',
    readTime: '7 min read',
    image: '/blog/aadhaar-card-print-guide.webp',
    badge: 'Print Specs',
    updatedDate: 'Portal Reference',
  },
  {
    slug: 'pan-card-photo-and-signature-size-guidelines-2026',
    title: 'PAN Card Photo & Signature Size Guidelines (NSDL & UTIITSL)',
    desc: 'Exact 213×213 px @ 300 DPI photo specs, 444×205 px signature limits, and PDF upload requirements under 300KB.',
    category: 'PAN Card',
    readTime: '6 min read',
    image: '/blog/pan-card-guide.webp',
    badge: '213×213 px',
    updatedDate: 'Portal Reference',
  },
  {
    slug: 'ssc-gd-constable-photo-signature-resizer-guide-2026',
    title: 'SSC GD, CGL & CHSL Photo and Signature Guidelines',
    desc: 'Live webcam capture notes vs uploaded 3.5×4.5 cm (20–50KB) photos and 10–20KB white-paper signature rules.',
    category: 'Govt Exams',
    readTime: '7 min read',
    image: '/blog/ssc-gd-constable-photo-guide.webp',
    badge: 'SSC Specs',
    updatedDate: 'Portal Reference',
  },
  {
    slug: 'passport-size-photo-maker-guide',
    title: 'Passport Photo Dimensions & Print Grid Guide (India, US, Schengen)',
    desc: 'Standard 3.5×4.5 cm vs 2×2 inch (600×600 px) cropping rules and 4×6" sheet printing.',
    category: 'Passport Specs',
    readTime: '6 min read',
    image: '/blog/passport-maker.webp',
    badge: '300 DPI',
    updatedDate: 'Portal Reference',
  },
];

const KNOWLEDGE_CLUSTERS = [
  {
    id: 'exams',
    title: 'Government Exam Photo & Signature Guides',
    description: 'Dimensions, minimum/maximum kilobyte ceilings, and common rejection causes for SSC, Railways, banking, and NTA forms.',
    icon: GraduationCap,
    guides: [
      { slug: 'ssc-gd-constable-photo-signature-resizer-guide-2026', title: 'SSC GD Constable & CGL Photo / Signature Requirements', readTime: '7 min' },
      { slug: 'rrb-ntpc-photo-signature-guidelines-2026', title: 'RRB NTPC, ALP & Group D Photo, Signature & 30KB Floor Rules', readTime: '7 min' },
      { slug: 'ibps-sbi-po-photo-signature-guidelines', title: 'IBPS & SBI PO/Clerk Photo, Signature & Handwritten Declaration', readTime: '6 min' },
      { slug: 'jee-main-cuet-photo-signature-requirements', title: 'NTA JEE Main & CUET Photo (80% Face Coverage) & Signature Specs', readTime: '6 min' },
    ],
  },
  {
    id: 'identity',
    title: 'Aadhaar, PAN Card & Passport Print Guides',
    description: 'Physical millimeter dimensions, e-Aadhaar masking for offline KYC, and NSDL/UTIITSL JPEG DPI rules.',
    icon: FileText,
    guides: [
      { slug: 'aadhaar-card-print-size-guide', title: 'Aadhaar Card Print Size Guide (85.6 × 53.98 mm PVC & A4)', readTime: '7 min' },
      { slug: 'how-to-mask-aadhaar-card-online-offline-protect-privacy', title: 'How to Mask First 8 Digits of Aadhaar Before Offline KYC Sharing', readTime: '6 min' },
      { slug: 'pan-card-photo-and-signature-size-guidelines-2026', title: 'PAN Card Photo (213×213 px) & Signature Guidelines', readTime: '6 min' },
      { slug: 'passport-size-photo-maker-guide', title: 'Passport Size Photo Maker Guide: US Visa, Schengen & India', readTime: '6 min' },
    ],
  },
];

const TOTAL_GUIDES_COUNT = KNOWLEDGE_CLUSTERS.reduce((acc, c) => acc + c.guides.length, 0);

export function HomepageKnowledgeHub() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-b border-[#e6e3dd] pb-6">
          <div className="space-y-2.5">
            <span className="fz-eyebrow block">Portal Documentation &amp; Specs</span>
            <h2 className="fz-display text-2xl sm:text-4xl text-[#242322] leading-[1.15]">
              Exam Photo, Aadhaar &amp; PAN Guides
            </h2>
            <p className="text-sm sm:text-base text-[#474542] max-w-2xl leading-relaxed">
              Practical formatting notes covering exact pixel dimensions, kilobyte boundaries, print scaling, and portal rejection fixes.
            </p>
          </div>

          <Link href="/blog" className="fz-btn-primary shrink-0">
            <span>View All {TOTAL_GUIDES_COUNT} Guides</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.06em] text-[#5c5955]">
              Featured Guides
            </h3>
            <span className="text-xs font-medium text-[#5c5955]">
              {TOTAL_GUIDES_COUNT} Focused Guides Available
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURED_GUIDES.map((post) => (
              <article key={post.slug} className="fz-kh-card group">
                <div className="relative h-40 w-full bg-[#faf9f7] overflow-hidden border-b border-[#e6e3dd]">
                  <img
                    src={post.image}
                    alt={post.title}
                    width={600}
                    height={338}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                  />
                  <div className="absolute top-2.5 left-2.5">
                    <span className="text-[11px] font-mono bg-[#1e1d1c] text-white px-2.5 py-0.5 rounded-[5px]">
                      {post.badge}
                    </span>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-medium text-[#474542]">
                      <span className="text-[#b8322c] font-mono text-[11px] uppercase">{post.category}</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h4 className="text-sm font-semibold text-[#242322] group-hover:underline leading-snug line-clamp-2">
                      <a href={`/blog/${post.slug}`}>{post.title}</a>
                    </h4>

                    <p className="text-xs text-[#474542] leading-relaxed line-clamp-2">
                      {post.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#e6e3dd] flex items-center justify-between text-xs">
                    <span className="text-[#5c5955]">{post.updatedDate}</span>
                    <a
                      href={`/blog/${post.slug}`}
                      className="font-semibold text-[#242322] hover:underline"
                    >
                      Read →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="pt-4 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="fz-display text-lg sm:text-xl text-[#242322]">
                Browse All Guides by Topic
              </h3>
              <p className="text-xs sm:text-sm text-[#474542]">
                Direct access to all {TOTAL_GUIDES_COUNT} specification guides across competitive exams and identity printing.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] bg-white text-[#242322] border border-[#e6e3dd] text-xs font-medium w-fit">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#15803d]" aria-hidden="true" />
              Verify Latest Official Notice Before Upload
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {KNOWLEDGE_CLUSTERS.map((cluster) => {
              const Icon = cluster.icon;
              return (
                <div key={cluster.id} className="fz-kh-cluster">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="p-2 rounded-[8px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322]">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-[5px] bg-[#f5f4f1] border border-[#e6e3dd] text-[#474542]">
                        {cluster.guides.length} Guides
                      </span>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-[#242322] leading-snug">{cluster.title}</h4>
                      <p className="text-xs text-[#474542] leading-relaxed mt-1">{cluster.description}</p>
                    </div>

                    <ul className="space-y-2 pt-2 border-t border-[#e6e3dd]">
                      {cluster.guides.map((guide) => (
                        <li key={guide.slug}>
                          <a href={`/blog/${guide.slug}`}>{guide.title}</a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-[#e6e3dd]">
                    <Link
                      prefetch={false}
                      href="/blog"
                      className="text-xs font-semibold text-[#242322] hover:underline flex items-center justify-between"
                    >
                      <span>Open Guides Index</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
