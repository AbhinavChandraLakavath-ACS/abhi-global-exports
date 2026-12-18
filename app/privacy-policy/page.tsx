import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy policy for B2B buyers, sample requests, and RFQ communications at ABHI GLOBAL EXPORTS (ipmchillies.com).',
  alternates: { canonical: 'https://ipmchillies.com/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-28 pb-14 bg-brand-bg dark:bg-brand-dark min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-brand-surface border border-gray-200/80 dark:border-white/10 rounded-3xl p-6 sm:p-10 shadow-sm space-y-5 text-sm text-brand-text/80 dark:text-gray-300 leading-relaxed">
            <h1 className="text-3xl font-black display-tight text-brand-text dark:text-white">Privacy Policy</h1>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">
              Effective Date: 2026 • ABHI GLOBAL EXPORTS (ipmchillies.com)
            </p>
            <p>
              ABHI GLOBAL EXPORTS (&ldquo;we&rdquo;, &ldquo;our&rdquo;) respects the commercial confidentiality of all importers, spice processors, and purchasing desks using our portal.
            </p>
            <h2 className="text-lg font-black text-brand-text dark:text-white pt-2">1. Information We Collect</h2>
            <p>
              When you submit a Bulk RFQ, 1 kg Sample Booking, or B2B Newsletter subscription, we collect only the business contact and logistics fields you provide (name, company name, business email, phone/WhatsApp, destination country/port, and product specifications). We do not collect or store credit card or online banking data on this portal.
            </p>
            <h2 className="text-lg font-black text-brand-text dark:text-white pt-2">2. How We Use Buyer Information</h2>
            <p>
              Submitted details are used solely to prepare FOB/CIF quotations, coordinate DHL/FedEx 1 kg sample shipments, issue Proforma Invoices, and communicate shipment logistics directly via email or phone (+91 9866353270).
            </p>
            <h2 className="text-lg font-black text-brand-text dark:text-white pt-2">3. Data Access &amp; Deletion</h2>
            <p>
              To update or delete your inquiry records, email{' '}
              <a href="mailto:Abhinav.spices@ipmchillies.com" className="text-brand-primary font-bold underline">
                Abhinav.spices@ipmchillies.com
              </a>
              .
            </p>
            <div className="pt-4">
              <Link href="/" className="text-xs font-extrabold text-brand-primary hover:underline">
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
