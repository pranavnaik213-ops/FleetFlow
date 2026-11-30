import type { Metadata } from 'next';
import Link from 'next/link';
import { FileText, ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms of service, acceptable use, and operational disclaimers for the FleetFlow logistics platform.'
};

export default function TermsPage() {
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
          <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">Terms & Conditions</h1>
            <p className="text-xs text-slate-400">Last updated: November 30, 2026</p>
          </div>
        </div>

        <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
          <h2 className="text-base font-bold text-white">1. Acceptance of Terms</h2>
          <p>
            By accessing or using FleetFlow, you agree to be bound by these Terms & Conditions and our <Link href="/privacy" className="text-amber-400 underline hover:text-amber-300">Privacy Policy</Link>.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
          <h2 className="text-base font-bold text-white">2. Platform Use & Dispatch Accuracy</h2>
          <p>
            Dispatchers and drivers are responsible for verifying cargo weights, delivery addresses, vehicle roadworthiness, and Proof of Delivery (POD) signatures before marking shipments as delivered.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
          <h2 className="text-base font-bold text-white">3. Prohibited Conduct</h2>
          <p>
            Automated scraping, spam form submissions, or unauthorized tampering with shipment tracking records is strictly prohibited.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
          <h2 className="text-base font-bold text-white">4. Limitation of Liability</h2>
          <p>
            FleetFlow is provided &ldquo;as is&rdquo; without warranties of uninterrupted availability. Estimated arrival times are operational projections and not guaranteed delivery contracts.
          </p>
        </section>
      </div>
    </div>
  );
}
