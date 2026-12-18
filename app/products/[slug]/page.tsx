import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/shared/WhatsAppButton';
import ProductDetailClient from '@/components/products/ProductDetailClient';
import { chillies } from '@/data/chillies';

export function generateStaticParams() {
  return chillies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = chillies.find((c) => c.slug === slug);

  if (!product) {
    return {
      title: 'Variety Not Found',
      robots: { index: false, follow: false },
    };
  }

  return {
    title: product.seo.title,
    description: product.seo.description,
    keywords: product.seo.keywords,
    alternates: {
      canonical: `https://ipmchillies.com/products/${product.slug}`,
    },
    openGraph: {
      title: product.seo.title,
      description: product.seo.description,
      url: `https://ipmchillies.com/products/${product.slug}`,
      images: [{ url: product.images.solo, alt: product.name }],
    },
  };
}

export default async function ProductDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ form?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const product = chillies.find((c) => c.slug === slug);

  if (!product) {
    notFound();
  }

  const schemaJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: `https://ipmchillies.com${product.images.solo}`,
    brand: {
      '@type': 'Brand',
      name: 'ABHI GLOBAL EXPORTS',
    },
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Pungency (SHU)', value: product.shu },
      { '@type': 'PropertyValue', name: 'Color Value (ASTA)', value: product.asta },
      { '@type': 'PropertyValue', name: 'Moisture', value: product.moisture },
      { '@type': 'PropertyValue', name: 'MOQ', value: product.moq },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />
      <Navbar />
      <main className="flex-grow pt-24 pb-10 bg-brand-bg dark:bg-brand-dark min-h-screen">
        <ProductDetailClient product={product} initialForm={sp?.form} />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
