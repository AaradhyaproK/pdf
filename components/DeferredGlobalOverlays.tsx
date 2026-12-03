'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const CookieConsent = dynamic(
  () => import('@/components/CookieConsent').then((mod) => mod.CookieConsent),
  { ssr: false }
);

const PWAInstaller = dynamic(
  () => import('@/components/PWAInstaller').then((mod) => mod.PWAInstaller),
  { ssr: false }
);

const Toaster = dynamic(
  () => import('sonner').then((mod) => mod.Toaster),
  { ssr: false }
);

/**
 * Defers non-critical global overlays (CookieConsent, PWAInstaller/sw.js registration, Toaster)
 * until first user interaction or browser idle after window load so they never block LCP or
 * precache routes during initial page paint.
 */
export function DeferredGlobalOverlays() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return;

    let cancelled = false;
    let idleId: number | undefined;
    let timerId: ReturnType<typeof setTimeout> | undefined;

    const activate = () => {
      if (cancelled) return;
      cancelled = true;
      cleanup();
      setReady(true);
    };

    const scheduleIdle = () => {
      if (cancelled) return;
      // Wait well past initial page load & LCP window unless user interacts first
      timerId = setTimeout(activate, 20000);
    };

    const events: (keyof WindowEventMap)[] = [
      'pointerdown',
      'keydown',
      'touchstart',
      'scroll',
      'mousemove',
      'dragenter',
    ];

    const cleanup = () => {
      events.forEach((ev) => window.removeEventListener(ev, activate));
      window.removeEventListener('load', scheduleIdle);
      if (idleId !== undefined && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== undefined) {
        clearTimeout(timerId);
      }
    };

    events.forEach((ev) => window.addEventListener(ev, activate, { passive: true, once: true }));

    if (document.readyState === 'complete') {
      scheduleIdle();
    } else {
      window.addEventListener('load', scheduleIdle, { once: true });
    }

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [ready]);

  if (!ready) return null;

  return (
    <>
      <PWAInstaller />
      <CookieConsent />
      <Toaster position="top-right" richColors />
    </>
  );
}
