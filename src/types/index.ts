export type UserRole = 'admin' | 'driver' | 'customer';

export type ShipmentStatus =
  | 'Pending Assignment'
  | 'Assigned'
  | 'Picked Up'
  | 'In Transit'
  | 'Delivered'
  | 'Delayed'
  | 'Cancelled';

export type PriorityLevel = 'Standard' | 'Express' | 'Overnight' | 'Critical Freight';

export type VehicleStatus = 'On Route' | 'Idle' | 'In Maintenance';

export type DriverStatus = 'On Duty' | 'In Transit' | 'Off Duty';

export interface ProofOfDelivery {
  recipientName: string;
  signatureText: string;
  notes: string;
  deliveredAt: string;
}

export interface Shipment {
  id: string;
  trackingNumber: string;
  senderName: string;
  originWarehouseId: string;
  originCity: string;
  consigneeName: string;
  consigneePhone: string;
  deliveryAddress: string;
  destinationCity: string;
  cargoDescription: string;
  weightKg: number;
  priority: PriorityLevel;
  status: ShipmentStatus;
  driverId?: string;
  driverName?: string;
  driverPhone?: string;
  vehicleId?: string;
  vehiclePlate?: string;
  vehicleModel?: string;
  dispatchedAt: string;
  estimatedArrival: string;
  currentLocation?: string;
  proofOfDelivery?: ProofOfDelivery;
  delayReason?: string;
  cancellationReason?: string;
  cancelledAt?: string;
}

export interface Driver {
  id: string;
  name: string;
  photo: string;
  phone: string;
  licenseNumber: string;
  rating: number;
  status: DriverStatus;
  totalDeliveries: number;
  onTimeRate: number; // e.g. 98.4
  assignedVehicleId?: string;
}

export interface Vehicle {
  id: string;
  plateNumber: string;
  model: string;
  type: 'Heavy Cargo Truck' | 'Delivery Van' | 'Electric Cargo' | 'Express Freighter';
  status: VehicleStatus;
  fuelPercent: number;
  healthPercent: number;
  mileageKm: number;
  assignedDriverId?: string;
  locationCity: string;
}

export interface WarehouseHub {
  id: string;
  name: string;
  code: string;
  city: string;
  totalCapacityTons: number;
  currentVolumeTons: number;
  activeShipmentsCount: number;
}

export interface FilterState {
  query: string;
  status: ShipmentStatus | 'All';
  priority: PriorityLevel | 'All';
  originCity: string | 'All';
}

export interface FleetAnalytics {
  totalShipments: number;
  activeShipments: number;
  deliveredShipments: number;
  delayedShipments: number;
  cancelledShipments: number;
  totalWeightInTransitKg: number;
  averageDriverOnTimeRate: number;
  warehouseUtilizationPercent: number;
  lowFuelVehiclesCount: number;
  maintenanceVehiclesCount: number;
}
