import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Fleet & Driver Management',
  description: 'Monitor vehicle fuel telemetry, engine health, maintenance status, and driver SLA ratings.'
};

export default function AdminFleetLayout({ children }: { children: React.ReactNode }) {
  return children;
}
