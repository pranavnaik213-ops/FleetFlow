import { WarehouseHub, Driver, Vehicle, Shipment } from '@/types';

export const INITIAL_WAREHOUSES: WarehouseHub[] = [
  {
    id: 'wh-1',
    name: 'Chicago Central Logistics Hub',
    code: 'ORD-HUB-01',
    city: 'Chicago, IL',
    totalCapacityTons: 5000,
    currentVolumeTons: 3240,
    activeShipmentsCount: 42
  },
  {
    id: 'wh-2',
    name: 'Austin Regional Freight Facility',
    code: 'AUS-HUB-02',
    city: 'Austin, TX',
    totalCapacityTons: 3500,
    currentVolumeTons: 2100,
    activeShipmentsCount: 28
  },
  {
    id: 'wh-3',
    name: 'San Francisco Bay Gateway',
    code: 'SFO-HUB-03',
    city: 'San Francisco, CA',
    totalCapacityTons: 4000,
    currentVolumeTons: 2890,
    activeShipmentsCount: 35
  },
  {
    id: 'wh-4',
    name: 'New York Metro Logistics Center',
    code: 'JFK-HUB-04',
    city: 'New York, NY',
    totalCapacityTons: 6000,
    currentVolumeTons: 4750,
    activeShipmentsCount: 58
  }
];

export const INITIAL_DRIVERS: Driver[] = [
  {
    id: 'drv-101',
    name: 'Marcus Vance',
    photo: '👨‍✈️',
    phone: '+1 (555) 234-9081',
    licenseNumber: 'CDL-TX-88392',
    rating: 4.9,
    status: 'In Transit',
    totalDeliveries: 412,
    onTimeRate: 98.6,
    assignedVehicleId: 'veh-1'
  },
  {
    id: 'drv-102',
    name: 'Elena Rostova',
    photo: '👩‍✈️',
    phone: '+1 (555) 876-1122',
    licenseNumber: 'CDL-IL-99231',
    rating: 4.8,
    status: 'On Duty',
    totalDeliveries: 328,
    onTimeRate: 97.4,
    assignedVehicleId: 'veh-2'
  },
  {
    id: 'drv-103',
    name: 'David Chen',
    photo: '👨‍💼',
    phone: '+1 (555) 443-8877',
    licenseNumber: 'CDL-CA-77312',
    rating: 4.9,
    status: 'In Transit',
    totalDeliveries: 580,
    onTimeRate: 99.2,
    assignedVehicleId: 'veh-3'
  },
  {
    id: 'drv-104',
    name: 'Sarah Jenkins',
    photo: '👩‍💼',
    phone: '+1 (555) 991-3344',
    licenseNumber: 'CDL-NY-44810',
    rating: 4.7,
    status: 'On Duty',
    totalDeliveries: 215,
    onTimeRate: 96.8,
    assignedVehicleId: 'veh-4'
  }
];

export const INITIAL_VEHICLES: Vehicle[] = [
  {
    id: 'veh-1',
    plateNumber: 'TX-FL-9920',
    model: 'Volvo FH16 Heavy Cargo Truck',
    type: 'Heavy Cargo Truck',
    status: 'On Route',
    fuelPercent: 82,
    healthPercent: 96,
    mileageKm: 84200,
    assignedDriverId: 'drv-101',
    locationCity: 'Austin, TX'
  },
  {
    id: 'veh-2',
    plateNumber: 'IL-EX-4410',
    model: 'Ford Transit Cargo Van',
    type: 'Delivery Van',
    status: 'Idle',
    fuelPercent: 94,
    healthPercent: 98,
    mileageKm: 32100,
    assignedDriverId: 'drv-102',
    locationCity: 'Chicago, IL'
  },
  {
    id: 'veh-3',
    plateNumber: 'CA-EV-8830',
    model: 'Mercedes eSprinter Electric',
    type: 'Electric Cargo',
    status: 'On Route',
    fuelPercent: 75,
    healthPercent: 100,
    mileageKm: 18400,
    assignedDriverId: 'drv-103',
    locationCity: 'San Francisco, CA'
  },
  {
    id: 'veh-4',
    plateNumber: 'NY-FR-1102',
    model: 'Freightliner Cascadia 126',
    type: 'Express Freighter',
    status: 'In Maintenance',
    fuelPercent: 45,
    healthPercent: 78,
    mileageKm: 142000,
    assignedDriverId: 'drv-104',
    locationCity: 'New York, NY'
  }
];

