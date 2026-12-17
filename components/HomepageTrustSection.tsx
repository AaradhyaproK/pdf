import Link from 'next/link';
import { ShieldCheck, ArrowRight } from 'lucide-react';

export function HomepageTrustSection() {
  return (
    <section className="fz-wrap fz-trust">
      <ShieldCheck aria-hidden="true" size={34} />
      <div>
        <h2>Where do your files go?</h2>
        <p>PDF and image tools work on your device. Some features need an internet connection, like loading OCR language files or fetching a webpage.</p>
      </div>
      <Link href="/data-processing" prefetch={false} className="fz-more">
        How we handle files <ArrowRight size={16} />
      </Link>
    </section>
  );
}
