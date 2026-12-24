'use client';

import { FaqSection } from '@/components/FaqSection';
import type { ToolSEO } from '@/lib/seo-config';
import type { ToolDeepDive } from '@/lib/tool-deep-dives';
import { useToolSeoPayload, type ToolSeoPayload } from './ToolSeoContext';
import { BookOpen } from 'lucide-react';

export interface SEOContentProps {
  slug: string;
  payload?: ToolSeoPayload | null;
}

function ToolDeepDiveEditorial({ deepDive }: { deepDive: ToolDeepDive | null }) {

  if (deepDive) {
    return (
      <section className="bg-white border border-[#dfe6f1] rounded-[14px] p-6 sm:p-8 space-y-6 text-[#40526e]">
        <div className="border-b border-[#dfe6f1] pb-4 space-y-1">
          <div className="flex items-center gap-2 fz-eyebrow">
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>{deepDive.badge}</span>
          </div>
          <h2 className="fz-display text-xl sm:text-2xl text-[#142440] leading-snug">
            {deepDive.heading}
          </h2>
          <p className="text-xs sm:text-sm text-[#566780] leading-relaxed">
            {deepDive.subheading}
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed">
          {deepDive.sections.map((sec, sIdx) => (
            <div key={sIdx} className="space-y-2.5">
              <h3 className="text-base font-semibold text-[#142440] flex items-center gap-2">
                <span className="w-6 h-6 rounded-[6px] bg-[#205ded] text-white font-semibold text-xs flex items-center justify-center shrink-0">
                  {sIdx + 1}
                </span>
                <span>{sec.title.replace(/^\d+[\.\)]\s*/, '')}</span>
              </h3>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-[#40526e] leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-1.5 text-[#40526e]">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="leading-relaxed">
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              {sec.table && (
                <div className="overflow-x-auto my-3 rounded-[12px] border border-[#dfe6f1]">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="bg-[#eff4fb] text-[#142440] border-b border-[#dfe6f1]">
                        {sec.table.headers.map((h, hIdx) => (
                          <th key={hIdx} className="p-3 font-semibold text-xs">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dfe6f1]">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-[#f7f9fd]'}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="p-3 text-[#40526e] leading-normal">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    );
  }

  return null;
}

export function SEOContent({ slug, payload: explicitPayload }: SEOContentProps) {
  const contextPayload = useToolSeoPayload();
  const payload = explicitPayload || contextPayload;

  if (!payload?.tool) return null;

  const tool: ToolSEO = payload.tool;
  const schemas = payload.schemas;
  const deepDive = payload.deepDive;

  const cleanTitle = tool.title;

  return (
    <div className="w-full space-y-8 mt-8 pt-8 border-t border-[#dfe6f1] text-[#40526e]">
      {/* Inject Structured Data JSON-LD Schemas */}
      {schemas.map((schema, idx) => (
        <script
          key={idx}
          id={`json-ld-${slug.replace(/\//g, '-')}-${idx}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />
      ))}

      {/* Tool Overview Card */}
      <section className="space-y-3 bg-[#eff4fb] border border-[#dfe6f1] rounded-[14px] p-6 sm:p-8">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-[8px] bg-white text-[#142440] border border-[#dfe6f1] shrink-0">
            <BookOpen className="w-4 h-4 text-[#142440]" aria-hidden="true" />
          </div>
          <h2 className="fz-display text-lg sm:text-2xl text-[#142440]">
            About {cleanTitle}
          </h2>
        </div>
        <p className="text-sm text-[#374151] leading-relaxed">
          {tool.description}
        </p>
      </section>

      {/* How-To Step-by-Step Guide */}
      <section className="space-y-4">
        <div className="text-center max-w-2xl mx-auto space-y-1.5">
          <h2 className="fz-display text-xl sm:text-2xl text-[#142440]">
            How to Use {cleanTitle}
          </h2>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {tool.howToSteps.map((step, idx) => (
            <div
              key={idx}
              className="relative bg-[#eff4fb] border border-[#dfe6f1] rounded-[14px] p-5 sm:p-6 space-y-3 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <div className="px-3 py-1 rounded-[6px] bg-[#205ded] text-white font-semibold text-xs">
                  Step {idx + 1}
                </div>
              </div>
              <div className="space-y-1">
                <h3 className="text-sm sm:text-base font-semibold text-[#142440]">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#374151] leading-relaxed">
                  {step.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FaqSection items={tool.faqs} />

      {/* Comprehensive In-Depth Editorial Guide */}
      <ToolDeepDiveEditorial deepDive={deepDive} />
    </div>
  );
}
