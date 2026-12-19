'use client';

import { useState } from 'react';

const steps = {
  cuet: [
    'Check the latest 2027 notice and application link on NTA.',
    'Match my name and date of birth against my Class 10 record.',
    'Check my identity details and applicable certificates.',
    'Keep readable originals of my photo and signature.',
    'Compare final copies with the 2027 upload rules once published.',
  ],
  rrb: [
    'Find the new Level-1 CEN on an official regional RRB site.',
    'Read the new notice’s photo, signature and document instructions.',
    'Keep a clear copy of my own signature.',
    'Use the portal camera if the notice asks for a live photo.',
    'Check the final file sizes before submitting.',
  ],
} as const;

export function PrepChecklist({ kind }: { kind: keyof typeof steps }) {
  const [checked, setChecked] = useState<Set<number>>(() => new Set());
  const items = steps[kind];
  return (
    <fieldset className="my-6 space-y-2 rounded-xl border border-slate-200 p-4 text-sm">
      <legend className="px-2 font-semibold">My preparation checklist</legend>
      {items.map((item, index) => (
        <label key={item} className="flex min-h-10 cursor-pointer items-center gap-3">
          <input type="checkbox" className="h-4 w-4 shrink-0 accent-blue-700" checked={checked.has(index)}
            onChange={event => {
              const value = event.target.checked;
              setChecked(previous => {
                const next = new Set(previous);
                if (value) next.add(index); else next.delete(index);
                return next;
              });
            }} />
          <span>{item}</span>
        </label>
      ))}
      <p className="text-slate-600" aria-live="polite">{checked.size} of {items.length} checked · This list resets when you leave the page.</p>
    </fieldset>
  );
}
