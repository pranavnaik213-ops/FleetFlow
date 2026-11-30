import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How FleetFlow collects, stores, and protects logistics, driver, and shipment tracking data.'
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8 py-4">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-semibold text-amber-400 hover:text-amber-300"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to FleetFlow Hub
      </Link>

      <div className="p-8 rounded-3xl bg-slate-900/70 border border-slate-800 space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">Privacy Policy</h1>
            <p className="text-xs text-slate-400">Last updated: November 30, 2026</p>
          </div>
        </div>

        <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
          <h2 className="text-base font-bold text-white">1. Information We Collect</h2>
          <p>
            FleetFlow processes operational logistics data entered into the platform, including shipment tracking numbers, sender and consignee names, delivery addresses, contact phone numbers, driver duty status, and vehicle telemetry.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
          <h2 className="text-base font-bold text-white">2. Local Storage & Cookies</h2>
          <p>
            Essential state (such as your active role, shipments, and cookie consent preference) is stored locally in your browser&apos;s <code className="text-amber-300">localStorage</code>. Optional analytics events are only recorded if you accept analytics cookies in the consent banner.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
          <h2 className="text-base font-bold text-white">3. Data Security & Retention</h2>
          <p>
            All production traffic is enforced over HTTPS with strict transport security headers. No API keys or private credentials are exposed in client-side bundles. You can clear your local session data at any time using the Reset Demo Data control or your browser settings.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
          <h2 className="text-base font-bold text-white">4. Contact</h2>
          <p>
            For privacy questions or data removal requests, contact your FleetFlow operations administrator.
          </p>
        </section>
      </div>
    </div>
  );
}
