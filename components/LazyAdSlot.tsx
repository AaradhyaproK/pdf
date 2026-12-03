'use client';

import dynamic from 'next/dynamic';
import {
  ADSENSE_AD_LABEL,
  ADSENSE_SLOT_MAX_WIDTH,
  ADSENSE_SLOT_RESERVED_HEIGHT,
  hasAdUnit,
  type AdSlotProps,
} from '@/lib/lazy-ad-types';

const ClientAdSlot = dynamic(
  () => import('@/components/AdSlot').then((mod) => mod.AdSlot),
  { ssr: false }
);

/**
 * Defers AdSlot JS evaluation off the critical FCP/LCP chain via `{ ssr: false }`
 * while reserving the exact container dimensions up-front when an ad unit id is configured
 * (keeping CLS = 0) and shipping zero extra JS when no slot id is configured.
 */
export function LazyAdSlot(props: AdSlotProps) {
  const configured = Boolean(props.clientAdId?.trim()) || hasAdUnit(props.slotType);
  if (!configured) {
    return null;
  }

  const reservedHeight = ADSENSE_SLOT_RESERVED_HEIGHT[props.slotType];
  const maxWidth = ADSENSE_SLOT_MAX_WIDTH[props.slotType];

  return (
    <div
      className={`w-full mx-auto flex flex-col items-center ${props.className || ''}`}
      style={{ maxWidth: `${maxWidth}px`, minHeight: `${reservedHeight}px` }}
      aria-label={ADSENSE_AD_LABEL}
    >
      <ClientAdSlot {...props} />
    </div>
  );
}
