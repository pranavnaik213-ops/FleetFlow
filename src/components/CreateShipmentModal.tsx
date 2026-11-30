'use client';

import React, { useState, useRef } from 'react';
import { useFleetContext } from '@/context/FleetContext';
import { PriorityLevel } from '@/types';
import { X, Navigation, Package, Truck, User, Send, MapPin } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

interface CreateShipmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateShipmentModal: React.FC<CreateShipmentModalProps> = ({ isOpen, onClose }) => {
  const { warehouses, drivers, vehicles, createShipment } = useFleetContext();

  const [senderName, setSenderName] = useState('Global Tech Systems');
  const [originWarehouseId, setOriginWarehouseId] = useState(warehouses[0]?.id || 'wh-1');
  const [consigneeName, setConsigneeName] = useState('');
  const [consigneePhone, setConsigneePhone] = useState('+1 (555) 000-1122');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [cargoDescription, setCargoDescription] = useState('');
  const [weightKg, setWeightKg] = useState(500);
  const [priority, setPriority] = useState<PriorityLevel>('Express');
  const [driverId, setDriverId] = useState('');
  const [vehicleId, setVehicleId] = useState('');
  const [estimatedArrival, setEstimatedArrival] = useState('2026-09-03 16:00');
  const [honeypot, setHoneypot] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const lastSubmitRef = useRef<number>(0);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    // Bot / spam protection: honeypot & rate-limit
    if (honeypot.trim().length > 0) return;
    const now = Date.now();
    if (now - lastSubmitRef.current < 3000) {
      setValidationError('Please wait a few seconds before submitting another shipment.');
      return;
    }

    // Field validation
    if (!senderName.trim() || !consigneeName.trim()) {
      setValidationError('Sender and consignee names are required.');
      return;
    }
    if (!/^[+\d\s().-]{7,20}$/.test(consigneePhone.trim())) {
      setValidationError('Please enter a valid consignee phone number.');
      return;
    }
    if (!deliveryAddress.trim() || !destinationCity.trim() || !cargoDescription.trim()) {
      setValidationError('Delivery address, destination city, and cargo description are required.');
      return;
    }
    const parsedWeight = Number(weightKg);
    if (!Number.isFinite(parsedWeight) || parsedWeight <= 0 || parsedWeight > 40000) {
      setValidationError('Cargo weight must be between 1 kg and 40,000 kg.');
      return;
    }

    lastSubmitRef.current = now;
    const originWh = warehouses.find((w) => w.id === originWarehouseId);
    const assignedDriver = drivers.find((d) => d.id === driverId);
    const assignedVehicle = vehicles.find((v) => v.id === vehicleId);

    createShipment({
      senderName: senderName.trim(),
      originWarehouseId,
      originCity: originWh?.city || 'Chicago, IL',
      consigneeName: consigneeName.trim(),
      consigneePhone: consigneePhone.trim(),
      deliveryAddress: deliveryAddress.trim(),
      destinationCity: destinationCity.trim(),
      cargoDescription: cargoDescription.trim(),
      weightKg: parsedWeight,
      priority,
      driverId: assignedDriver?.id,
      driverName: assignedDriver?.name,
      driverPhone: assignedDriver?.phone,
      vehicleId: assignedVehicle?.id,
      vehiclePlate: assignedVehicle?.plateNumber,
      vehicleModel: assignedVehicle?.model,
      estimatedArrival
    });

    trackEvent('shipment_created', { priority, weight_kg: parsedWeight });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col my-auto">
        
        {/* Header */}
        <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-500/10 rounded-xl text-amber-400 border border-amber-500/20">
              <Navigation className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">Create New Freight Shipment</h2>
              <p className="text-xs text-amber-400 font-semibold">Dispatcher Route Configurator</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto custom-scrollbar flex-1 text-xs">
          {/* Honeypot field for bot/spam protection */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="companyWebsite">Company Website</label>
            <input
              id="companyWebsite"
              name="companyWebsite"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          {validationError && (
            <div role="alert" className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs font-semibold">
              {validationError}
            </div>
          )}
          
          {/* Origin & Priority */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Sender Company Name *</label>
              <input
                type="text"
                required
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Origin Warehouse Hub *</label>
              <select
                value={originWarehouseId}
                onChange={(e) => setOriginWarehouseId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100"
              >
                {warehouses.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.name} ({w.city})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Consignee Info */}
          <div className="space-y-3 pt-2 border-t border-slate-800/80">
            <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">Consignee & Destination</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Consignee Recipient Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Apex Industrial Center"
                  value={consigneeName}
                  onChange={(e) => setConsigneeName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Consignee Phone Number</label>
                <input
                  type="text"
                  value={consigneePhone}
                  onChange={(e) => setConsigneePhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-300 mb-1">Delivery Address *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 1044 Tech Ridge Blvd, Austin TX 78753"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Destination City *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Austin, TX"
                  value={destinationCity}
                  onChange={(e) => setDestinationCity(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Estimated Arrival (ETA)</label>
                <input
                  type="text"
                  value={estimatedArrival}
                  onChange={(e) => setEstimatedArrival(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100"
                />
              </div>
            </div>
          </div>

          {/* Cargo Specs & Priority */}
          <div className="space-y-3 pt-2 border-t border-slate-800/80">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">Cargo Specifications</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-300 mb-1">Cargo Description *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. High-Density Microchips & Fiber Cables"
                  value={cargoDescription}
                  onChange={(e) => setCargoDescription(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Weight (KG)</label>
                <input
                  type="number"
                  step="50"
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Priority Level</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as PriorityLevel)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100"
                >
                  <option value="Standard">Standard</option>
                  <option value="Express">Express</option>
                  <option value="Overnight">Overnight</option>
                  <option value="Critical Freight">Critical Freight</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Assign Driver (Optional)</label>
                <select
                  value={driverId}
                  onChange={(e) => setDriverId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100"
                >
                  <option value="">Unassigned</option>
                  {drivers.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.status})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Assign Vehicle (Optional)</label>
                <select
                  value={vehicleId}
                  onChange={(e) => setVehicleId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-slate-100"
                >
                  <option value="">Unassigned</option>
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.plateNumber} ({v.model})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Submit CTA */}
          <div className="pt-3 flex justify-end gap-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-xl shadow-amber-500/25 hover:brightness-110 transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              Dispatch Shipment
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
