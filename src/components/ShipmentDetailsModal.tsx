'use client';

import React, { useState } from 'react';
import { Shipment, ShipmentStatus } from '@/types';
import { useFleetContext } from '@/context/FleetContext';
import {
  X,
  MapPin,
  Truck,
  User,
  Clock,
  CheckCircle2,
  Phone,
  ShieldCheck,
  Navigation,
  FileCheck,
  AlertTriangle,
  Scale,
  Calendar,
  Sparkles,
  UserMinus,
  Ban
} from 'lucide-react';

interface ShipmentDetailsModalProps {
  shipment: Shipment | null;
  onClose: () => void;
}

const STAGES: ShipmentStatus[] = [
  'Pending Assignment',
  'Assigned',
  'Picked Up',
  'In Transit',
  'Delivered'
];

export const ShipmentDetailsModal: React.FC<ShipmentDetailsModalProps> = ({ shipment, onClose }) => {
  const {
    shipments,
    updateShipmentStatus,
    drivers,
    vehicles,
    assignDriverAndVehicle,
    unassignShipment,
    autoAssignBestMatch,
    reportDelay,
    cancelShipment,
    role
  } = useFleetContext();

  const [selectedDriverId, setSelectedDriverId] = useState('');
  const [selectedVehicleId, setSelectedVehicleId] = useState('');
  const [liveLocationInput, setLiveLocationInput] = useState('');
  const [delayReasonInput, setDelayReasonInput] = useState('');
  const [newEtaInput, setNewEtaInput] = useState('');
  const [cancelReasonInput, setCancelReasonInput] = useState('');

  const liveShipment = shipment ? (shipments.find((s) => s.id === shipment.id) ?? shipment) : null;
  if (!liveShipment) return null;

  const currentStep = STAGES.indexOf(liveShipment.status);
  const isTerminal = liveShipment.status === 'Delivered' || liveShipment.status === 'Cancelled';

  const handleAssign = () => {
    if (selectedDriverId && selectedVehicleId) {
      assignDriverAndVehicle(liveShipment.id, selectedDriverId, selectedVehicleId);
    }
  };

  const handleUpdateLocation = () => {
    if (liveLocationInput.trim()) {
      updateShipmentStatus(liveShipment.id, liveShipment.status, liveLocationInput.trim());
      setLiveLocationInput('');
    }
  };

  const handleReportDelay = () => {
    if (delayReasonInput.trim() || newEtaInput.trim()) {
      reportDelay(liveShipment.id, newEtaInput, delayReasonInput);
      setDelayReasonInput('');
      setNewEtaInput('');
    }
  };

  const handleCancelShipment = () => {
    cancelShipment(liveShipment.id, cancelReasonInput || 'Cancelled by dispatcher');
    setCancelReasonInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col my-auto">
        
        {/* Header */}
        <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg text-white font-mono bg-slate-900 px-3 py-1 rounded-xl border border-slate-800">
                #{liveShipment.trackingNumber}
              </span>
              <span className="px-3 py-1 rounded-xl text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                {liveShipment.priority} Priority
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">{liveShipment.cargoDescription}</p>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 overflow-y-auto custom-scrollbar flex-1">
          
          {/* Status Timeline Bar */}
          <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Live Delivery Route Timeline</h3>
            
            <div className="grid grid-cols-5 gap-2 pt-2">
              {STAGES.map((stageTitle, idx) => {
                const isCompleted = currentStep >= idx;
                const isCurrent = currentStep === idx;

                return (
                  <div key={idx} className="flex flex-col items-center text-center space-y-2">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                        isCompleted
                          ? 'bg-amber-600 border-amber-500 text-white shadow-lg shadow-amber-600/30'
                          : 'bg-slate-900 border-slate-800 text-slate-600'
                      }`}
                    >
                      {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                    </div>
                    <span
                      className={`text-[10px] font-semibold leading-tight ${
                        isCurrent
                          ? 'text-amber-300 font-bold'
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

          {/* Current Location Banner */}
          {liveShipment.currentLocation && (
            <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5">
                <Navigation className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase font-bold">Current Telemetry Location</span>
                  <span className="font-bold text-slate-100">{liveShipment.currentLocation}</span>
                </div>
              </div>
              <span className="text-[10px] text-cyan-300 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/20">
                Live GPS Active
              </span>
            </div>
          )}

          {/* Route & Cargo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            
            {/* Origin & Destination */}
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
              <h4 className="font-bold text-amber-400 flex items-center gap-1.5 uppercase text-[10px]">
                <MapPin className="w-3.5 h-3.5" />
                Origin & Destination
              </h4>
              <div className="space-y-2">
                <div>
                  <span className="text-slate-500 block text-[10px]">Origin City & Warehouse:</span>
                  <span className="font-semibold text-slate-200">{liveShipment.originCity} (Hub #{liveShipment.originWarehouseId})</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Delivery Address:</span>
                  <span className="font-semibold text-slate-200">{liveShipment.deliveryAddress}</span>
                </div>
              </div>
            </div>

            {/* Consignee Info */}
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
              <h4 className="font-bold text-cyan-400 flex items-center gap-1.5 uppercase text-[10px]">
                <User className="w-3.5 h-3.5" />
                Consignee Details
              </h4>
              <div className="space-y-2">
                <div>
                  <span className="text-slate-500 block text-[10px]">Recipient Name:</span>
                  <span className="font-semibold text-slate-200">{liveShipment.consigneeName}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Contact Phone:</span>
                  <span className="font-semibold text-slate-200">{liveShipment.consigneePhone}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Cargo Mass Weight:</span>
                  <span className="font-semibold text-slate-200">{liveShipment.weightKg} kg</span>
                </div>
              </div>
            </div>

          </div>

          {/* Assigned Driver & Vehicle Details */}
          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3 text-xs">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-bold text-violet-400 flex items-center gap-1.5 uppercase text-[10px]">
                <Truck className="w-3.5 h-3.5" />
                Assigned Fleet Telemetry
              </h4>
              {role === 'admin' && !isTerminal && liveShipment.driverName && (
                <button
                  onClick={() => unassignShipment(liveShipment.id)}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-rose-950/50 text-slate-300 hover:text-rose-300 border border-slate-800 text-[11px] font-semibold transition-colors"
                >
                  <UserMinus className="w-3 h-3" />
                  Unassign
                </button>
              )}
            </div>

            {liveShipment.driverName ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-900 p-3 rounded-xl">
                <div>
                  <span className="text-slate-500 block text-[10px]">Driver Name:</span>
                  <span className="font-bold text-slate-100">{liveShipment.driverName}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Driver Phone:</span>
                  <span className="font-semibold text-slate-300">{liveShipment.driverPhone}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Assigned Vehicle:</span>
                  <span className="font-bold text-emerald-400">{liveShipment.vehiclePlate} ({liveShipment.vehicleModel})</span>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-slate-400 text-xs">No driver currently assigned to this shipment.</p>
                {role === 'admin' && !isTerminal && (
                  <div className="flex flex-col sm:flex-row gap-2">
                    <select
                      value={selectedDriverId}
                      onChange={(e) => setSelectedDriverId(e.target.value)}
                      className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200"
                    >
                      <option value="">Select Driver...</option>
                      {drivers.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name} ({d.status})
                        </option>
                      ))}
                    </select>

                    <select
                      value={selectedVehicleId}
                      onChange={(e) => setSelectedVehicleId(e.target.value)}
                      className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200"
                    >
                      <option value="">Select Vehicle...</option>
                      {vehicles.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.plateNumber} ({v.model})
                        </option>
                      ))}
                    </select>

                    <button
                      onClick={handleAssign}
                      disabled={!selectedDriverId || !selectedVehicleId}
                      className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl text-xs disabled:opacity-50"
                    >
                      Assign Fleet
                    </button>

                    <button
                      onClick={() => autoAssignBestMatch(liveShipment.id)}
                      className="flex items-center justify-center gap-1 px-3 py-2 bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/30 font-bold rounded-xl text-xs"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Auto-Assign
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Delay or Cancellation Notice */}
          {liveShipment.delayReason && (
            <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-2xl text-xs text-amber-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span><strong>Delay Notice:</strong> {liveShipment.delayReason} (ETA: {liveShipment.estimatedArrival})</span>
            </div>
          )}

          {liveShipment.status === 'Cancelled' && (
            <div className="p-3 bg-rose-950/30 border border-rose-500/30 rounded-2xl text-xs text-rose-200 flex items-center gap-2">
              <Ban className="w-4 h-4 text-rose-400 flex-shrink-0" />
              <span><strong>Cancelled:</strong> {liveShipment.cancellationReason ?? 'Cancelled by dispatcher'} ({liveShipment.cancelledAt})</span>
            </div>
          )}

          {/* Proof of Delivery Details if Delivered */}
          {liveShipment.proofOfDelivery && (
            <div className="p-4 bg-emerald-950/20 border border-emerald-500/30 rounded-2xl space-y-2 text-xs">
              <div className="flex items-center gap-2 font-bold text-emerald-400">
                <FileCheck className="w-4 h-4" />
                Proof of Delivery (POD) Verified
              </div>
              <p className="text-slate-300">Recipient Signature: <span className="font-bold text-white">{liveShipment.proofOfDelivery.recipientName}</span></p>
              <p className="text-slate-400">Delivered At: {liveShipment.proofOfDelivery.deliveredAt}</p>
              <p className="text-slate-300 italic">"{liveShipment.proofOfDelivery.notes}"</p>
            </div>
          )}

          {/* Dispatcher Location Update, Delay & Cancel Controls */}
          {role === 'admin' && !isTerminal && (
            <div className="pt-3 border-t border-slate-800 space-y-3">
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-300">Update Telemetry Location</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={liveLocationInput}
                    onChange={(e) => setLiveLocationInput(e.target.value)}
                    placeholder="e.g. Interstate 80 East, Near Mile Marker 42..."
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-200"
                  />
                  <button
                    onClick={handleUpdateLocation}
                    className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl text-xs"
                  >
                    Update GPS
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                  <label className="block text-[11px] font-bold text-amber-300">Report Delay</label>
                  <input
                    type="text"
                    value={newEtaInput}
                    onChange={(e) => setNewEtaInput(e.target.value)}
                    placeholder="New ETA (optional)"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={delayReasonInput}
                      onChange={(e) => setDelayReasonInput(e.target.value)}
                      placeholder="Delay reason..."
                      className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200"
                    />
                    <button
                      onClick={handleReportDelay}
                      disabled={!delayReasonInput.trim() && !newEtaInput.trim()}
                      className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl text-xs disabled:opacity-50"
                    >
                      Delay
                    </button>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                  <label className="block text-[11px] font-bold text-rose-300">Cancel Shipment</label>
                  <div className="flex gap-2 pt-7">
                    <input
                      type="text"
                      value={cancelReasonInput}
                      onChange={(e) => setCancelReasonInput(e.target.value)}
                      placeholder="Cancellation reason..."
                      className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200"
                    />
                    <button
                      onClick={handleCancelShipment}
                      className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Dispatched: {liveShipment.dispatchedAt}</span>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white"
          >
            Close Window
          </button>
        </div>

      </div>
    </div>
  );
};
