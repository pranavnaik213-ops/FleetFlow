'use client';

import React from 'react';
import { Shipment } from '@/types';
import { useFleetContext } from '@/context/FleetContext';
import { MapPin, ArrowRight, Truck, User, Clock, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';

interface ShipmentCardProps {
  shipment: Shipment;
  onSelect: (shipment: Shipment) => void;
}

export const ShipmentCard: React.FC<ShipmentCardProps> = ({ shipment, onSelect }) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'In Transit':
        return 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30';
      case 'Picked Up':
        return 'bg-violet-500/10 text-violet-300 border-violet-500/30';
      case 'Assigned':
        return 'bg-amber-500/10 text-amber-300 border-amber-500/30';
      case 'Pending Assignment':
        return 'bg-slate-800 text-slate-400 border-slate-700';
      case 'Cancelled':
        return 'bg-slate-900 text-slate-500 border-slate-700 line-through';
      default:
        return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'Critical Freight':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/30';
      case 'Overnight':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      case 'Express':
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(shipment)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(shipment);
        }
      }}
      className="group relative bg-slate-900/90 hover:bg-slate-900 border border-white/[0.08] hover:border-amber-500/40 rounded-2xl p-5 transition-colors cursor-pointer flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
    >
      
      <div>
        
        {/* Top Bar: Tracking Number & Priority */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-sm text-white tracking-wide font-mono bg-slate-950 px-3 py-1 rounded-xl border border-slate-800">
              #{shipment.trackingNumber}
            </span>
            <span className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${getPriorityBadge(shipment.priority)}`}>
              {shipment.priority}
            </span>
          </div>

          <span className={`px-3 py-1 rounded-xl text-xs font-bold border ${getStatusBadge(shipment.status)}`}>
            {shipment.status}
          </span>
        </div>

        {/* Route Cities Visualizer */}
        <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 mb-4">
          <div className="flex items-center justify-between gap-2 text-xs">
            
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-semibold">Origin</p>
                <p className="font-bold text-slate-200">{shipment.originCity}</p>
              </div>
            </div>

            <div className="flex-1 flex flex-col items-center px-2">
              <span className="text-[10px] text-slate-500 font-mono">{shipment.weightKg} kg</span>
              <div className="w-full flex items-center gap-1 my-0.5">
                <div className="h-[2px] flex-1 bg-gradient-to-r from-amber-500 to-cyan-500 rounded-full" />
                <ArrowRight className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
              </div>
            </div>

            <div className="flex items-center gap-2 text-right">
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-semibold">Destination</p>
                <p className="font-bold text-slate-200">{shipment.destinationCity}</p>
              </div>
              <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0" />
            </div>

          </div>
        </div>

        {/* Consignee & Cargo Details */}
        <div className="space-y-2 mb-4 text-xs">
          <p className="font-bold text-slate-100 line-clamp-1">{shipment.cargoDescription}</p>
          <p className="text-slate-400 truncate">Consignee: <span className="text-slate-300 font-medium">{shipment.consigneeName}</span></p>
        </div>

      </div>

      {/* Footer: Driver & ETA */}
      <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
        
        {shipment.driverName ? (
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-orange-600/20 text-orange-400 border border-orange-500/30 flex items-center justify-center font-bold text-xs">
              👨‍✈️
            </div>
            <div>
              <p className="font-bold text-slate-200 leading-tight">{shipment.driverName}</p>
              <p className="text-[10px] text-slate-400">{shipment.vehiclePlate}</p>
            </div>
          </div>
        ) : (
          <span className="text-slate-500 text-[11px] italic">Unassigned Driver</span>
        )}

        <div className="text-right">
          <span className="text-[10px] text-slate-500 block">ETA</span>
          <span className="font-bold text-amber-300 flex items-center gap-1">
            <Clock className="w-3 h-3 text-amber-400" />
            {shipment.estimatedArrival.split(' ')[1]}
          </span>
        </div>

      </div>

    </div>
  );
};
