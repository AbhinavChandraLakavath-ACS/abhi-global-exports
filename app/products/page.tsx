import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/shared/WhatsAppButton';
import ProductCatalogClient from '@/components/products/ProductCatalogClient';
import { chillies } from '@/data/chillies';

export const metadata: Metadata = {
  title: 'Indian Red Chilli Catalog | 11 Export Varieties',
  description:
    'Browse 11 export-grade Indian dried red chillies (Teja S17, Byadgi, Kashmiri, Sannam S4, 341, 334, Mundu, Warangal Tomato, Bird Eye, Wrinkle S12) in Whole, Stemless, Powder, Crushed, Flakes & Seeds.',
  alternates: {
    canonical: 'https://ipmchillies.com/products',
  },
  openGraph: {
    title: 'Indian Red Chilli Catalog | ABHI GLOBAL EXPORTS',
    description:
      'Filter export-grade chillies by form, SHU pungency, ASTA color value, and organic status. Zero-payment 1kg quality sample & container RFQs.',
    url: 'https://ipmchillies.com/products',
  },
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const initialCategory = params?.category || '';

  return (
    <>
      <Navbar />
      <main className="flex-grow pt-28 pb-12 bg-brand-bg dark:bg-brand-dark min-h-screen">
        <ProductCatalogClient initialProducts={chillies} initialCategory={initialCategory} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
