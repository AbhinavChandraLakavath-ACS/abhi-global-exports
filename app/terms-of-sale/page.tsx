import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Terms of Sale (B2B Wholesale)',
  description:
    'Commercial B2B terms of sale for bulk Indian red chilli orders, sample evaluations, quality tolerances, and proforma settlement at ABHI GLOBAL EXPORTS.',
  alternates: { canonical: 'https://ipmchillies.com/terms-of-sale' },
};

export default function TermsOfSalePage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-28 pb-14 bg-brand-bg dark:bg-brand-dark min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-brand-surface border border-gray-200/80 dark:border-white/10 rounded-3xl p-6 sm:p-10 shadow-sm space-y-5 text-sm text-brand-text/80 dark:text-gray-300 leading-relaxed">
            <h1 className="text-3xl font-black display-tight text-brand-text dark:text-white">Terms of Sale</h1>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">
              ABHI GLOBAL EXPORTS • Kothagudem, Telangana, India
            </p>
            <h2 className="text-lg font-black text-brand-text dark:text-white pt-2">1. Zero-Payment Portal Bookings</h2>
            <p>
              All Bulk RFQs and 1 kg Sample Bookings submitted on ipmchillies.com represent formal requests for allocation and quotation. No binding payment is processed online; commercial contracts are finalized via countersigned Proforma Invoice.
            </p>
            <h2 className="text-lg font-black text-brand-text dark:text-white pt-2">2. Quality Tolerances &amp; Lab Inspection</h2>
            <p>
              All lots are graded to agreed SHU pungency, ASTA color value, moisture (&lt;12% whole / &lt;10% powder), and Non-ETO HTST microbial thresholds. Pre-shipment third-party inspection (SGS / Eurofins / Spices Board India) is available upon buyer request.
            </p>
            <h2 className="text-lg font-black text-brand-text dark:text-white pt-2">3. Commercial Payment &amp; Settlement</h2>
            <p>
              Accepted bulk container settlement methods (Irrevocable L/C at Sight, T/T advance + CAD/D/P against Bill of Lading scan) are explicitly documented on each accepted Proforma Summary issued from our export desk.
            </p>
            <div className="pt-4">
              <Link href="/#rfq-section" className="text-xs font-extrabold text-brand-primary hover:underline">
                Submit a Bulk Booking Request →
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
