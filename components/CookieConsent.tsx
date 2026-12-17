'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { ShieldCheck, Check, X, Settings, Lock, AlertCircle } from 'lucide-react';
import {
  CONSENT_DEFAULT,
  OPEN_CONSENT_EVENT,
  applyConsent,
  getConsentServerSnapshot,
  getConsentSnapshot,
  grantConsent,
  hasGlobalPrivacyControl,
  subscribeToConsent,
  type ConsentState,
} from '@/lib/consent';

/** No-op subscription used for values that never change after hydration. */
const noopSubscribe = () => () => {};
const clientTrue = () => true;
const clientFalse = () => false;

/**
 * Privacy preferences manager.
 *
 * IMPORTANT — this is a *preferences* manager, not a certified CMP.
 * Google requires a Google-certified CMP (Google Funding Choices / UMP) for
 * EEA, UK and Switzerland traffic; that is delivered automatically by the
 * `adsbygoogle.js` tag when "European regulations" is configured in the
 * AdSense console. This component mirrors whatever decision is made into
 * Consent Mode v2 and gives users a permanent way to revisit it.
 */
export function CookieConsent() {
  // The stored decision lives in localStorage, i.e. an external store. Reading
  // it via useSyncExternalStore keeps the render output consistent between
  // server and client and avoids copying it into state inside an effect.
  const stored = useSyncExternalStore(
    subscribeToConsent,
    getConsentSnapshot,
    getConsentServerSnapshot,
  );

  // True only after the client has hydrated, so the first-visit prompt never
  // flashes for returning visitors.
  const isHydrated = useSyncExternalStore(noopSubscribe, clientTrue, clientFalse);
  const gpcActive = useSyncExternalStore(noopSubscribe, hasGlobalPrivacyControl, clientFalse);

  /** Draft preferences while the user is editing them. */
  const [draft, setDraft] = useState<ConsentState | null>(null);
  const [showManageModal, setShowManageModal] = useState(false);

  // Keep Google Consent Mode in sync with the stored decision.
  useEffect(() => {
    if (stored) applyConsent(stored);
  }, [stored]);

  // Global Privacy Control is a legally binding opt-out signal: record the
  // denial automatically so nothing optional is ever stored for that user.
  useEffect(() => {
    if (isHydrated && !stored && gpcActive) {
      grantConsent(CONSENT_DEFAULT);
    }
  }, [isHydrated, stored, gpcActive]);

  // Allow the footer "Cookie Settings" link to reopen this manager.
  useEffect(() => {
    const handler = () => {
      setDraft(getConsentSnapshot() ?? CONSENT_DEFAULT);
      setShowManageModal(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, handler);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, handler);
  }, []);

  const openManage = () => {
    setDraft(getConsentSnapshot() ?? CONSENT_DEFAULT);
    setShowManageModal(true);
  };

  const showBanner = isHydrated && !stored && !gpcActive;

  const handleConsentAll = () => {
    grantConsent({
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
      analytics_storage: 'granted',
    });
    setShowManageModal(false);
    setDraft(null);
  };

  const handleDoNotConsent = () => {
    grantConsent(CONSENT_DEFAULT);
    setShowManageModal(false);
    setDraft(null);
  };

  const handleSavePreferences = () => {
    if (!draft) return;
    grantConsent(draft);
    setShowManageModal(false);
    setDraft(null);
  };

  if (!showBanner && !showManageModal) return null;

  return (
    <>
      {/* First-visit preferences prompt */}
      {showBanner && (
        <div className="fixed bottom-[5.5rem] left-2 right-2 md:bottom-4 md:left-auto md:right-5 z-[60] md:max-w-[400px] max-h-[70dvh] overflow-y-auto bg-white border border-[#dfe6f1] rounded-[16px] p-3.5 sm:p-5 shadow-[0_8px_36px_rgba(22,51,106,0.15)] space-y-3 animate-in slide-in-from-bottom duration-200">
          <div className="flex items-start gap-3">
            <div className="space-y-1.5">
              <h4 className="text-sm font-semibold flex items-center gap-2"><ShieldCheck size={17} className="text-blue-600" />Cookie preferences</h4>
              <p className="text-xs text-[#40526e] leading-relaxed">
                With your permission, we use cookies for Google AdSense ads and Google Analytics traffic reports.
              </p>
              {gpcActive && (
                <p className="text-[11px] text-[#40526e] bg-[#eff4fb] border border-[#dfe6f1] rounded-[8px] px-3 py-2 font-medium flex items-start gap-2">
                  <AlertCircle className="w-3.5 h-3.5 text-[#b45309] shrink-0 mt-0.5" />
                  <span>
                    Global Privacy Control is enabled in your browser, so optional advertising and
                    analytics cookies are blocked by default.
                  </span>
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button onClick={openManage} className="fz-btn-secondary !px-1 !text-xs">Manage</button>
            <button onClick={handleDoNotConsent} className="fz-btn-secondary !px-1 !text-xs">Reject all</button>
            <button onClick={handleConsentAll} className="fz-btn-primary !px-1 !text-xs">Accept all</button>
          </div>
        </div>
      )}

      {/* Detailed preferences modal */}
      {showManageModal && draft && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#142440]/40 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="relative w-full max-w-lg bg-white border border-[#dfe6f1] rounded-[16px] p-6 sm:p-8 shadow-[0_20px_50px_-15px_rgba(36,35,34,0.18)] space-y-6">
            <button
              onClick={() => setShowManageModal(false)}
              className="absolute top-5 right-5 p-1.5 rounded-[8px] text-[#566780] hover:text-[#142440] hover:bg-[#eff4fb] transition-colors"
              aria-label="Close preferences"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#eff4fb] text-[#142440] rounded-[8px] border border-[#dfe6f1]">
                <Settings className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[#142440]">
                  Manage Cookie &amp; Ad Preferences
                </h3>
                <p className="text-xs text-[#566780]">
                  Change your advertising and analytics choices at any time.
                </p>
              </div>
            </div>

            <div className="space-y-4 text-xs text-[#40526e]">
              <div className="p-4 bg-[#eff4fb] rounded-[12px] border border-[#dfe6f1] flex items-center justify-between gap-4">
                <div>
                  <span className="font-semibold text-[#142440] block">Strictly Necessary Cookies</span>
                  <p className="text-[11px] text-[#566780] font-medium">
                    Required for site navigation and for client-side file processing in your browser.
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white border border-[#dfe6f1] text-[#15803d] text-[10px] font-semibold shrink-0">
                  Always Active
                </span>
              </div>

              <div className="p-4 bg-[#eff4fb] rounded-[12px] border border-[#dfe6f1] flex items-center justify-between gap-4">
                <div>
                  <span className="font-semibold text-[#142440] block">Analytics &amp; Performance</span>
                  <p className="text-[11px] text-[#566780] font-medium">
                    Allows Google Analytics to measure aggregated pageviews and traffic trends.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={draft.analytics_storage === 'granted'}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      analytics_storage: e.target.checked ? 'granted' : 'denied',
                    })
                  }
                  className="w-5 h-5 accent-[#142440] rounded cursor-pointer shrink-0"
                  aria-label="Allow analytics cookies"
                />
              </div>

              <div className="p-4 bg-[#eff4fb] rounded-[12px] border border-[#dfe6f1] flex items-center justify-between gap-4">
                <div>
                  <span className="font-semibold text-[#142440] block">Personalized Advertising</span>
                  <p className="text-[11px] text-[#566780]">
                    Allows Google and certified ad vendors to serve ads based on your context and
                    prior visits.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={draft.ad_storage === 'granted'}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      ad_storage: e.target.checked ? 'granted' : 'denied',
                      ad_user_data: e.target.checked ? 'granted' : 'denied',
                      ad_personalization: e.target.checked ? 'granted' : 'denied',
                    })
                  }
                  className="w-5 h-5 accent-[#142440] rounded cursor-pointer shrink-0"
                  aria-label="Allow personalized advertising cookies"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={handleDoNotConsent}
                className="fz-btn-secondary px-4 py-2.5 text-xs cursor-pointer"
              >
                Reject Non-Essential
              </button>
              <button
                onClick={handleSavePreferences}
                className="fz-btn-primary px-5 py-2.5 text-xs cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>Save My Choices</span>
              </button>
            </div>

            <p className="text-[11px] text-[#566780] leading-relaxed border-t border-[#dfe6f1] pt-3 flex items-start gap-2">
              <Lock className="w-3.5 h-3.5 text-[#142440] shrink-0 mt-0.5" />
              <span>
                You can revisit this page at any time via the &ldquo;Cookie Settings&rdquo; link in
                our footer. See our{' '}
                <a href="/privacy" className="underline underline-offset-4 font-semibold text-[#142440]">
                  Privacy Policy
                </a>{' '}
                for full details on how data is used.
              </span>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
