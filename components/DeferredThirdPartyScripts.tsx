'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';

/**
 * Mounts AdSense and GA4 `<Script strategy="lazyOnload">` after browser idle or
 * first interaction post-paint so third-party network & evaluation never race
 * initial LCP / FCP paint on fast first loads.
 */
export function DeferredThirdPartyScripts({
  adsenseClient,
  ga4Id,
}: {
  adsenseClient: string;
  ga4Id: string;
}) {
  const [mountScripts, setMountScripts] = useState(false);

  useEffect(() => {
    if (mountScripts) return;
    let done = false;
    let timerId: ReturnType<typeof setTimeout> | undefined;

    const trigger = () => {
      if (done) return;
      done = true;
      cleanup();
      setMountScripts(true);
    };

    const scheduleAfterLoad = () => {
      timerId = setTimeout(trigger, 3500);
    };

    const events: (keyof WindowEventMap)[] = ['pointerdown', 'keydown', 'touchstart', 'scroll', 'mousemove'];

    const cleanup = () => {
      events.forEach((ev) => window.removeEventListener(ev, trigger));
      window.removeEventListener('load', scheduleAfterLoad);
      if (timerId !== undefined) clearTimeout(timerId);
    };

    events.forEach((ev) => window.addEventListener(ev, trigger, { passive: true, once: true }));
    if (document.readyState === 'complete') {
      scheduleAfterLoad();
    } else {
      window.addEventListener('load', scheduleAfterLoad, { once: true });
    }

    return () => {
      done = true;
      cleanup();
    };
  }, [mountScripts]);

  if (!mountScripts) return null;

  const cfToken = process.env.NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN;

  return (
    <>
      {cfToken && (
        <Script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon={`{"token": "${cfToken}"}`}
          strategy="lazyOnload"
        />
      )}
      <Script id="google-adsense-loader" strategy="lazyOnload">
        {`
          (function () {
            if (document.querySelector('script[src*="adsbygoogle.js"]')) return;
            var s = document.createElement('script');
            s.async = true;
            s.crossOrigin = 'anonymous';
            s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}';
            document.head.appendChild(s);
          })();
        `}
      </Script>
      <Script
        id="ga4-loader"
        src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
        strategy="lazyOnload"
      />
      <Script id="google-analytics" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${ga4Id}', {
            anonymize_ip: true,
            allow_google_signals: false,
            ads_data_redaction: true,
            send_page_view: true,
          });
        `}
      </Script>
    </>
  );
}
