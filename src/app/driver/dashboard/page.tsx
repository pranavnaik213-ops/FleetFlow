'use client';

import React, { useState } from 'react';
import { useFleetContext } from '@/context/FleetContext';
import { Shipment, ShipmentStatus } from '@/types';
import {
  UserCheck,
  Truck,
  MapPin,
  Clock,
  Phone,
  CheckCircle2,
  Navigation,
  FileCheck,
  ChevronRight,
  ShieldCheck,
  Send
} from 'lucide-react';

export default function DriverDashboard() {
  const {
    role,
    drivers,
    selectedDriverId,
    setSelectedDriverId,
    shipments,
    updateShipmentStatus,
    submitProofOfDelivery
  } = useFleetContext();

  const currentDriver = drivers.find((d) => d.id === selectedDriverId) || drivers[0];
  const assignedShipments = shipments.filter((s) => s.driverId === currentDriver.id);

  // POD Modal state
  const [activePodShipment, setActivePodShipment] = useState<Shipment | null>(null);
  const [recipientName, setRecipientName] = useState('');
  const [signatureText, setSignatureText] = useState('');
  const [notes, setNotes] = useState('All cargo packages verified intact and undamaged upon arrival.');

  const handlePodSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePodShipment || !recipientName.trim() || !signatureText.trim()) return;
    if (role !== 'admin' && activePodShipment.driverId !== currentDriver.id) return;

    submitProofOfDelivery(activePodShipment.id, recipientName, signatureText, notes);
    setActivePodShipment(null);
    setRecipientName('');
    setSignatureText('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* Top Driver Header & Driver Switcher */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-orange-950/40 to-slate-900 border border-slate-800 shadow-xl">
        
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-orange-600/20 border border-orange-500/30 flex items-center justify-center text-4xl shadow-inner">
            {currentDriver.photo}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-white">{currentDriver.name}</h1>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-orange-500/20 text-orange-300 border border-orange-500/30">
                CDL: {currentDriver.licenseNumber}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1 flex items-center gap-2">
              <span>Rating: ★ {currentDriver.rating}</span>
              <span>•</span>
              <span>Deliveries: {currentDriver.totalDeliveries}</span>
              <span>•</span>
              <span className="text-emerald-400 font-semibold">{currentDriver.onTimeRate}% On-Time</span>
            </p>
          </div>
        </div>

        {/* Driver Selector (admins only — drivers are locked to their authenticated ID) */}
        {role === 'admin' && (
          <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-2xl border border-slate-800">
            <span className="text-xs text-slate-400 font-medium pl-2">Driver Profile:</span>
            <select
              value={selectedDriverId}
              onChange={(e) => setSelectedDriverId(e.target.value)}
              className="bg-slate-900 text-orange-300 font-bold text-xs px-3 py-2 rounded-xl border border-slate-800 outline-none cursor-pointer"
            >
              {drivers.map((d) => (
                <option key={d.id} value={d.id} className="bg-slate-900 text-slate-200">
                  {d.photo} {d.name}
                </option>
              ))}
            </select>
          </div>
        )}

      </div>

      {/* Deliveries List */}
      <div className="space-y-6">
        <div className="flex justify-between items-center pb-2 border-b border-slate-800">
          <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Navigation className="w-5 h-5 text-orange-400" />
            Assigned Delivery Routes ({assignedShipments.length})
          </h2>
          <span className="text-xs text-slate-400">Mobile Driver Dispatch</span>
        </div>

        {assignedShipments.length === 0 ? (
          <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-12 text-center space-y-3">
            <Truck className="w-12 h-12 text-slate-600 mx-auto" />
            <h3 className="text-base font-bold text-slate-300">No shipments assigned to {currentDriver.name}</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Switch drivers in the top bar or use Dispatcher mode to assign new freight routes.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {assignedShipments.map((shp) => {
              const isDelivered = shp.status === 'Delivered';

              return (
                <div
                  key={shp.id}
                  className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 sm:p-8 backdrop-blur-xl space-y-6 shadow-xl"
                >
                  
                  {/* Card Header */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pb-4 border-b border-slate-800">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-sm text-white font-mono bg-slate-950 px-3 py-1 rounded-xl border border-slate-800">
                          #{shp.trackingNumber}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/20">
                          {shp.priority}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 font-bold mt-1">{shp.cargoDescription} ({shp.weightKg} kg)</p>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-xl text-xs font-bold border ${
                        isDelivered
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : 'bg-orange-500/10 text-orange-400 border-orange-500/30'
                      }`}
                    >
                      {shp.status}
                    </span>
                  </div>

                  {/* Route Address Specs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-slate-950 p-4 rounded-2xl border border-slate-800">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-slate-500 block mb-1">Pickup Origin</span>
                      <p className="font-semibold text-slate-200">{shp.originCity}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase text-slate-500 block mb-1">Delivery Consignee</span>
                      <p className="font-semibold text-slate-200">{shp.consigneeName}</p>
                      <p className="text-slate-400 truncate">{shp.deliveryAddress}</p>
                      <p className="text-slate-400 mt-1 flex items-center gap-1">
                        <Phone className="w-3 h-3 text-orange-400" />
                        {shp.consigneePhone}
                      </p>
                    </div>
                  </div>

                  {/* Driver Route Stepper Actions */}
                  {!isDelivered ? (
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      
                      {shp.status === 'Assigned' && (
                        <button
                          onClick={() => updateShipmentStatus(shp.id, 'Picked Up', `Departing ${shp.originCity}`)}
                          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-amber-600 hover:bg-amber-500 text-white shadow-md transition-all"
                        >
                          1. Confirm Pickup
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      )}

                      {shp.status === 'Picked Up' && (
                        <button
                          onClick={() => updateShipmentStatus(shp.id, 'In Transit', `In Transit on Highway to ${shp.destinationCity}`)}
                          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-cyan-600 hover:bg-cyan-500 text-white shadow-md transition-all"
                        >
                          2. Start Route (In Transit)
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      )}

                      {shp.status === 'In Transit' && (
                        <button
                          onClick={() => {
                            setActivePodShipment(shp);
                            setRecipientName(shp.consigneeName);
                            setSignatureText(shp.consigneeName);
                          }}
                          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/30 transition-all"
                        >
                          3. Record Proof of Delivery (POD)
                          <FileCheck className="w-4 h-4" />
                        </button>
                      )}

                    </div>
                  ) : (
                    <div className="p-3 bg-emerald-950/20 border border-emerald-500/30 rounded-xl text-xs text-emerald-300 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span>Delivery Completed & Verified</span>
                      </div>
                      <span className="text-[10px] text-slate-400">Signed: {shp.proofOfDelivery?.recipientName}</span>
                    </div>
                  )}

                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Proof of Delivery Modal */}
      {activePodShipment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
            <div className="flex justify-between items-center pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <FileCheck className="w-5 h-5" />
                Proof of Delivery (POD) Signoff
              </div>
              <button onClick={() => setActivePodShipment(null)} className="text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            <form onSubmit={handlePodSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Recipient Name *</label>
                <input
                  type="text"
                  required
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Digital Signature Representation *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Recipient Signature Initials"
                  value={signatureText}
                  onChange={(e) => setSignatureText(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100 font-serif italic text-sm text-emerald-300"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Delivery Condition & Inspection Notes</label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-100 leading-relaxed"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setActivePodShipment(null)}
                  className="px-4 py-2 text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-5 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  Submit POD Signoff
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
