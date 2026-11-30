import Link from 'next/link';
import { Truck, ArrowLeft, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center p-8 rounded-3xl bg-slate-900/70 border border-slate-800 space-y-6 shadow-2xl">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center">
          <Truck className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">Error 404</p>
          <h1 className="text-2xl font-extrabold text-white">Route Not Found</h1>
          <p className="text-sm text-slate-300">
            The dispatch page or tracking route you requested does not exist or has been moved.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Dispatch Hub
          </Link>
          <Link
            href="/track"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-semibold transition-colors"
          >
            <Search className="w-4 h-4 text-cyan-400" />
            Track a Shipment
          </Link>
        </div>
      </div>
    </div>
  );
}
