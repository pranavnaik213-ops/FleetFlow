'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Cookie, ShieldCheck } from 'lucide-react';
import { CONSENT_STORAGE_KEY, CookieConsentChoice, getCookieConsent } from '@/lib/analytics';

export const CookieConsentBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!getCookieConsent()) {
        setVisible(true);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleChoice = (choice: CookieConsentChoice) => {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie and privacy consent"
      className="fixed bottom-4 left-4 right-4 z-50 max-w-2xl mx-auto p-4 sm:p-5 rounded-2xl bg-slate-900/95 border border-slate-700 shadow-2xl backdrop-blur-xl"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex-shrink-0">
            <Cookie className="w-5 h-5" />
          </div>
          <div className="space-y-1 text-xs">
            <p className="font-bold text-white flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Cookie &amp; Privacy Preferences
            </p>
            <p className="text-slate-300 leading-relaxed">
              We use essential local storage for fleet session state and optional analytics to improve route performance. Read our{' '}
              <Link href="/privacy" className="text-amber-400 underline hover:text-amber-300">
                Privacy Policy
              </Link>.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto flex-shrink-0">
          <button
            onClick={() => handleChoice('essential')}
            className="flex-1 sm:flex-none px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
          >
            Essential Only
          </button>
          <button
            onClick={() => handleChoice('accepted')}
            className="flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-bold bg-amber-600 hover:bg-amber-500 text-white transition-colors"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
};
