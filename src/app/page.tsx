'use client';

import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useFleetContext } from '@/context/FleetContext';
import { Shipment, ShipmentStatus, PriorityLevel } from '@/types';
import { ShipmentCard } from '@/components/ShipmentCard';
import { FleetTelemetryCards } from '@/components/FleetTelemetryCards';
import { ShipmentDetailsModal } from '@/components/ShipmentDetailsModal';
import { CreateShipmentModal } from '@/components/CreateShipmentModal';
import { Fleet3DScene } from '@/components/Fleet3DScene';

gsap.registerPlugin(ScrollTrigger);
import {
  Truck,
  PlusCircle,
  Search,
  Filter,
  RotateCcw,
  UserCheck,
  Navigation,
  ShieldCheck,
  MapPin,
  Sparkles,
  Download,
  RefreshCw
} from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const {
    filteredShipments,
    shipments,
    filters,
    setFilters,
    resetFilters,
    role,
    exportShipmentsToCsv,
    resetDemoData
  } = useFleetContext();
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.scroll-reveal-section', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.scroll-reveal-section',
          start: 'top 88%',
          once: true
        }
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="space-y-8">

      {/* Asymmetric Split Hero — copy left, interactive Three.js 3D freight network right */}
      <section className="rounded-2xl p-6 sm:p-10 border border-white/[0.08] bg-slate-900/90">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-amber-400">
              <span className="w-2 h-2 rounded-full bg-amber-400" aria-hidden="true" />
              <span>Fleet dispatch &amp; route control</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-50 leading-tight">
              Real-Time Logistics &amp; Fleet Dispatching
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Coordinate delivery routes, monitor truck telemetry, assign drivers, and verify proof of delivery from one dispatch board.
            </p>

            {/* Single Clear Primary Call to Action */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              {role === 'admin' ? (
                <button
                  onClick={() => setIsCreateModalOpen(true)}
                  className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
                >
                  <PlusCircle className="w-4 h-4" strokeWidth={1.75} />
                  Dispatch New Shipment
                </button>
              ) : role === 'driver' ? (
                <Link
                  href="/driver/dashboard"
                  className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
                >
                  <UserCheck className="w-4 h-4" strokeWidth={1.75} />
                  Open Driver Portal
                </Link>
              ) : (
                <Link
                  href="/track"
                  className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
                >
                  <Navigation className="w-4 h-4" strokeWidth={1.75} />
                  Track Your Shipment
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <Fleet3DScene />
          </div>
        </div>
      </section>

      {/* Role Notice Banners */}
      {role === 'driver' && (
        <div className="p-4 rounded-2xl bg-orange-950/30 border border-orange-500/30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <UserCheck className="w-5 h-5 text-orange-400 flex-shrink-0" />
            <div>
              <p className="text-xs font-bold text-orange-200">You are currently in Driver Mobile Mode</p>
              <p className="text-[11px] text-orange-300/80">
                Inspect your assigned route deliveries, confirm pickups, and submit Proof of Delivery (POD) signatures.
              </p>
            </div>
          </div>
          <Link
            href="/driver/dashboard"
            className="px-4 py-2 rounded-xl text-xs font-bold bg-orange-600 hover:bg-orange-500 text-white shadow-md flex-shrink-0"
          >
            Open Driver Portal
          </Link>
        </div>
      )}

      {role === 'customer' && (
        <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Navigation className="w-5 h-5 text-cyan-400 flex-shrink-0" />
            <div>
              <p className="text-xs font-bold text-cyan-200">You are currently in Customer Shipment Tracking Mode</p>
              <p className="text-[11px] text-cyan-300/80">
                Track live package progress by tracking code, view driver details, and check estimated arrival times.
              </p>
            </div>
          </div>
          <Link
            href="/track"
            className="px-4 py-2 rounded-xl text-xs font-bold bg-cyan-600 hover:bg-cyan-500 text-white shadow-md flex-shrink-0"
          >
            Open Customer Tracker
          </Link>
        </div>
      )}

      {/* Operational Telemetry Metrics */}
      <div className="scroll-reveal-section">
        <FleetTelemetryCards />
      </div>

      {/* Active Shipments Section */}
      <div className="scroll-reveal-section space-y-6">

        {/* Controls & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between bg-slate-900/60 p-4 rounded-3xl border border-slate-800 backdrop-blur-xl">

          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filters.query}
              onChange={(e) => setFilters((prev) => ({ ...prev, query: e.target.value }))}
              placeholder="Search tracking code, consignee, or city..."
              className="w-full bg-slate-950/80 border border-slate-800 focus:border-amber-500 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-100 placeholder-slate-500 outline-none"
            />
          </div>

          {/* Status Dropdown */}
          <div className="flex items-center gap-2">
            <select
              value={filters.status}
              onChange={(e) => setFilters((prev) => ({ ...prev, status: e.target.value as any }))}
              className="bg-slate-950/80 border border-slate-800 focus:border-amber-500 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none"
            >
              <option value="All">All Shipment Statuses</option>
              <option value="In Transit">In Transit</option>
              <option value="Assigned">Assigned</option>
              <option value="Picked Up">Picked Up</option>
              <option value="Pending Assignment">Pending Assignment</option>
              <option value="Delivered">Delivered</option>
              <option value="Delayed">Delayed</option>
              <option value="Cancelled">Cancelled</option>
            </select>

            <select
              value={filters.priority}
              onChange={(e) => setFilters((prev) => ({ ...prev, priority: e.target.value as any }))}
              className="bg-slate-950/80 border border-slate-800 focus:border-amber-500 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none"
            >
              <option value="All">All Priorities</option>
              <option value="Express">Express</option>
              <option value="Critical Freight">Critical Freight</option>
              <option value="Overnight">Overnight</option>
              <option value="Standard">Standard</option>
            </select>

            {(filters.query || filters.status !== 'All' || filters.priority !== 'All') && (
              <button
                onClick={resetFilters}
                className="p-2 text-slate-400 hover:text-amber-400 rounded-xl bg-slate-950 border border-slate-800"
                title="Reset Filters"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={() => exportShipmentsToCsv()}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-cyan-300 hover:text-white rounded-xl bg-slate-950 hover:bg-cyan-600/20 border border-slate-800 hover:border-cyan-500/40 transition-colors"
              title="Export filtered shipments to CSV"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Export CSV</span>
            </button>

            {role === 'admin' && (
              <button
                onClick={resetDemoData}
                className="p-2 text-slate-400 hover:text-rose-400 rounded-xl bg-slate-950 border border-slate-800 transition-colors"
                title="Reset Demo Data"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>

        {/* Shipments Grid */}
        {filteredShipments.length === 0 ? (
          <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-12 text-center space-y-3">
            <Truck className="w-12 h-12 text-slate-600 mx-auto" />
            <h3 className="text-base font-bold text-slate-300">No shipments found matching filters</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try adjusting your status, priority, or tracking search criteria.
            </p>
            <button
              onClick={resetFilters}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-600 text-white shadow-md"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredShipments.map((shipment) => (
              <ShipmentCard
                key={shipment.id}
                shipment={shipment}
                onSelect={(s) => setSelectedShipment(s)}
              />
            ))}
          </div>
        )}

      </div>

      {/* Modals */}
      <ShipmentDetailsModal
        shipment={selectedShipment}
        onClose={() => setSelectedShipment(null)}
      />

      <CreateShipmentModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />

    </div>
  );
}
