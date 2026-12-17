import Link from 'next/link';
import { ArrowRight, Plus } from 'lucide-react';
import { faqSchema, type FaqItem } from '@/lib/faq';

export function FaqStructuredData({ items }: { items: readonly FaqItem[] }) {
  if (!items.length) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(items)).replace(/</g, '\\u003c') }}
    />
  );
}

interface Props {
  items: readonly FaqItem[];
  heading?: string;
  className?: string;
}

export function FaqSection({ items, heading = 'Frequently asked questions', className = '' }: Props) {
  if (!items.length) return null;
  return (
    <section id="faq" aria-labelledby="faq-heading" className={'fz-faq ' + className}>
      <FaqStructuredData items={items} />
      <h2 id="faq-heading">{heading}</h2>
      {items.map(({ question, answer, related }, index) => (
        <details key={question} open={index === 0}>
          <summary>
            <span>{question}</span>
            <Plus size={18} aria-hidden="true" />
          </summary>
          <div>
            <p>{answer}</p>
            {related && (
              <Link href={related.href} prefetch={false} className="fz-more">
                {related.label} <ArrowRight size={15} aria-hidden="true" />
              </Link>
            )}
          </div>
        </details>
      ))}
    </section>
  );
}
