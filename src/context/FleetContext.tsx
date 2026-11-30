'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserRole,
  Shipment,
  ShipmentStatus,
  PriorityLevel,
  Driver,
  Vehicle,
  WarehouseHub,
  ProofOfDelivery,
  FilterState,
  VehicleStatus,
  FleetAnalytics
} from '@/types';
import {
  INITIAL_WAREHOUSES,
  INITIAL_DRIVERS,
  INITIAL_VEHICLES,
  INITIAL_SHIPMENTS
} from '@/data/mockData';

interface ToastState {
  id: number;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface FleetContextType {
  role: UserRole;
  authenticated: boolean;
  sessionEmail: string | null;
  refreshSession: () => Promise<void>;
  logout: () => Promise<void>;
  selectedDriverId: string;
  setSelectedDriverId: (id: string) => void;
  shipments: Shipment[];
  drivers: Driver[];
  vehicles: Vehicle[];
  warehouses: WarehouseHub[];
  filters: FilterState;
  toasts: ToastState[];
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  createShipment: (
    data: Omit<
      Shipment,
      'id' | 'trackingNumber' | 'dispatchedAt' | 'status' | 'currentLocation' | 'proofOfDelivery'
    >
  ) => void;
  assignDriverAndVehicle: (shipmentId: string, driverId: string, vehicleId: string) => void;
  unassignShipment: (shipmentId: string) => void;
  reassignShipment: (shipmentId: string, driverId: string, vehicleId: string) => void;
  autoAssignBestMatch: (shipmentId: string) => boolean;
  updateShipmentStatus: (shipmentId: string, status: ShipmentStatus, location?: string) => void;
  reportDelay: (shipmentId: string, newEstimatedArrival: string, reason: string) => void;
  cancelShipment: (shipmentId: string, reason: string) => void;
  submitProofOfDelivery: (
    shipmentId: string,
    recipientName: string,
    signatureText: string,
    notes: string
  ) => void;
  updateVehicleStatus: (vehicleId: string, status: VehicleStatus) => void;
  refuelVehicle: (vehicleId: string, amount?: number) => void;
  completeMaintenance: (vehicleId: string) => void;
  addDriver: (data: Omit<Driver, 'id' | 'totalDeliveries' | 'onTimeRate' | 'rating' | 'status'>) => void;
  addVehicle: (data: Omit<Vehicle, 'id' | 'status'>) => void;
  getFleetAnalytics: () => FleetAnalytics;
  exportShipmentsToCsv: (targetShipments?: Shipment[]) => void;
  resetDemoData: () => void;
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  removeToast: (id: number) => void;
  filteredShipments: Shipment[];
}

const DEFAULT_FILTERS: FilterState = {
  query: '',
  status: 'All',
  priority: 'All',
  originCity: 'All'
};

const FleetContext = createContext<FleetContextType | undefined>(undefined);

export const FleetProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<UserRole>('customer');
  const [authenticated, setAuthenticated] = useState(false);
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [selectedDriverId, setSelectedDriverId] = useState<string>('drv-101');
  const [warehouses, setWarehouses] = useState<WarehouseHub[]>(INITIAL_WAREHOUSES);
  const [drivers, setDrivers] = useState<Driver[]>(INITIAL_DRIVERS);
  const [vehicles, setVehicles] = useState<Vehicle[]>(INITIAL_VEHICLES);
  const [shipments, setShipments] = useState<Shipment[]>(INITIAL_SHIPMENTS);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [toasts, setToasts] = useState<ToastState[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const refreshSession = async () => {
    try {
      const res = await fetch('/api/auth/session', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      setAuthenticated(Boolean(data.authenticated));
      setSessionEmail(data.email ?? null);
      if (data.role === 'admin' || data.role === 'driver' || data.role === 'customer') {
        setRoleState(data.role);
      }
      if (typeof data.driverId === 'string' && data.driverId) {
        setSelectedDriverId(data.driverId);
      }
    } catch {
      // Fail closed to least-privilege customer view
      setAuthenticated(false);
      setRoleState('customer');
      setSessionEmail(null);
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // ignore network error
    }
    setAuthenticated(false);
    setRoleState('customer');
    setSessionEmail(null);
    showToast('Signed out', 'info');
  };

  // Load verified session from server + operational demo data from localStorage
  useEffect(() => {
    refreshSession();
    try {
      // Clean up any legacy client-trusted role keys
      localStorage.removeItem('fleetflow_role');
      localStorage.removeItem('fleetflow_driver_id');

      const savedWh = localStorage.getItem('fleetflow_warehouses');
      if (savedWh) setWarehouses(JSON.parse(savedWh));

      const savedDrivers = localStorage.getItem('fleetflow_drivers');
      if (savedDrivers) setDrivers(JSON.parse(savedDrivers));

      const savedVehicles = localStorage.getItem('fleetflow_vehicles');
      if (savedVehicles) setVehicles(JSON.parse(savedVehicles));

      const savedShipments = localStorage.getItem('fleetflow_shipments');
      if (savedShipments) setShipments(JSON.parse(savedShipments));
    } catch (e) {
      console.error('Error loading data from localStorage', e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save operational data to localStorage (never role/auth state)
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('fleetflow_warehouses', JSON.stringify(warehouses));
      localStorage.setItem('fleetflow_drivers', JSON.stringify(drivers));
      localStorage.setItem('fleetflow_vehicles', JSON.stringify(vehicles));
      localStorage.setItem('fleetflow_shipments', JSON.stringify(shipments));
    } catch (e) {
      console.error('Error saving data to localStorage', e);
    }
  }, [warehouses, drivers, vehicles, shipments, isLoaded]);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  const adjustWarehouseLoad = (warehouseId: string, weightDeltaKg: number, countDelta: number) => {
    const tonsDelta = weightDeltaKg / 1000;
    setWarehouses((prev) =>
      prev.map((wh) =>
        wh.id === warehouseId
          ? {
              ...wh,
              activeShipmentsCount: Math.max(0, wh.activeShipmentsCount + countDelta),
              currentVolumeTons: Math.max(
                0,
                Math.round((wh.currentVolumeTons + tonsDelta) * 100) / 100
              )
            }
          : wh
      )
    );
  };

  const releaseDriverAndVehicle = (driverId?: string, vehicleId?: string) => {
    if (driverId) {
      setDrivers((prev) =>
        prev.map((d) =>
          d.id === driverId ? { ...d, status: 'On Duty', assignedVehicleId: undefined } : d
        )
      );
    }
    if (vehicleId) {
      setVehicles((prev) =>
        prev.map((v) =>
          v.id === vehicleId ? { ...v, status: 'Idle', assignedDriverId: undefined } : v
        )
      );
    }
  };

  // Dispatcher Actions
  const createShipment = (
    data: Omit<
      Shipment,
      'id' | 'trackingNumber' | 'dispatchedAt' | 'status' | 'currentLocation' | 'proofOfDelivery'
    >
  ) => {
    if (!Number.isInteger(data.weightKg) || data.weightKg < 1 || data.weightKg > 40000) {
      showToast('Cargo weight must be a whole number between 1 and 40,000 kg', 'error');
      return;
    }

    const trackingNumber = `FF-${Math.floor(90000 + Math.random() * 9000)}`;
    const newShipment: Shipment = {
      ...data,
      id: `shp-${Date.now()}`,
      trackingNumber,
      dispatchedAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      status: data.driverId ? 'Assigned' : 'Pending Assignment',
      currentLocation: `${data.originCity} Hub Dispatch`
    };

    setShipments((prev) => [newShipment, ...prev]);
    adjustWarehouseLoad(data.originWarehouseId, data.weightKg, 1);

    showToast(`Shipment #${newShipment.trackingNumber} created and assigned tracking code`, 'success');
  };

  const assignDriverAndVehicle = (shipmentId: string, driverId: string, vehicleId: string) => {
    const driver = drivers.find((d) => d.id === driverId);
    const vehicle = vehicles.find((v) => v.id === vehicleId);

    if (!driver || !vehicle) return;

    setShipments((prev) =>
      prev.map((shp) => {
        if (shp.id === shipmentId) {
          return {
            ...shp,
            driverId: driver.id,
            driverName: driver.name,
            driverPhone: driver.phone,
            vehicleId: vehicle.id,
            vehiclePlate: vehicle.plateNumber,
            vehicleModel: vehicle.model,
            status: 'Assigned'
          };
        }
        return shp;
      })
    );

    // Update driver and vehicle status
    setDrivers((prev) => prev.map((d) => (d.id === driverId ? { ...d, status: 'In Transit', assignedVehicleId: vehicleId } : d)));
    setVehicles((prev) => prev.map((v) => (v.id === vehicleId ? { ...v, status: 'On Route', assignedDriverId: driverId } : v)));

    showToast(`Assigned ${driver.name} & Vehicle ${vehicle.plateNumber} to shipment`, 'success');
  };

  const updateShipmentStatus = (shipmentId: string, status: ShipmentStatus, location?: string) => {
    setShipments((prev) =>
      prev.map((shp) => {
        if (shp.id === shipmentId) {
          return {
            ...shp,
            status,
            currentLocation: location !== undefined ? location : shp.currentLocation
          };
        }
        return shp;
      })
    );
    showToast(`Shipment status updated to ${status}`, 'info');
  };

  const submitProofOfDelivery = (
    shipmentId: string,
    recipientName: string,
    signatureText: string,
    notes: string
  ) => {
    const targetShipment = shipments.find((s) => s.id === shipmentId);
    if (!targetShipment) return;

    const pod: ProofOfDelivery = {
      recipientName,
      signatureText,
      notes,
      deliveredAt: new Date().toISOString().replace('T', ' ').slice(0, 16)
    };

    setShipments((prev) =>
      prev.map((shp) =>
        shp.id === shipmentId
          ? {
              ...shp,
              status: 'Delivered',
              currentLocation: `Delivered to ${recipientName}`,
              proofOfDelivery: pod
            }
          : shp
      )
    );

    // Update driver total deliveries and release fleet assets
    if (targetShipment.driverId) {
      setDrivers((prev) =>
        prev.map((d) =>
          d.id === targetShipment.driverId
            ? { ...d, totalDeliveries: d.totalDeliveries + 1, status: 'On Duty', assignedVehicleId: undefined }
            : d
        )
      );
    }
    if (targetShipment.vehicleId) {
      releaseDriverAndVehicle(undefined, targetShipment.vehicleId);
    }
    adjustWarehouseLoad(targetShipment.originWarehouseId, -targetShipment.weightKg, -1);

    showToast(`Proof of delivery recorded! Shipment #${targetShipment.trackingNumber} delivered.`, 'success');
  };

  const unassignShipment = (shipmentId: string) => {
    const target = shipments.find((s) => s.id === shipmentId);
    if (!target || target.status === 'Delivered' || target.status === 'Cancelled') return;

    releaseDriverAndVehicle(target.driverId, target.vehicleId);
    setShipments((prev) =>
      prev.map((shp) =>
        shp.id === shipmentId
          ? {
              ...shp,
              driverId: undefined,
              driverName: undefined,
              driverPhone: undefined,
              vehicleId: undefined,
              vehiclePlate: undefined,
              vehicleModel: undefined,
              status: 'Pending Assignment'
            }
          : shp
      )
    );
    showToast(`Unassigned driver & vehicle from #${target.trackingNumber}`, 'info');
  };

  const reassignShipment = (shipmentId: string, driverId: string, vehicleId: string) => {
    const target = shipments.find((s) => s.id === shipmentId);
    if (!target || target.status === 'Delivered' || target.status === 'Cancelled') return;

    releaseDriverAndVehicle(target.driverId, target.vehicleId);
    assignDriverAndVehicle(shipmentId, driverId, vehicleId);
  };

  const autoAssignBestMatch = (shipmentId: string): boolean => {
    const target = shipments.find((s) => s.id === shipmentId);
    if (!target) return false;

    const availableDriver =
      drivers.find((d) => d.status === 'On Duty') ??
      drivers.find((d) => d.status !== 'In Transit');
    const availableVehicle =
      vehicles.find(
        (v) =>
          v.status === 'Idle' &&
          v.locationCity.toLowerCase() === target.originCity.toLowerCase() &&
          v.fuelPercent >= 25 &&
          v.healthPercent >= 50
      ) ??
      vehicles.find((v) => v.status === 'Idle' && v.fuelPercent >= 25 && v.healthPercent >= 50);

    if (!availableDriver || !availableVehicle) {
      showToast('No available driver or roadworthy idle vehicle found for auto-assign', 'error');
      return false;
    }

    if (target.driverId || target.vehicleId) {
      releaseDriverAndVehicle(target.driverId, target.vehicleId);
    }
    assignDriverAndVehicle(shipmentId, availableDriver.id, availableVehicle.id);
    return true;
  };

  const reportDelay = (shipmentId: string, newEstimatedArrival: string, reason: string) => {
    const target = shipments.find((s) => s.id === shipmentId);
    if (!target || target.status === 'Delivered' || target.status === 'Cancelled') return;

    setShipments((prev) =>
      prev.map((shp) =>
        shp.id === shipmentId
          ? {
              ...shp,
              status: 'Delayed',
              estimatedArrival: newEstimatedArrival.trim() || shp.estimatedArrival,
              delayReason: reason.trim() || 'Operational delay reported'
            }
          : shp
      )
    );
    showToast(`Delay reported for #${target.trackingNumber}`, 'info');
  };

  const cancelShipment = (shipmentId: string, reason: string) => {
    const target = shipments.find((s) => s.id === shipmentId);
    if (!target || target.status === 'Delivered' || target.status === 'Cancelled') return;

    releaseDriverAndVehicle(target.driverId, target.vehicleId);
    adjustWarehouseLoad(target.originWarehouseId, -target.weightKg, -1);

    const cancelledAt = new Date().toISOString().replace('T', ' ').slice(0, 16);
    setShipments((prev) =>
      prev.map((shp) =>
        shp.id === shipmentId
          ? {
              ...shp,
              status: 'Cancelled',
              cancellationReason: reason.trim() || 'Cancelled by dispatcher',
              cancelledAt
            }
          : shp
      )
    );
    showToast(`Shipment #${target.trackingNumber} cancelled`, 'info');
  };

  const updateVehicleStatus = (vehicleId: string, status: VehicleStatus) => {
    setVehicles((prev) => prev.map((v) => (v.id === vehicleId ? { ...v, status } : v)));
    showToast(`Vehicle status updated to ${status}`, 'info');
  };

  const refuelVehicle = (vehicleId: string, amount?: number) => {
    if (amount !== undefined && (!Number.isFinite(amount) || amount <= 0 || amount > 100)) {
      showToast('Invalid refuel amount', 'error');
      return;
    }
    setVehicles((prev) =>
      prev.map((v) =>
        v.id === vehicleId
          ? { ...v, fuelPercent: Math.min(100, amount !== undefined ? v.fuelPercent + amount : 100) }
          : v
      )
    );
    showToast('Vehicle refueled successfully', 'success');
  };

  const completeMaintenance = (vehicleId: string) => {
    setVehicles((prev) =>
      prev.map((v) =>
        v.id === vehicleId ? { ...v, healthPercent: 100, status: 'Idle' } : v
      )
    );
    showToast('Maintenance completed — vehicle is now Idle and at 100% health', 'success');
  };

  const addDriver = (
    data: Omit<Driver, 'id' | 'totalDeliveries' | 'onTimeRate' | 'rating' | 'status'>
  ) => {
    const newDriver: Driver = {
      ...data,
      id: `drv-${Date.now()}`,
      rating: 5.0,
      totalDeliveries: 0,
      onTimeRate: 100,
      status: 'On Duty'
    };
    setDrivers((prev) => [...prev, newDriver]);
    showToast(`Added driver ${newDriver.name} to roster`, 'success');
  };

  const addVehicle = (data: Omit<Vehicle, 'id' | 'status'>) => {
    const newVehicle: Vehicle = {
      ...data,
      id: `veh-${Date.now()}`,
      status: 'Idle'
    };
    setVehicles((prev) => [...prev, newVehicle]);
    showToast(`Added vehicle ${newVehicle.plateNumber} to fleet`, 'success');
  };

  const getFleetAnalytics = (): FleetAnalytics => {
    const activeShipmentsList = shipments.filter(
      (s) => s.status !== 'Delivered' && s.status !== 'Cancelled'
    );
    const totalCap = warehouses.reduce((sum, w) => sum + w.totalCapacityTons, 0);
    const totalVol = warehouses.reduce((sum, w) => sum + w.currentVolumeTons, 0);
    const avgOnTime =
      drivers.length > 0
        ? Math.round((drivers.reduce((sum, d) => sum + d.onTimeRate, 0) / drivers.length) * 10) / 10
        : 0;

    return {
      totalShipments: shipments.length,
      activeShipments: activeShipmentsList.length,
      deliveredShipments: shipments.filter((s) => s.status === 'Delivered').length,
      delayedShipments: shipments.filter((s) => s.status === 'Delayed').length,
      cancelledShipments: shipments.filter((s) => s.status === 'Cancelled').length,
      totalWeightInTransitKg: activeShipmentsList.reduce((sum, s) => sum + s.weightKg, 0),
      averageDriverOnTimeRate: avgOnTime,
      warehouseUtilizationPercent: totalCap > 0 ? Math.round((totalVol / totalCap) * 1000) / 10 : 0,
      lowFuelVehiclesCount: vehicles.filter((v) => v.fuelPercent < 30).length,
      maintenanceVehiclesCount: vehicles.filter((v) => v.status === 'In Maintenance').length
    };
  };

  const exportShipmentsToCsv = (targetShipments?: Shipment[]) => {
    const rows = targetShipments ?? filteredShipments;
    const escapeCsv = (val: unknown) => {
      let str = String(val ?? '');
      if (/^[=+\-@\t\r]/.test(str)) {
        str = `'${str}`;
      }
      return `"${str.replace(/"/g, '""')}"`;
    };
    const headers = [
      'Tracking Number',
      'Status',
      'Priority',
      'Sender',
      'Consignee',
      'Origin City',
      'Destination City',
      'Weight (kg)',
      'Driver',
      'Vehicle Plate',
      'Dispatched At',
      'Estimated Arrival'
    ];
    const csvLines = [
      headers.map(escapeCsv).join(','),
      ...rows.map((s) =>
        [
          s.trackingNumber,
          s.status,
          s.priority,
          s.senderName,
          s.consigneeName,
          s.originCity,
          s.destinationCity,
          s.weightKg,
          s.driverName ?? 'Unassigned',
          s.vehiclePlate ?? 'Unassigned',
          s.dispatchedAt,
          s.estimatedArrival
        ]
          .map(escapeCsv)
          .join(',')
      )
    ];

    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `fleetflow-shipments-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(`Exported ${rows.length} shipment(s) to CSV`, 'success');
  };

  const resetDemoData = () => {
    try {
      [
        'fleetflow_role',
        'fleetflow_driver_id',
        'fleetflow_warehouses',
        'fleetflow_drivers',
        'fleetflow_vehicles',
        'fleetflow_shipments'
      ].forEach((k) => localStorage.removeItem(k));
    } catch (e) {
      console.error('Error clearing localStorage', e);
    }
    setWarehouses(INITIAL_WAREHOUSES);
    setDrivers(INITIAL_DRIVERS);
    setVehicles(INITIAL_VEHICLES);
    setShipments(INITIAL_SHIPMENTS);
    setFilters(DEFAULT_FILTERS);
    showToast('Demo data restored to initial state', 'info');
  };

  // Filtered shipments
  const filteredShipments = shipments.filter((shp) => {
    if (filters.query.trim()) {
      const q = filters.query.toLowerCase();
      const matchTrack = shp.trackingNumber.toLowerCase().includes(q);
      const matchSender = shp.senderName.toLowerCase().includes(q);
      const matchConsignee = shp.consigneeName.toLowerCase().includes(q);
      const matchCity = shp.destinationCity.toLowerCase().includes(q);
      if (!matchTrack && !matchSender && !matchConsignee && !matchCity) return false;
    }

    if (filters.status !== 'All' && shp.status !== filters.status) return false;
    if (filters.priority !== 'All' && shp.priority !== filters.priority) return false;
    if (filters.originCity !== 'All' && shp.originCity !== filters.originCity) return false;

    return true;
  });

  return (
    <FleetContext.Provider
      value={{
        role,
        authenticated,
        sessionEmail,
        refreshSession,
        logout,
        selectedDriverId,
        setSelectedDriverId,
        shipments,
        drivers,
        vehicles,
        warehouses,
        filters,
        toasts,
        setFilters,
        resetFilters,
        createShipment,
        assignDriverAndVehicle,
        unassignShipment,
        reassignShipment,
        autoAssignBestMatch,
        updateShipmentStatus,
        reportDelay,
        cancelShipment,
        submitProofOfDelivery,
        updateVehicleStatus,
        refuelVehicle,
        completeMaintenance,
        addDriver,
        addVehicle,
        getFleetAnalytics,
        exportShipmentsToCsv,
        resetDemoData,
        showToast,
        removeToast,
        filteredShipments
      }}
    >
      {children}
    </FleetContext.Provider>
  );
};

export const useFleetContext = () => {
  const context = useContext(FleetContext);
  if (!context) {
    throw new Error('useFleetContext must be used within a FleetProvider');
  }
  return context;
};
