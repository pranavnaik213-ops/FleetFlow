'use client';

import React, { useState } from 'react';
import { useFleetContext } from '@/context/FleetContext';
import { VehicleStatus, DriverStatus } from '@/types';
import { Truck, Layers, Fuel, HeartPulse, UserCheck, ShieldCheck, Gauge, Wrench } from 'lucide-react';

export default function FleetAdminPage() {
  const { vehicles, drivers, updateVehicleStatus } = useFleetContext();
  const [activeTab, setActiveTab] = useState<'vehicles' | 'drivers'>('vehicles');

  return (
    <div className="space-y-8">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-amber-950/40 to-slate-900 border border-slate-800 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-600/20 border border-amber-500/30 text-amber-400 flex items-center justify-center text-3xl shadow-lg">
            <Truck className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-white">Fleet Telemetry & Drivers</h1>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Operations Directory
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Monitor truck fuel telemetry, vehicle maintenance health, mileage logs, and driver SLA ratings.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-950/40 border border-amber-500/30 text-amber-300 text-xs font-bold">
          <Gauge className="w-4 h-4 text-amber-400" />
          Fleet Units Active: {vehicles.length}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
          <button
            onClick={() => setActiveTab('vehicles')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'vehicles'
                ? 'bg-amber-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Truck className="w-3.5 h-3.5" />
            Vehicles Telemetry ({vehicles.length})
          </button>

          <button
            onClick={() => setActiveTab('drivers')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'drivers'
                ? 'bg-amber-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            Driver Performance ({drivers.length})
          </button>
        </div>
      </div>

      {/* TAB 1: VEHICLES TELEMETRY TABLE */}
      {activeTab === 'vehicles' && (
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 backdrop-blur-xl space-y-6">
          <div className="pb-3 border-b border-slate-800">
            <h2 className="text-base font-bold text-slate-100">Vehicle Fleet Status & Telemetry</h2>
            <p className="text-xs text-slate-400">Track fuel %, engine health rating, and current operational route status.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                <tr>
                  <th className="p-4">Vehicle Model & License Plate</th>
                  <th className="p-4">Vehicle Type</th>
                  <th className="p-4">Location Hub</th>
                  <th className="p-4">Fuel / Energy %</th>
                  <th className="p-4">Engine Health</th>
                  <th className="p-4">Mileage (KM)</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {vehicles.map((v) => (
                  <tr key={v.id} className="hover:bg-slate-950/40 transition-colors">
                    
                    <td className="p-4">
                      <p className="font-bold text-slate-100">{v.model}</p>
                      <p className="text-[11px] font-mono text-amber-400 font-bold">{v.plateNumber}</p>
                    </td>

                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-md text-[10px] font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                        {v.type}
                      </span>
                    </td>

                    <td className="p-4 text-slate-300">{v.locationCity}</td>

                    {/* Fuel Progress Bar */}
                    <td className="p-4">
                      <div className="w-28 space-y-1">
                        <div className="flex justify-between text-[10px] font-bold">
                          <span className="text-slate-400 flex items-center gap-1">
                            <Fuel className="w-3 h-3 text-amber-400" />
                            Fuel
                          </span>
                          <span className="text-amber-300">{v.fuelPercent}%</span>
                        </div>
                        <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800">
                          <div
                            className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full"
                            style={{ width: `${v.fuelPercent}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* Engine Health Progress Bar */}
                    <td className="p-4">
                      <div className="w-28 space-y-1">
                        <div className="flex justify-between text-[10px] font-bold">
                          <span className="text-slate-400 flex items-center gap-1">
                            <HeartPulse className="w-3 h-3 text-emerald-400" />
                            Health
                          </span>
                          <span className="text-emerald-400">{v.healthPercent}%</span>
                        </div>
                        <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800">
                          <div
                            className="h-full bg-emerald-500 rounded-full"
                            style={{ width: `${v.healthPercent}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    <td className="p-4 font-mono text-slate-300">{v.mileageKm.toLocaleString()} km</td>

                    <td className="p-4">
                      <span
                        className={`px-2.5 py-1 rounded-md text-[10px] font-bold border ${
                          v.status === 'On Route'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                            : v.status === 'Idle'
                            ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                            : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                        }`}
                      >
                        {v.status}
                      </span>
                    </td>

                    <td className="p-4 text-right">
                      <select
                        value={v.status}
                        onChange={(e) => updateVehicleStatus(v.id, e.target.value as VehicleStatus)}
                        className="bg-slate-950 text-slate-200 border border-slate-800 rounded-xl px-2.5 py-1 text-xs outline-none cursor-pointer"
                      >
                        <option value="On Route">On Route</option>
                        <option value="Idle">Idle</option>
                        <option value="In Maintenance">In Maintenance</option>
                      </select>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      )}

      {/* TAB 2: DRIVERS DIRECTORY TABLE */}
      {activeTab === 'drivers' && (
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 backdrop-blur-xl space-y-6">
          <div className="pb-3 border-b border-slate-800">
            <h2 className="text-base font-bold text-slate-100">Driver Roster & SLA Ratings</h2>
            <p className="text-xs text-slate-400">Driver profiles, active duty status, and historical on-time delivery rates.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                <tr>
                  <th className="p-4">Driver Name</th>
                  <th className="p-4">CDL License</th>
                  <th className="p-4">Contact Phone</th>
                  <th className="p-4">Rating</th>
                  <th className="p-4">Total Deliveries</th>
                  <th className="p-4">On-Time SLA Rate</th>
                  <th className="p-4">Duty Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {drivers.map((d) => (
                  <tr key={d.id} className="hover:bg-slate-950/40 transition-colors">
                    
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{d.photo}</span>
                        <div>
                          <p className="font-bold text-slate-100">{d.name}</p>
                          <p className="text-[10px] text-slate-400">ID: {d.id}</p>
                        </div>
                      </div>
                    </td>

                    <td className="p-4 font-mono text-slate-300">{d.licenseNumber}</td>

                    <td className="p-4 text-slate-300">{d.phone}</td>

                    <td className="p-4 font-bold text-amber-400">★ {d.rating}</td>

                    <td className="p-4 font-bold text-white">{d.totalDeliveries} completed</td>

                    <td className="p-4 font-bold text-emerald-400">{d.onTimeRate}%</td>

                    <td className="p-4">
                      <span
                        className={`px-2.5 py-1 rounded-md text-[10px] font-bold border ${
                          d.status === 'In Transit'
                            ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
                            : d.status === 'On Duty'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                            : 'bg-slate-800 text-slate-400 border-slate-700'
                        }`}
                      >
                        {d.status}
                      </span>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      )}

    </div>
  );
}
