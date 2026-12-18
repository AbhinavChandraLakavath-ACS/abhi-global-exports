import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/shared/WhatsAppButton';
import { blogPosts } from '@/data/blogPosts';
import { ChevronRight, Calendar, User, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Harvest Reports & B2B Spices Blog',
  description:
    '2026 Guntur & Telangana chilli harvest trends, HTST Non-ETO steam sterilization insights, and SHU/ASTA buyer guides from ABHI GLOBAL EXPORTS.',
  alternates: {
    canonical: 'https://ipmchillies.com/blog',
  },
  openGraph: {
    title: 'Harvest Reports & B2B Spices Blog | ABHI GLOBAL EXPORTS',
    description: 'Agricultural harvest market reports and export quality guides direct from Telangana & Guntur.',
    url: 'https://ipmchillies.com/blog',
  },
};

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-28 pb-14 bg-brand-bg dark:bg-brand-dark min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-xs text-brand-text/55 dark:text-gray-400 mb-4 flex items-center gap-1.5 font-semibold">
            <Link href="/" className="hover:text-brand-primary">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-brand-text dark:text-white">B2B Spices Blog</span>
          </nav>

          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-black display-tight text-brand-text dark:text-white">
              ABHI GLOBAL <span className="text-brand-primary">Spices Blog</span>
            </h1>
            <p className="text-sm text-brand-text/65 dark:text-gray-400 mt-1.5 max-w-2xl">
              Agricultural harvest reports, container shipping logs, and food-safety compliance guides direct from our Telangana &amp; Guntur export desk.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="bg-white dark:bg-brand-surface border border-gray-200/80 dark:border-white/10 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between group hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="bg-brand-primary/10 text-brand-primary dark:text-brand-accent text-[9px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider inline-block">
                      {post.category}
                    </span>
                    <span className="text-[10px] font-bold text-gray-400">{post.readTime}</span>
                  </div>

                  <h2 className="font-black text-lg text-brand-text dark:text-white leading-snug group-hover:text-brand-primary transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="text-xs text-brand-text/70 dark:text-gray-300 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="p-5 bg-brand-bg/50 dark:bg-brand-dark/50 border-t border-gray-100 dark:border-white/10 text-[10px] space-y-3">
                  <div className="flex justify-between items-center text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <User className="h-3.5 w-3.5" /> {post.author.split('(')[0].trim()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" /> {post.date}
                    </span>
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="w-full bg-white hover:bg-brand-primary hover:text-white dark:bg-brand-dark dark:hover:bg-brand-primary text-brand-primary dark:text-brand-accent border border-gray-200 dark:border-white/10 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                  >
                    Read Full Report <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
