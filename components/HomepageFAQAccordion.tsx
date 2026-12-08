'use client';

import { useState } from 'react';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';

export interface FAQItem {
  q: string;
  a: string;
}

export function HomepageFAQAccordion({ faqs }: { faqs: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 mb-8 sm:mb-16">
      <div className="p-4 sm:p-10 bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl space-y-4 sm:space-y-6 shadow-2xs">
        <div className="flex items-center gap-3 pb-3 sm:pb-4 border-b border-slate-100">
          <div className="p-2 sm:p-3 rounded-2xl bg-rose-50 text-rose-600 border border-rose-100 shrink-0">
            <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg sm:text-2xl font-black text-slate-900 leading-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-[11px] sm:text-xs text-slate-600 font-medium">
              Everything you need to know about FileZenith browser-local processing, privacy, and limits.
            </p>
          </div>
        </div>

        <div className="space-y-2.5 sm:space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className={`fz-faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                  className="fz-faq-btn"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className={`text-xs sm:text-sm font-black shrink-0 ${isOpen ? 'text-rose-700' : 'text-slate-600'}`}>
                      Q{idx + 1}.
                    </span>
                    <span className="text-xs sm:text-base font-extrabold text-slate-900 leading-snug text-left">{faq.q}</span>
                  </div>
                  <div className={`p-1.5 rounded-full shrink-0 transition-transform ${
                    isOpen ? 'rotate-180 bg-rose-100 text-rose-700' : 'bg-slate-200/70 text-slate-600'
                  }`}>
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  </div>
                </button>

                <div className={`fz-faq-body ${isOpen ? 'block' : 'hidden'}`} aria-hidden={!isOpen}>
                  <div className="fz-faq-line">{faq.a}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
