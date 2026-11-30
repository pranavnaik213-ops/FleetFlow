'use client';

export type CookieConsentChoice = 'accepted' | 'essential';

export const CONSENT_STORAGE_KEY = 'fleetflow_cookie_consent';

export function getCookieConsent(): CookieConsentChoice | null {
  if (typeof window === 'undefined') return null;
  try {
    const val = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === 'accepted' || val === 'essential') return val;
    return null;
  } catch {
    return null;
  }
}

export function trackEvent(eventName: string, params?: Record<string, string | number | boolean>) {
  if (typeof window === 'undefined') return;
  if (getCookieConsent() !== 'accepted') return;

  const win = window as unknown as {
    gtag?: (cmd: string, name: string, params?: Record<string, unknown>) => void;
  };
  if (typeof win.gtag === 'function') {
    win.gtag('event', eventName, params);
  }
}

export function trackPageView(path: string) {
  trackEvent('page_view', { page_path: path });
}
