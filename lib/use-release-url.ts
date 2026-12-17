'use client';

import { useEffect } from 'react';

// A replaced result should not retain its entire file until the tab closes.
export function useReleaseUrl(url: string | null) {
  useEffect(() => () => {
    if (url?.startsWith('blob:')) URL.revokeObjectURL(url);
  }, [url]);
}
