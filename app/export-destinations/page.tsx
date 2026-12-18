import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/shared/WhatsAppButton';
import ExportRouteMap from '@/components/shared/ExportRouteMap';
import { Anchor, MapPin, Plane } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Global Export Destinations & Sea/Air Trade Routes',
  description:
    'Explore container shipping routes and transit durations from Telangana, India (Hyderabad HYD Airport, Chennai & Krishnapatnam ports) to USA, Europe, UAE, Singapore, Japan, UK & Australia.',
  alternates: {
    canonical: 'https://ipmchillies.com/export-destinations',
  },
  openGraph: {
    title: 'Global Export Destinations | ABHI GLOBAL EXPORTS',
    description: 'Direct air and FCL ocean routes from Telangana, India to 50+ countries.',
    url: 'https://ipmchillies.com/export-destinations',
  },
};

export default function ExportDestinationsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-28 pb-12 bg-brand-bg dark:bg-brand-dark min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center max-w-3xl mx-auto">
            <span className="bg-brand-primary/10 text-brand-primary dark:text-brand-accent text-[10px] font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-block mb-3">
              Dispatch Origin: India, Telangana
            </span>
            <h1 className="text-3xl sm:text-4xl font-black display-tight text-brand-text dark:text-white">
              Export Destinations &amp; <span className="text-brand-primary">Global Logistics</span>
            </h1>
            <p className="text-sm text-brand-text/65 dark:text-gray-400 mt-2 leading-relaxed">
              ABHI GLOBAL EXPORTS serves wholesale buyers across 50+ countries directly from <strong>Telangana, India</strong> via Hyderabad International Airport (HYD) and deepwater gateway ports.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white dark:bg-brand-surface p-4 rounded-2xl border border-gray-200/80 dark:border-white/10 shadow-sm flex items-center gap-3">
              <div className="p-3 bg-brand-primary/10 text-brand-primary rounded-xl shrink-0">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <strong className="text-xs font-black text-brand-text dark:text-white block uppercase tracking-wider">
                  Primary Origin Hub
                </strong>
                <span className="text-xs text-brand-primary dark:text-brand-accent font-bold">
                  Kothagudem, Telangana, India
                </span>
              </div>
            </div>

            <div className="bg-white dark:bg-brand-surface p-4 rounded-2xl border border-gray-200/80 dark:border-white/10 shadow-sm flex items-center gap-3">
              <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl shrink-0">
                <Plane className="h-5 w-5" />
              </div>
              <div>
                <strong className="text-xs font-black text-brand-text dark:text-white block uppercase tracking-wider">
                  Express Airfreight Hub
                </strong>
                <span className="text-xs text-gray-500 dark:text-gray-300 font-bold">
                  Hyderabad Int. Airport (HYD)
                </span>
              </div>
            </div>

            <div className="bg-white dark:bg-brand-surface p-4 rounded-2xl border border-gray-200/80 dark:border-white/10 shadow-sm flex items-center gap-3">
              <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl shrink-0">
                <Anchor className="h-5 w-5" />
              </div>
              <div>
                <strong className="text-xs font-black text-brand-text dark:text-white block uppercase tracking-wider">
                  Ocean Container Ports
                </strong>
                <span className="text-xs text-gray-500 dark:text-gray-300 font-bold">
                  Chennai &amp; Krishnapatnam Ports
                </span>
              </div>
            </div>
          </div>

          <ExportRouteMap />
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
