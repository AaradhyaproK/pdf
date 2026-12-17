import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  FileText,
  CheckCircle2,
} from 'lucide-react';

const FEATURED_GUIDES = [
  {
    slug: 'jpg-to-pdf-guide',
    title: 'How to Convert JPG to PDF Online Free Without Losing Sharpness',
    desc: 'Sort multi-page JPG, PNG, and HEIC phone scans onto clean A4 sheets with B&W contrast cleanup and 500KB/1MB size presets.',
    category: 'JPG to PDF',
    readTime: '4 min read',
    image: '/blog/jpg-to-pdf.webp',
    badge: 'Popular Tool',
    updatedDate: 'Technical Guide',
  },
  {
    slug: 'word-to-apple-pages-guide',
    title: 'How to Convert Word (.docx) to Apple Pages and .pages Back to Word',
    desc: 'Open Windows Word drafts cleanly inside Apple Pages via Rich Text (.rtf) and unpack .pages containers on Windows without iCloud.',
    category: 'Apple iWork',
    readTime: '4 min read',
    image: '/blog/pdf-to-word.webp',
    badge: 'Cross-Platform',
    updatedDate: 'Technical Guide',
  },
  {
    slug: 'passport-size-photo-maker-guide',
    title: 'Passport & Visa Photo Size Guide (US 2x2 in, UK/Schengen 35x45mm & 4x6 Print)',
    desc: 'Compare official international passport proportions, window lighting framing rules, and 100%-scale printable cut sheets.',
    category: 'Passport & Print',
    readTime: '5 min read',
    image: '/blog/passport-maker.webp',
    badge: '300 DPI Sheets',
    updatedDate: 'Technical Guide',
  },
];

const KNOWLEDGE_CLUSTERS = [
  {
    id: 'converters',
    title: 'Apple Office & Document Format Guides',
    description: 'Clean formatting instructions for moving Word, Excel, Pages, and Numbers files across Windows, Mac, and iPad.',
    icon: BookOpen,
    guides: [
      { slug: 'word-to-apple-pages-guide', title: 'Word (.docx) to Apple Pages RTF & .pages to Word Conversion Guide', readTime: '4 min' },
      { slug: 'jpg-to-pdf-guide', title: 'Convert Multiple JPG & HEIC Photos Into Compact A4 PDFs', readTime: '4 min' },
    ],
  },
  {
    id: 'print',
    title: 'Photo Sizing, Aspect Ratio & Print Scaling',
    description: 'Standard international passport/visa proportions and printer scale settings that prevent shrunk cutouts.',
    icon: FileText,
    guides: [
      { slug: 'passport-size-photo-maker-guide', title: 'Global Passport & Visa Photo Specs: US DS-160, UK, Schengen & 4x6 Print', readTime: '5 min' },
      { slug: 'jpg-to-pdf-guide', title: 'Optimizing Phone Document Scans With B&W Contrast Filters', readTime: '4 min' },
    ],
  },
];

export function HomepageKnowledgeHub() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-b border-[#e6e3dd] pb-6">
          <div className="space-y-2.5">
            <span className="fz-eyebrow block">Practical Documentation</span>
            <h2 className="fz-display text-2xl sm:text-4xl text-[#242322] leading-[1.15]">
              JPG to PDF, Apple iWork &amp; Print Guides
            </h2>
            <p className="text-sm sm:text-base text-[#474542] max-w-2xl leading-relaxed">
              Short technical notes explaining quality vs kilobyte sizing, cross-platform Word/Pages workflows, and passport cut-sheet printing.
            </p>
          </div>

          <Link href="/blog" className="fz-btn-primary shrink-0">
            <span>View All {FEATURED_GUIDES.length} Guides</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {FEATURED_GUIDES.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group rounded-[14px] bg-white border border-[#e6e3dd] hover:border-[#242322] overflow-hidden flex flex-col justify-between transition-all shadow-2xs"
            >
              <div>
                <div className="aspect-[16/9] bg-[#f5f4f1] overflow-hidden border-b border-[#e6e3dd]">
                  <img
                    src={post.image}
                    alt={post.title}
                    width={800}
                    height={450}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-4 sm:p-5 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#5c5955]">
                    <span className="text-[#b8322c] font-semibold uppercase">{post.category}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-base font-semibold text-[#242322] group-hover:underline leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs text-[#474542] leading-relaxed line-clamp-3">{post.desc}</p>
                </div>
              </div>
              <div className="px-4 sm:px-5 py-3 bg-[#faf9f7] border-t border-[#e6e3dd] flex items-center justify-between text-xs font-medium text-[#242322]">
                <span className="flex items-center gap-1.5 text-[#5c5955]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#15803d]" aria-hidden="true" />
                  {post.badge}
                </span>
                <span className="group-hover:translate-x-0.5 transition-transform">Read →</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 pt-2">
          {KNOWLEDGE_CLUSTERS.map((cluster) => {
            const Icon = cluster.icon;
            return (
              <div
                key={cluster.id}
                className="p-5 sm:p-6 rounded-[14px] bg-[#faf9f7] border border-[#e6e3dd] flex flex-col justify-between gap-4"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-9 h-9 rounded-[8px] bg-white border border-[#e6e3dd] flex items-center justify-center text-[#242322]">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-[5px] bg-white border border-[#e6e3dd] text-[#474542]">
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
                        <Link
                          href={`/blog/${guide.slug}`}
                          className="text-xs sm:text-sm font-medium text-[#242322] hover:underline flex items-center justify-between gap-2"
                        >
                          <span>{guide.title}</span>
                          <span className="text-[11px] text-[#5c5955] shrink-0">{guide.readTime}</span>
                        </Link>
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
    </section>
  );
}
