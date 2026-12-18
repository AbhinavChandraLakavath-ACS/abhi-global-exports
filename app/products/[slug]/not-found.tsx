import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Flame, ArrowLeft } from 'lucide-react';

export default function ProductNotFound() {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-32 pb-20 bg-brand-bg dark:bg-brand-dark min-h-[75vh] flex items-center justify-center px-4">
        <div className="bg-white dark:bg-brand-surface border border-gray-200 dark:border-white/10 rounded-3xl p-8 sm:p-12 max-w-lg w-full text-center shadow-xl space-y-5">
          <div className="w-16 h-16 bg-brand-primary/10 text-brand-primary rounded-full flex items-center justify-center mx-auto">
            <Flame className="h-8 w-8" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-brand-text dark:text-white">
            Chilli Variety Not Found (404)
          </h1>
          <p className="text-xs sm:text-sm text-brand-text/65 dark:text-gray-400 leading-relaxed">
            The requested chilli product URL does not exist in our 11-variety export catalog. Browse all available Indian dried red chillies below.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              href="/products"
              className="bg-brand-primary hover:bg-brand-secondary text-white text-xs font-extrabold px-6 py-3 rounded-xl inline-flex items-center justify-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" /> Browse All 11 Varieties
            </Link>
            <Link
              href="/#rfq-section"
              className="border border-gray-200 dark:border-white/15 text-brand-text dark:text-white text-xs font-bold px-6 py-3 rounded-xl"
            >
              Request Custom Quote
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
