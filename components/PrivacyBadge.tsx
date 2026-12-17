'use client';

import { ShieldCheck } from 'lucide-react';

export function PrivacyBadge() {
  return (
    <div
      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f5f4f1] border border-[#e6e3dd] text-[#242322] text-xs font-medium shrink-0 select-none"
      title="Processed in your browser without file server uploads or account signup"
    >
      <ShieldCheck className="w-3.5 h-3.5 text-[#15803d] shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">Browser-Local &bull; No Login</span>
      <span className="sm:hidden">Browser-Local</span>
    </div>
  );
}
