import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/shared/WhatsAppButton';
import CertificationsClient from '@/components/certifications/CertificationsClient';

export const metadata: Metadata = {
  title: 'ISO 22000, HACCP, APEDA, Spices Board & US FDA Certifications',
  description:
    'Verify and download export compliance certifications for ABHI GLOBAL EXPORTS: ISO 22000:2018, HACCP, APEDA, Spices Board RCMC, FSSAI, Halal, Kosher, and US FDA.',
  alternates: {
    canonical: 'https://ipmchillies.com/certifications',
  },
  openGraph: {
    title: 'Quality Certifications & Export Compliance | ABHI GLOBAL EXPORTS',
    description: 'Download ISO 22000, HACCP, APEDA, FSSAI, Halal, Kosher, and FDA compliance sheets.',
    url: 'https://ipmchillies.com/certifications',
  },
};

export default function CertificationsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-28 pb-12 bg-brand-bg dark:bg-brand-dark min-h-screen">
        <CertificationsClient />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
