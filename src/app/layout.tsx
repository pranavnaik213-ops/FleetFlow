import type { Metadata } from 'next';
import './globals.css';
import { FleetProvider } from '@/context/FleetContext';
import { Navbar } from '@/components/Navbar';
import { ToastContainer } from '@/components/Toast';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'FleetFlow | Real-Time Logistics & Fleet Management Platform',
  description: 'Logistics operations management platform connecting dispatchers, delivery drivers, and customer package tracking.',
  keywords: ['Logistics', 'Fleet Management', 'Shipment Tracking', 'Drivers', 'Proof of Delivery', 'Next.js'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#090d16] text-slate-100 min-h-screen flex flex-col selection:bg-amber-500 selection:text-slate-950 antialiased">
        <FleetProvider>
          <Navbar />
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
          <Footer />
          <ToastContainer />
        </FleetProvider>
      </body>
    </html>
  );
}
