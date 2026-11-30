'use client';

import React from 'react';
import Link from 'next/link';
import { Truck, ShieldCheck, Navigation, Gauge, Code2, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-slate-800/80 bg-slate-950 text-slate-400 text-xs py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-amber-600 flex items-center justify-center text-white">
              <Truck className="w-4 h-4" />
            </div>
            <span className="text-base font-bold text-white tracking-tight">FleetFlow</span>
          </div>
          <p className="text-slate-400 text-xs leading-relaxed">
            Real-time logistics management platform connecting dispatchers, delivery drivers, and customer tracking for complete freight operations visibility.
          </p>
        </div>

        <div>
          <h4 className="text-slate-200 font-bold mb-3 uppercase tracking-wider text-[11px]">Fleet Command</h4>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-amber-400 transition-colors">Active Shipments Hub</Link></li>
            <li><Link href="/admin/fleet" className="hover:text-amber-400 transition-colors">Vehicle Telemetry & Drivers</Link></li>
            <li><Link href="/" className="hover:text-amber-400 transition-colors">Warehouse Hub Network</Link></li>
            <li><Link href="/" className="hover:text-amber-400 transition-colors">On-Time SLA Reports</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-slate-200 font-bold mb-3 uppercase tracking-wider text-[11px]">Driver & Customer Portals</h4>
          <ul className="space-y-2">
            <li><Link href="/driver/dashboard" className="hover:text-amber-400 transition-colors">Driver Mobile Route View</Link></li>
            <li><Link href="/driver/dashboard" className="hover:text-amber-400 transition-colors">Proof of Delivery (POD) Signoff</Link></li>
            <li><Link href="/track" className="hover:text-amber-400 transition-colors">Customer Tracking Portal</Link></li>
            <li><Link href="/track" className="hover:text-amber-400 transition-colors">Live GPS Milestones</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-slate-200 font-bold mb-3 uppercase tracking-wider text-[11px]">Logistics Tech Stack</h4>
          <div className="flex flex-wrap gap-1.5">
            {['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Telemetry Stream', 'GPS Milestones', 'POD Engine'].map((tech, i) => (
              <span key={i} className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[10px] font-medium text-slate-300">
                {tech}
              </span>
            ))}
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-slate-400">© 2026 FleetFlow Logistics Platform. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-4 text-slate-400">
          <Link href="/privacy" className="hover:text-amber-400 transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-amber-400 transition-colors">
            Terms &amp; Conditions
          </Link>
          <span className="flex items-center gap-1 hover:text-slate-200 transition-colors">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            Verified Dispatchers
          </span>
          <span className="flex items-center gap-1 hover:text-slate-200 transition-colors">
            <Navigation className="w-3.5 h-3.5 text-cyan-400" />
            Nationwide Route Network
          </span>
        </div>
      </div>
    </footer>
  );
};
