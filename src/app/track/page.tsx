'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useFleetContext } from '@/context/FleetContext';
import { useSearchParams } from 'next/navigation';
import { ShipmentStatus } from '@/types';
import { Search, Navigation, Clock, CheckCircle2, MapPin, Truck, Phone, ShieldCheck, FileCheck } from 'lucide-react';

const STAGES: ShipmentStatus[] = [
  'Pending Assignment',
  'Assigned',
  'Picked Up',
  'In Transit',
  'Delivered'
];

function TrackContent() {
  const { shipments, role, selectedDriverId } = useFleetContext();
  const searchParams = useSearchParams();
  const queryCode = searchParams.get('code') || '';

  const [inputCode, setInputCode] = useState(queryCode || 'FF-99481');
  const [searchedCode, setSearchedCode] = useState(queryCode || 'FF-99481');

  useEffect(() => {
    if (queryCode) {
      setInputCode(queryCode);
      setSearchedCode(queryCode);
    }
  }, [queryCode]);

  const activeShipment = shipments.find(
    (s) => s.trackingNumber.toLowerCase() === searchedCode.trim().toLowerCase()
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCode.trim()) {
      setSearchedCode(inputCode.trim());
    }
  };

  const currentStep = activeShipment ? STAGES.indexOf(activeShipment.status) : -1;
  const canViewSensitivePii =
    !!activeShipment &&
    (role === 'admin' || (role === 'driver' && activeShipment.driverId === selectedDriverId));

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* Header & Search */}
      <div className="text-center space-y-4 max-w-xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
          <Navigation className="w-3.5 h-3.5 text-cyan-400" />
          <span>Public Freight Tracking Portal</span>
        </div>

        <h1 className="text-3xl font-extrabold text-white">Track Your Shipment Live</h1>
        <p className="text-xs text-slate-400">
          Enter your unique tracking code to view live GPS location, driver details, and delivery milestones.
        </p>

        {/* Search Input Form */}
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              placeholder="Enter tracking code (e.g. FF-99481)..."
              className="w-full bg-slate-900 border border-slate-800 focus:border-cyan-500 rounded-2xl pl-10 pr-4 py-3 text-xs text-white placeholder-slate-500 outline-none shadow-lg"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 rounded-2xl text-xs font-bold bg-gradient-to-r from-cyan-600 to-teal-600 hover:brightness-110 text-white shadow-lg shadow-cyan-600/25 transition-all"
          >
            Track Freight
          </button>
        </form>

        {/* Quick Sample Tracking Codes */}
        <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-1">
          <span>Sample Codes:</span>
          {['FF-99481', 'FF-99482', 'FF-99485'].map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => {
                setInputCode(code);
                setSearchedCode(code);
              }}
              className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-300 font-mono text-[11px] hover:border-cyan-500"
            >
              #{code}
            </button>
          ))}
        </div>
      </div>

      {/* Shipment Details Result */}
      {!activeShipment ? (
        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-12 text-center space-y-3">
          <Search className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-base font-bold text-slate-300">Shipment Code Not Found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            No freight record found matching code <span className="text-cyan-400 font-mono font-bold">#{searchedCode}</span>. Please verify the code and try again.
          </p>
        </div>
      ) : (
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 sm:p-8 backdrop-blur-xl space-y-8 shadow-2xl">
          
          {/* Top Status Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-3">
                <span className="font-extrabold text-lg text-white font-mono bg-slate-950 px-3.5 py-1 rounded-xl border border-slate-800">
                  #{activeShipment.trackingNumber}
                </span>
                <span className="px-3 py-1 rounded-xl text-xs font-bold bg-amber-500/10 text-amber-300 border border-amber-500/20">
                  {activeShipment.priority} Priority
                </span>
              </div>
              <p className="text-xs font-bold text-slate-200 mt-2">{activeShipment.cargoDescription}</p>
            </div>

            <div className="text-right">
              <span className="text-xs text-slate-400 block">Estimated Arrival</span>
              <span className="text-base font-extrabold text-amber-300 flex items-center gap-1">
                <Clock className="w-4 h-4 text-amber-400" />
                {activeShipment.estimatedArrival}
              </span>
            </div>
          </div>

          {/* Live Progress Milestones */}
          <div className="bg-slate-950/80 p-6 rounded-2xl border border-slate-800 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Milestone Progress</h3>
            
            <div className="grid grid-cols-5 gap-2">
              {STAGES.map((stageTitle, idx) => {
                const isCompleted = currentStep >= idx;
                const isCurrent = currentStep === idx;

                return (
                  <div key={idx} className="flex flex-col items-center text-center space-y-2">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                        isCompleted
                          ? 'bg-cyan-600 border-cyan-500 text-white shadow-lg shadow-cyan-600/30'
                          : 'bg-slate-900 border-slate-800 text-slate-600'
                      }`}
                    >
                      {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                    </div>
                    <span
                      className={`text-[10px] sm:text-xs font-semibold leading-tight ${
                        isCurrent
                          ? 'text-cyan-300 font-bold'
                          : isCompleted
                          ? 'text-slate-300'
                          : 'text-slate-600'
                      }`}
                    >
                      {stageTitle}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Current Location GPS Banner */}
          {activeShipment.currentLocation && (
            <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <Navigation className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase font-bold">Latest Telemetry Update</span>
                  <span className="font-bold text-slate-100 text-sm">{activeShipment.currentLocation}</span>
                </div>
              </div>
            </div>
          )}

          {/* Route & Driver Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                Delivery Route
              </span>
              <p className="text-slate-300">Origin: <span className="font-semibold text-white">{activeShipment.originCity}</span></p>
              <p className="text-slate-300">Destination: <span className="font-semibold text-white">{activeShipment.destinationCity}</span></p>
              <p className="text-slate-400">
                Address: {canViewSensitivePii ? activeShipment.deliveryAddress : `${activeShipment.destinationCity} (Redacted — Sign in to view)`}
              </p>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1">
                <Truck className="w-3.5 h-3.5" />
                Assigned Logistics Unit
              </span>
              {activeShipment.driverName ? (
                <>
                  <p className="text-slate-200 font-bold">Driver: {activeShipment.driverName}</p>
                  <p className="text-slate-400">
                    Phone: {canViewSensitivePii ? activeShipment.driverPhone : 'Protected (Sign in to view)'}
                  </p>
                  <p className="text-cyan-300 font-semibold">Truck: {activeShipment.vehiclePlate} ({activeShipment.vehicleModel})</p>
                </>
              ) : (
                <p className="text-slate-500 italic">Dispatched driver assignment pending...</p>
              )}
            </div>

          </div>

          {/* Proof of Delivery Details if Delivered */}
          {activeShipment.proofOfDelivery && (
            <div className="p-5 bg-emerald-950/20 border border-emerald-500/30 rounded-2xl space-y-2 text-xs">
              <div className="flex items-center gap-2 font-bold text-emerald-400 text-sm">
                <FileCheck className="w-5 h-5" />
                Proof of Delivery (POD) Signoff
              </div>
              <p className="text-slate-200">Signed Recipient: <span className="font-bold text-white">{activeShipment.proofOfDelivery.recipientName}</span></p>
              <p className="text-slate-400">Delivered Timestamp: {activeShipment.proofOfDelivery.deliveredAt}</p>
              <p className="text-slate-300 italic">"{activeShipment.proofOfDelivery.notes}"</p>
            </div>
          )}

        </div>
      )}

    </div>
  );
}

export default function CustomerTrackerPage() {
  return (
    <Suspense fallback={<div className="text-center py-12 text-xs text-slate-400">Loading tracking system...</div>}>
      <TrackContent />
    </Suspense>
  );
}
