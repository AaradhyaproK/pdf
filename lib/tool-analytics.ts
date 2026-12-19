import { getConsentSnapshot, hasGlobalPrivacyControl } from '@/lib/consent';

type Tool = 'jpg_to_png' | 'jpg_to_webp' | 'combine_marksheets' | 'blank_scan_export' | 'photo_size_check';
type Result = 'success' | 'partial' | 'failed' | 'over_limit';

/** Report only an allowlisted tool and outcome to the existing GA4 tag. */
export function trackToolResult(tool: Tool, result: Result): void {
  if (typeof window === 'undefined' || hasGlobalPrivacyControl() ||
      getConsentSnapshot()?.analytics_storage !== 'granted') return;
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.('event', 'tool_result', { tool_name: tool, tool_result: result });
}
