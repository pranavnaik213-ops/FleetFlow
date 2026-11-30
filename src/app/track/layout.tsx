import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Track Shipment',
  description: 'Real-time customer shipment tracking with live GPS milestones, driver details, and ETA updates.'
};

export default function TrackLayout({ children }: { children: React.ReactNode }) {
  return children;
}
