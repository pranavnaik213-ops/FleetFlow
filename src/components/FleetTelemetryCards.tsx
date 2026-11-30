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
      accent: 'text-amber-400'
    },
    {
      title: 'Fleet Utilization',
      value: `${fleetUtilizationRate}%`,
      subtitle: `${activeVehicles} of ${vehicles.length} trucks on route · ${analytics.maintenanceVehiclesCount} in maint.`,
      icon: Gauge,
      accent: 'text-slate-300'
    },
    {
      title: 'On-Time Delivery Rate',
      value: `${analytics.averageDriverOnTimeRate}%`,
      subtitle: `Hub utilization: ${analytics.warehouseUtilizationPercent}%`,
      icon: CheckCircle2,
      accent: 'text-emerald-400'
    },
    {
      title: 'Active Freight Weight',
      value: `${totalCargoWeightTons} Tons`,
      subtitle: `${analytics.deliveredShipments} delivered · ${analytics.cancelledShipments} cancelled`,
      icon: Scale,
      accent: 'text-slate-300'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {STATS.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <div
            key={i}
            className="p-5 rounded-2xl bg-slate-900/90 border border-white/[0.08]"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-slate-400">{stat.title}</span>
              <Icon className={`w-4 h-4 ${stat.accent}`} strokeWidth={1.75} aria-hidden="true" />
            </div>
            <div className="text-2xl font-semibold text-slate-50 tracking-tight tabular-nums mb-1">
              {stat.value}
            </div>
            <p className="text-xs text-slate-400 tabular-nums">{stat.subtitle}</p>
          </div>
        );
      })}
    </div>
  );
};
