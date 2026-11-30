'use client';

import React from 'react';
import { useFleetContext } from '@/context/FleetContext';
import { Truck, Navigation, CheckCircle2, Clock, Gauge, Scale } from 'lucide-react';

export const FleetTelemetryCards: React.FC = () => {
  const { shipments, vehicles, getFleetAnalytics } = useFleetContext();
  const analytics = getFleetAnalytics();

  const inTransitCount = shipments.filter((s) => s.status === 'In Transit').length;
  const totalCargoWeightTons = (analytics.totalWeightInTransitKg / 1000).toFixed(1);

  const activeVehicles = vehicles.filter((v) => v.status === 'On Route').length;
  const fleetUtilizationRate =
    vehicles.length > 0 ? Math.round((activeVehicles / vehicles.length) * 100) : 0;

  const STATS = [
    {
      title: 'Active Shipments',
      value: analytics.activeShipments,
      subtitle: `${inTransitCount} in transit · ${analytics.delayedShipments} delayed`,
      icon: Navigation,
      color: 'from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30'
    },
    {
      title: 'Fleet Utilization',
      value: `${fleetUtilizationRate}%`,
      subtitle: `${activeVehicles} of ${vehicles.length} trucks on route · ${analytics.maintenanceVehiclesCount} in maint.`,
      icon: Gauge,
      color: 'from-cyan-500/20 to-teal-500/20 text-cyan-400 border-cyan-500/30'
    },
    {
      title: 'On-Time Delivery Rate',
      value: `${analytics.averageDriverOnTimeRate}%`,
      subtitle: `Hub utilization: ${analytics.warehouseUtilizationPercent}%`,
      icon: CheckCircle2,
      color: 'from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30'
    },
    {
      title: 'Active Freight Weight',
      value: `${totalCargoWeightTons} Tons`,
      subtitle: `${analytics.deliveredShipments} delivered · ${analytics.cancelledShipments} cancelled`,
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
