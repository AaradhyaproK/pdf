import Link from 'next/link';
import { ArrowRight, Printer, FileImage, ScanFace, FileText } from 'lucide-react';

const guides = [
  { slug: 'cuet-pg-2027-documents-checklist', title: 'Get your CUET PG 2027 application files ready', icon: FileText, category: 'Application files', color: 'bg-blue-50 text-blue-600' },
  { slug: 'rrb-group-d-application-documents', title: 'Check your RRB Group D photo and signature steps', icon: ScanFace, category: 'Application files', color: 'bg-emerald-50 text-emerald-600' },
  { slug: 'print-mixed-page-sizes-pdf', title: 'Print mixed PDF page sizes without clipping', icon: Printer, category: 'Printing', color: 'bg-blue-50 text-blue-600' },
  { slug: 'jpg-to-pdf-guide', title: 'Combine photos into a sharp, readable PDF', icon: FileImage, category: 'Photos', color: 'bg-orange-50 text-orange-600' },
  { slug: 'word-to-apple-pages-guide', title: 'Move documents between Word and Apple Pages', icon: FileText, category: 'Office', color: 'bg-violet-50 text-violet-600' },
  { slug: 'passport-size-photo-maker-guide', title: 'Choose the right passport photo size for printing', icon: ScanFace, category: 'Photo ID', color: 'bg-emerald-50 text-emerald-600' },
];

export function HomepageKnowledgeHub() {
  return (
    <section className="fz-wrap fz-guides">
      <div className="flex items-center justify-between gap-3 mb-5">
        <h2>File guides</h2>
        <Link href="/blog" prefetch={false} className="fz-more">All guides <ArrowRight size={16} /></Link>
      </div>
      <div className="fz-grid">
        {guides.map(({ slug, title, icon: Icon, category, color }) => (
          <Link key={slug} href={'/blog/' + slug} prefetch={false} className="fz-guide">
            <span className={color}><Icon size={16} /> {category}</span>
            <h3>{title}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
