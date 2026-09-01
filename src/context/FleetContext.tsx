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
  VehicleStatus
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
  setRole: (role: UserRole) => void;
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
  updateShipmentStatus: (shipmentId: string, status: ShipmentStatus, location?: string) => void;
  submitProofOfDelivery: (
    shipmentId: string,
    recipientName: string,
    signatureText: string,
    notes: string
  ) => void;
  updateVehicleStatus: (vehicleId: string, status: VehicleStatus) => void;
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
  const [role, setRoleState] = useState<UserRole>('admin');
  const [selectedDriverId, setSelectedDriverId] = useState<string>('drv-101');
  const [warehouses, setWarehouses] = useState<WarehouseHub[]>(INITIAL_WAREHOUSES);
  const [drivers, setDrivers] = useState<Driver[]>(INITIAL_DRIVERS);
  const [vehicles, setVehicles] = useState<Vehicle[]>(INITIAL_VEHICLES);
  const [shipments, setShipments] = useState<Shipment[]>(INITIAL_SHIPMENTS);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [toasts, setToasts] = useState<ToastState[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedRole = localStorage.getItem('fleetflow_role');
      if (savedRole === 'admin' || savedRole === 'driver' || savedRole === 'customer') setRoleState(savedRole);

      const savedDriverId = localStorage.getItem('fleetflow_driver_id');
      if (savedDriverId) setSelectedDriverId(savedDriverId);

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
    } fontally: {
      setIsLoaded(true);
    }
  }, []);

  // Save to localStorage when state updates
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('fleetflow_role', role);
      localStorage.setItem('fleetflow_driver_id', selectedDriverId);
      localStorage.setItem('fleetflow_warehouses', JSON.stringify(warehouses));
      localStorage.setItem('fleetflow_drivers', JSON.stringify(drivers));
      localStorage.setItem('fleetflow_vehicles', JSON.stringify(vehicles));
      localStorage.setItem('fleetflow_shipments', JSON.stringify(shipments));
    } catch (e) {
      console.error('Error saving data to localStorage', e);
    }
  }, [role, selectedDriverId, warehouses, drivers, vehicles, shipments, isLoaded]);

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

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    showToast(`Switched view to ${newRole === 'admin' ? 'Fleet Dispatcher' : newRole === 'driver' ? 'Driver Portal' : 'Customer Tracker'} Mode`, 'info');
  };

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  // Dispatcher Actions
  const createShipment = (
    data: Omit<
      Shipment,
      'id' | 'trackingNumber' | 'dispatchedAt' | 'status' | 'currentLocation' | 'proofOfDelivery'
    >
  ) => {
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

    // Update warehouse volume and active shipment count
    setWarehouses((prev) =>
      prev.map((wh) => (wh.id === data.originWarehouseId ? { ...wh, activeShipmentsCount: wh.activeShipmentsCount + 1 } : wh))
    );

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

    // Update driver total deliveries
    if (targetShipment.driverId) {
      setDrivers((prev) =>
        prev.map((d) => (d.id === targetShipment.driverId ? { ...d, totalDeliveries: d.totalDeliveries + 1, status: 'On Duty' } : d))
      );
    }

    if (targetShipment.vehicleId) {
      setVehicles((prev) =>
        prev.map((v) => (v.id === targetShipment.vehicleId ? { ...v, status: 'Idle' } : v))
      );
    }

    showToast(`Proof of delivery recorded! Shipment #${targetShipment.trackingNumber} delivered.`, 'success');
  };

  const updateVehicleStatus = (vehicleId: string, status: VehicleStatus) => {
    setVehicles((prev) => prev.map((v) => (v.id === vehicleId ? { ...v, status } : v)));
    showToast(`Vehicle status updated to ${status}`, 'info');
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
        setRole,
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
        updateShipmentStatus,
        submitProofOfDelivery,
        updateVehicleStatus,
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
