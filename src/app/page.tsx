'use client';

import React, { useState } from 'react';
import { useFleetContext } from '@/context/FleetContext';
import { Shipment, ShipmentStatus, PriorityLevel } from '@/types';
import { ShipmentCard } from '@/components/ShipmentCard';
import { FleetTelemetryCards } from '@/components/FleetTelemetryCards';
import { ShipmentDetailsModal } from '@/components/ShipmentDetailsModal';
import { CreateShipmentModal } from '@/components/CreateShipmentModal';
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

  return (
    <div className="space-y-12">

      {/* Hero Banner */}
      <section className="relative rounded-3xl overflow-hidden p-8 sm:p-12 border border-slate-800 bg-gradient-to-br from-slate-900 via-amber-950/30 to-slate-900 shadow-2xl">

        {/* Ambient Glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/20">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>End-to-End Delivery Fleet Control Center</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Real-Time Logistics & <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-cyan-400 bg-clip-text text-transparent">Fleet Dispatching</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            FleetFlow provides complete operational command over delivery routes, truck telemetry, driver assignments, and automated proof of delivery.
          </p>

          {/* Single Clear Primary Call to Action */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            {role === 'admin' ? (
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/25 hover:brightness-110 transition-all"
              >
                <PlusCircle className="w-4 h-4" />
                Dispatch New Shipment
              </button>
            ) : role === 'driver' ? (
              <Link
                href="/driver/dashboard"
                className="flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/25 hover:brightness-110 transition-all"
              >
                <UserCheck className="w-4 h-4" />
                Open Driver Portal
              </Link>
            ) : (
              <Link
                href="/track"
                className="flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold bg-gradient-to-r from-cyan-500 to-teal-600 text-white shadow-lg shadow-cyan-500/25 hover:brightness-110 transition-all"
              >
                <Navigation className="w-4 h-4" />
                Track Your Shipment
              </Link>
            )}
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
      <FleetTelemetryCards />

      {/* Active Shipments Section */}
      <div className="space-y-6">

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
