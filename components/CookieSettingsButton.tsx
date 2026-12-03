'use client';

import { openConsentSettings } from '@/lib/consent';

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={openConsentSettings}
      className="hover:text-indigo-600 transition-colors cursor-pointer"
      title="Manage cookie and advertising preferences"
    >
      Cookie Settings
    </button>
  );
}
