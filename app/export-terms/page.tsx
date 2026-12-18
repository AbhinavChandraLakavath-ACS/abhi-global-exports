import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Export Terms (FOB, CIF, CNF, DDP) & Logistics',
  description:
    'Incoterms 2020 export framework, port loading from Chennai & Krishnapatnam, Hyderabad HYD airfreight samples, and customs documentation for Indian chillies.',
  alternates: { canonical: 'https://ipmchillies.com/export-terms' },
};

export default function ExportTermsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-28 pb-14 bg-brand-bg dark:bg-brand-dark min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-brand-surface border border-gray-200/80 dark:border-white/10 rounded-3xl p-6 sm:p-10 shadow-sm space-y-5 text-sm text-brand-text/80 dark:text-gray-300 leading-relaxed">
            <h1 className="text-3xl font-black display-tight text-brand-text dark:text-white">
              Export Terms (FOB / CIF / CNF / DDP)
            </h1>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">
              Incoterms® 2020 • Dispatch Origin: Telangana &amp; Guntur, India
            </p>
            <h2 className="text-lg font-black text-brand-text dark:text-white pt-2">Supported Trade Incoterms</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>FOB (Free On Board):</strong> Loaded onto vessel at Chennai Port or Krishnapatnam Port, India.
              </li>
              <li>
                <strong>CNF / CFR (Cost &amp; Freight):</strong> Ocean freight paid to buyer’s named destination port.
              </li>
              <li>
                <strong>CIF (Cost, Insurance &amp; Freight):</strong> Ocean freight + marine cargo insurance covered to destination port.
              </li>
              <li>
                <strong>DDP (Delivered Duty Paid):</strong> Available on select GCC, Singapore, UK, and US lanes by prior arrangement.
              </li>
            </ul>
            <h2 className="text-lg font-black text-brand-text dark:text-white pt-2">Standard Export Documentation Set</h2>
            <p>
              Every commercial container ships with Commercial Invoice, Packing List, Ocean Bill of Lading (or AWB for HYD air samples), APEDA Certificate of Origin, Phytosanitary Certificate, Non-GMO Declaration, and Lot Certificate of Analysis (COA).
            </p>
            <div className="pt-4">
              <Link href="/export-destinations" className="text-xs font-extrabold text-brand-primary hover:underline">
                View Global Port Transit Map →
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
