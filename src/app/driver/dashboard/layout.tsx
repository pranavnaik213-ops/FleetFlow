import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Driver Portal',
  description: 'View assigned route deliveries, confirm cargo pickups, and submit Proof of Delivery signatures.'
};

export default function DriverDashboardLayout({ children }: { children: React.ReactNode }) {
  return children;
}
