import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/shared/WhatsAppButton';
import ProcessingPlantClient from '@/components/plant/ProcessingPlantClient';

export const metadata: Metadata = {
  title: 'Processing Plant & HTST Steam Sterilization Tour',
  description:
    'Tour our 15,000 MT/yr dried red chilli processing plant serving Telangana & Guntur. Cold storage, automated destemming, Buhler Sortex optical sorting, chilled milling & Non-ETO HTST steam sterilization.',
  alternates: {
    canonical: 'https://ipmchillies.com/processing-plant',
  },
  openGraph: {
    title: 'Processing Plant & HTST Steam Sterilization | ABHI GLOBAL EXPORTS',
    description: '8-stage export chilli processing pipeline with 99.9% optical purity and Non-ETO HTST sanitation.',
    url: 'https://ipmchillies.com/processing-plant',
  },
};

export default function ProcessingPlantPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-28 bg-brand-bg dark:bg-brand-dark min-h-screen">
        <ProcessingPlantClient />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
