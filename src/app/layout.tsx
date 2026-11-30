import type { Metadata, Viewport } from 'next';
import './globals.css';
import { FleetProvider } from '@/context/FleetContext';
import { Navbar } from '@/components/Navbar';
import { ToastContainer } from '@/components/Toast';
import { Footer } from '@/components/Footer';
import { CookieConsentBanner } from '@/components/CookieConsentBanner';
import { AnalyticsTracker } from '@/components/AnalyticsTracker';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fleetflow.example.com';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#090d16'
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'FleetFlow | Real-Time Logistics & Fleet Management Platform',
    template: '%s | FleetFlow'
  },
  description:
    'End-to-end logistics operations platform connecting dispatchers, delivery drivers, vehicle telemetry, and live customer package tracking.',
  keywords: [
    'Logistics',
    'Fleet Management',
    'Shipment Tracking',
    'Drivers',
    'Proof of Delivery',
    'Next.js'
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'FleetFlow',
    title: 'FleetFlow | Real-Time Logistics & Fleet Management Platform',
    description:
      'End-to-end logistics operations platform connecting dispatchers, delivery drivers, and live customer package tracking.',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'FleetFlow Real-Time Fleet Dispatching and Logistics Platform'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FleetFlow | Real-Time Logistics & Fleet Management Platform',
    description:
      'Real-time fleet dispatching, driver telemetry, and live proof of delivery.',
    images: ['/og-image.svg']
  }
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
          <SmoothScrollProvider>
            <AnalyticsTracker />
            <Navbar />
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {children}
            </main>
            <Footer />
            <CookieConsentBanner />
            <ToastContainer />
          </SmoothScrollProvider>
        </FleetProvider>
      </body>
    </html>
  );
}
