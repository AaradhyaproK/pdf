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
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div className="space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-[#e6e3dd]">
          <div className="p-2.5 rounded-[8px] bg-white text-[#242322] border border-[#e6e3dd] shrink-0">
            <HelpCircle className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <span className="fz-eyebrow block mb-1">Documentation FAQ</span>
            <h2 className="fz-display text-2xl sm:text-3xl text-[#242322] leading-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-[#5c5955]">
              Everything you need to know about FileZenith browser-local processing, privacy, and limits.
            </p>
          </div>
        </div>

        <div className="space-y-3">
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
                    <span className={`text-xs font-mono shrink-0 ${isOpen ? 'text-[#b8322c]' : 'text-[#5c5955]'}`}>
                      0{idx + 1}.
                    </span>
                    <span className="text-sm sm:text-base font-medium text-[#242322] leading-snug text-left">{faq.q}</span>
                  </div>
                  <div className={`p-1.5 rounded-full shrink-0 transition-transform ${
                    isOpen ? 'rotate-180 bg-[#242322] text-white' : 'bg-[#faf9f7] text-[#242322]'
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
