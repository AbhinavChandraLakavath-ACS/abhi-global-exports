import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/shared/WhatsAppButton';
import { blogPosts } from '@/data/blogPosts';
import { ChevronRight, Calendar, User, CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react';

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return { title: 'Article Not Found', robots: { index: false, follow: false } };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `https://ipmchillies.com/blog/${post.slug}`,
    },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      url: `https://ipmchillies.com/blog/${post.slug}`,
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="flex-grow pt-28 pb-14 bg-brand-bg dark:bg-brand-dark min-h-screen">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <nav className="text-xs text-brand-text/55 dark:text-gray-400 flex items-center gap-1.5 font-semibold">
            <Link href="/" className="hover:text-brand-primary">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/blog" className="hover:text-brand-primary">
              Blog
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-brand-text dark:text-white truncate">{post.category}</span>
          </nav>

          <div className="bg-white dark:bg-brand-surface border border-gray-200/80 dark:border-white/10 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
            <div className="space-y-3 border-b border-gray-100 dark:border-white/10 pb-6">
              <span className="bg-brand-primary/10 text-brand-primary dark:text-brand-accent text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
                {post.category} • {post.readTime}
              </span>
              <h1 className="text-2xl sm:text-4xl font-black display-tight text-brand-text dark:text-white leading-tight">
                {post.title}
              </h1>
              <div className="flex flex-wrap gap-4 text-xs text-gray-500 dark:text-gray-400 font-semibold pt-1">
                <span className="flex items-center gap-1.5">
                  <User className="h-4 w-4 text-brand-primary" /> {post.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-brand-primary" /> {post.date}
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-brand-text/80 dark:text-gray-200 leading-relaxed font-medium">
              {post.excerpt}
            </p>

            {/* Key Takeaways */}
            <div className="bg-brand-bg dark:bg-brand-dark/60 border border-gray-200/80 dark:border-white/10 rounded-2xl p-5 space-y-2.5">
              <h2 className="text-xs font-black uppercase tracking-widest text-brand-primary dark:text-brand-accent">
                Executive Takeaways for Importers
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-brand-text/85 dark:text-gray-200">
                {post.keyTakeaways.map((kt) => (
                  <li key={kt} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{kt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Article Sections */}
            <div className="space-y-5">
              {post.sections.map((sec) => (
                <section key={sec.heading} className="space-y-2">
                  <h2 className="text-lg sm:text-xl font-black text-brand-text dark:text-white">{sec.heading}</h2>
                  <p className="text-sm text-brand-text/80 dark:text-gray-300 leading-relaxed">{sec.body}</p>
                </section>
              ))}
            </div>

            <div className="pt-6 border-t border-gray-100 dark:border-white/10 flex flex-col sm:flex-row justify-between gap-3">
              <Link
                href="/blog"
                className="inline-flex items-center justify-center gap-2 text-xs font-bold px-5 py-3 rounded-xl border border-gray-200 dark:border-white/15 text-brand-text dark:text-white hover:border-brand-primary"
              >
                <ArrowLeft className="h-4 w-4" /> All Market Reports
              </Link>
              <Link
                href="/#rfq-section"
                className="inline-flex items-center justify-center gap-2 text-xs font-extrabold px-6 py-3 rounded-xl bg-brand-primary hover:bg-brand-secondary text-white shadow"
              >
                Request Custom Lot Quote <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
