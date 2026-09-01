'use client';

import React from 'react';
import { useFleetContext } from '@/context/FleetContext';
import { Truck, Navigation, CheckCircle2, Clock, Gauge, Scale } from 'lucide-react';

export const FleetTelemetryCards: React.FC = () => {
  const { shipments, vehicles, drivers } = useFleetContext();

  const activeShipments = shipments.filter((s) => s.status !== 'Delivered').length;
  const inTransitCount = shipments.filter((s) => s.status === 'In Transit').length;
  const deliveredCount = shipments.filter((s) => s.status === 'Delivered').length;

  const totalCargoWeightTons = (
    shipments.reduce((sum, s) => sum + s.weightKg, 0) / 1000
  ).toFixed(1);

  const activeVehicles = vehicles.filter((v) => v.status === 'On Route').length;
  const fleetUtilizationRate = Math.round((activeVehicles / vehicles.length) * 100);

  const STATS = [
    {
      title: 'Active Shipments',
      value: activeShipments,
      subtitle: `${inTransitCount} vehicles currently in transit`,
      icon: Navigation,
      color: 'from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30'
    },
    {
      title: 'Fleet Utilization',
      value: `${fleetUtilizationRate}%`,
      subtitle: `${activeVehicles} of ${vehicles.length} trucks on route`,
      icon: Gauge,
      color: 'from-cyan-500/20 to-teal-500/20 text-cyan-400 border-cyan-500/30'
    },
    {
      title: 'On-Time Delivery Rate',
      value: '98.4%',
      subtitle: 'Based on SLA arrival windows',
      icon: CheckCircle2,
      color: 'from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30'
    },
    {
      title: 'Total Freight Weight',
      value: `${totalCargoWeightTons} Tons`,
      subtitle: 'Dispatched cargo volume',
      icon: Scale,
      color: 'from-violet-500/20 to-purple-500/20 text-violet-300 border-violet-500/30'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {STATS.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <div
            key={i}
            className={`p-5 rounded-3xl bg-gradient-to-br border backdrop-blur-xl shadow-lg ${stat.color} bg-slate-900/80`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-300">{stat.title}</span>
              <div className="p-2.5 rounded-xl bg-slate-950/60">
                <Icon className="w-4 h-4" />
              </div>
            </div>
            <div className="text-3xl font-extrabold text-white tracking-tight mb-1">{stat.value}</div>
            <p className="text-[11px] text-slate-400">{stat.subtitle}</p>
          </div>
        );
      })}
    </div>
  );
};