export const INITIAL_SHIPMENTS: Shipment[] = [
  {
    id: 'shp-101',
    trackingNumber: 'FF-99481',
    senderName: 'Vortex Industrial Robotics',
    originWarehouseId: 'wh-1',
    originCity: 'Chicago, IL',
    consigneeName: 'Apex Data Centers Inc.',
    consigneePhone: '+1 (555) 778-9900',
    deliveryAddress: '1044 Tech Ridge Blvd, Austin TX 78753',
    destinationCity: 'Austin, TX',
    cargoDescription: 'Precision Server Racks & Fiber Optic Assemblies',
    weightKg: 1840,
    priority: 'Express',
    status: 'In Transit',
    driverId: 'drv-101',
    driverName: 'Marcus Vance',
    driverPhone: '+1 (555) 234-9081',
    vehicleId: 'veh-1',
    vehiclePlate: 'TX-FL-9920',
    vehicleModel: 'Volvo FH16 Heavy Cargo Truck',
    dispatchedAt: '2026-08-30 08:30',
    estimatedArrival: '2026-09-02 15:00',
    currentLocation: 'Interstate 35 South, Near Dallas TX'
  },
  {
    id: 'shp-102',
    trackingNumber: 'FF-99482',
    senderName: 'Lumina Quantum Medical',
    originWarehouseId: 'wh-3',
    originCity: 'San Francisco, CA',
    consigneeName: 'St. Jude General Hospital',
    consigneePhone: '+1 (555) 332-1144',
    deliveryAddress: '500 Parnassus Ave, San Francisco CA 94143',
    destinationCity: 'San Francisco, CA',
    cargoDescription: 'Cryogenic Vaccine Storage Units',
    weightKg: 420,
    priority: 'Critical Freight',
    status: 'In Transit',
    driverId: 'drv-103',
    driverName: 'David Chen',
    driverPhone: '+1 (555) 443-8877',
    vehicleId: 'veh-3',
    vehiclePlate: 'CA-EV-8830',
    vehicleModel: 'Mercedes eSprinter Electric',
    dispatchedAt: '2026-08-31 09:15',
    estimatedArrival: '2026-09-01 18:30',
    currentLocation: 'Market St En Route to Parnassus'
  },
  {
    id: 'shp-103',
    trackingNumber: 'FF-99483',
    senderName: 'Global Microchips Corp',
    originWarehouseId: 'wh-4',
    originCity: 'New York, NY',
    consigneeName: 'Empire Semiconductor Assembly',
    consigneePhone: '+1 (555) 887-2211',
    deliveryAddress: '350 Fifth Ave, New York NY 10118',
    destinationCity: 'New York, NY',
    cargoDescription: 'Silicon Wafer Containers',
    weightKg: 850,
    priority: 'Overnight',
    status: 'Picked Up',
    driverId: 'drv-104',
    driverName: 'Sarah Jenkins',
    driverPhone: '+1 (555) 991-3344',
    vehicleId: 'veh-4',
    vehiclePlate: 'NY-FR-1102',
    vehicleModel: 'Freightliner Cascadia 126',
    dispatchedAt: '2026-09-01 10:00',
    estimatedArrival: '2026-09-02 12:00',
    currentLocation: 'New York Metro Dispatch Hub'
  },
  {
    id: 'shp-104',
    trackingNumber: 'FF-99484',
    senderName: 'Zenith Smart Home Supplies',
    originWarehouseId: 'wh-2',
    originCity: 'Austin, TX',
    consigneeName: 'Midwest Distribution Depot',
    consigneePhone: '+1 (555) 662-[8844]',
    deliveryAddress: '2200 S Michigan Ave, Chicago IL 60616',
    destinationCity: 'Chicago, IL',
    cargoDescription: 'Smart Lighting Fixtures & Thermostats',
    weightKg: 1200,
    priority: 'Standard',
    status: 'Pending Assignment',
    dispatchedAt: '2026-09-01 11:30',
    estimatedArrival: '2026-09-03 16:00',
    currentLocation: 'Austin Logistics Hub Holding'
  },
  {
    id: 'shp-105',
    trackingNumber: 'FF-99485',
    senderName: 'Aura Premium Textiles',
    originWarehouseId: 'wh-1',
    originCity: 'Chicago, IL',
    consigneeName: 'Urban Outfitters Distribution',
    consigneePhone: '+1 (555) 112-9988',
    deliveryAddress: '880 N Michigan Ave, Chicago IL 60611',
    destinationCity: 'Chicago, IL',
    cargoDescription: 'Organic Cotton Garment Rolls',
    weightKg: 650,
    priority: 'Standard',
    status: 'Delivered',
    driverId: 'drv-102',
    driverName: 'Elena Rostova',
    driverPhone: '+1 (555) 876-1122',
    vehicleId: 'veh-2',
    vehiclePlate: 'IL-EX-4410',
    vehicleModel: 'Ford Transit Cargo Van',
    dispatchedAt: '2026-08-29 07:00',
    estimatedArrival: '2026-08-30 14:00',
    currentLocation: 'Delivered to Loading Dock A',
    proofOfDelivery: {
      recipientName: 'Robert Vance (Dock Manager)',
      signatureText: 'R. Vance',
      notes: 'Received 15 sealed pallets in perfect condition.',
      deliveredAt: '2026-08-30 13:45'
    }
  }
];
