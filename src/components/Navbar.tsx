'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useFleetContext } from '@/context/FleetContext';
import {
  Truck,
  ShieldCheck,
  UserCheck,
  Search,
  Navigation,
  Layers,
  Sparkles,
  MapPin
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const {
    role,
    setRole,
    drivers,
    selectedDriverId,
    setSelectedDriverId,
    filters,
    setFilters
  } = useFleetContext();

  const [searchCode, setSearchCode] = useState('');

  const handleQuickTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchCode.trim()) {
      setRole('customer');
      router.push(`/track?code=${encodeURIComponent(searchCode.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-orange-500 to-amber-300 p-[2px] shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Truck className="w-5 h-5 text-amber-400 group-hover:text-orange-400 transition-colors" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-amber-200 bg-clip-text text-transparent">
                FleetFlow
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-extrabold tracking-wide uppercase bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-md">
                LOGISTICS
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium hidden sm:block">Fleet & Delivery Control Hub</p>
          </div>
        </Link>

        {/* Global Quick Tracking Search Form */}
        <form onSubmit={handleQuickTrack} className="hidden md:flex flex-1 max-w-sm relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchCode}
            onChange={(e) => setSearchCode(e.target.value)}
            placeholder="Quick track code e.g. FF-99481..."
            className="w-full bg-slate-900/80 border border-slate-800 focus:border-amber-500 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-100 placeholder-slate-500 outline-none transition-all"
          />
        </form>

        {/* Right Action Bar */}
        <div className="flex items-center gap-3">
          
          {/* 3-Way Role Switcher Pill */}
          <div className="flex items-center bg-slate-900 border border-slate-800 p-1 rounded-xl shadow-inner">
            <button
              onClick={() => setRole('admin')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                role === 'admin'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Fleet Dispatcher View"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Dispatcher</span>
            </button>

            <button
              onClick={() => setRole('driver')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                role === 'driver'
                  ? 'bg-orange-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Driver Portal View"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Driver</span>
            </button>

            <button
              onClick={() => setRole('customer')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                role === 'customer'
                  ? 'bg-cyan-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Customer Public Tracker"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Customer</span>
            </button>
          </div>

          {/* Active Driver Selector when in Driver Mode */}
          {role === 'driver' && (
            <div className="hidden sm:flex items-center bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-xs">
              <span className="text-slate-400 mr-2 text-[11px]">Driver:</span>
              <select
                value={selectedDriverId}
                onChange={(e) => setSelectedDriverId(e.target.value)}
                className="bg-transparent text-orange-300 font-bold outline-none cursor-pointer"
              >
                {drivers.map((d) => (
                  <option key={d.id} value={d.id} className="bg-slate-900 text-slate-200">
                    {d.photo} {d.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Navigation Link shortcuts */}
          {role === 'admin' && (
            <Link
              href="/admin/fleet"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-colors text-xs font-semibold"
            >
              <Layers className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">Fleet & Vehicles</span>
            </Link>
          )}

          {role === 'driver' && (
            <Link
              href="/driver/dashboard"
              className="px-3 py-2 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 text-white text-xs font-bold shadow-md transition-all"
            >
              Driver Routes
            </Link>
          )}

          {role === 'customer' && (
            <Link
              href="/track"
              className="px-3 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-600 text-white text-xs font-bold shadow-md transition-all"
            >
              Track Package
            </Link>
          )}

        </div>

      </div>
    </header>
  );
};
