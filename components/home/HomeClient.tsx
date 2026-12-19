'use client';

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/shared/WhatsAppButton';
import InquiryForm from '@/components/shared/InquiryForm';
import SeedToExportShowcase from '@/components/shared/SeedToExportShowcase';
import ChilliMatchmaker from '@/components/shared/ChilliMatchmaker';
import { chillies, categories } from '@/data/chillies';
import { useLanguage } from '@/context/LanguageContext';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Flame,
  ArrowRight,
  Tractor,
  ThermometerSun,
  FileSignature,
  Factory,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

interface LivePriceItem {
  product_id: string;
  spot_price_usd_mt: number;
  crop_status: string;
}

export default function HomeClient() {
  const { t } = useLanguage();
  const featuredChillies = chillies.filter((c) => c.featured);
  const [livePrices, setLivePrices] = useState<Record<string, LivePriceItem>>({});

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 70]);
  const heroOpacity = useTransform(scrollY, [0, 420], [1, 0.35]);

  useEffect(() => {
    fetch('/api/prices')
      .then((res) => res.json())
      .then((data) => {
        if (data?.prices && Array.isArray(data.prices)) {
          const map: Record<string, LivePriceItem> = {};
          data.prices.forEach((p: LivePriceItem) => {
            map[p.product_id] = p;
          });
          setLivePrices(map);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <Navbar />

      {/* 1. Editorial Apple-Style Hero Section */}
      <section className="relative min-h-[78vh] flex items-center justify-center pt-24 pb-10 overflow-hidden bg-gradient-to-br from-brand-dark via-[#1a0505] to-brand-dark text-white">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute -top-36 -right-32 w-[420px] h-[420px] bg-brand-primary rounded-full filter blur-[130px]" />
          <div className="absolute bottom-12 -left-24 w-[360px] h-[360px] bg-brand-accent rounded-full filter blur-[120px]" />
        </motion.div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          {/* Trust Strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex flex-wrap items-center justify-center gap-2 bg-white/10 border border-white/15 backdrop-blur-md px-4 py-1.5 rounded-full text-[11px] font-extrabold text-brand-accent uppercase tracking-widest"
          >
            <Flame className="h-3.5 w-3.5 text-brand-accent fill-brand-accent" />
            <span>2026 Fresh Crop In Stock • Non-ETO Steam Sterilized</span>
          </motion.div>

          {/* Display Title */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black display-tight leading-[1.06]"
          >
            {t('hero.title')}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed"
          >
            Direct Telangana &amp; Guntur farm sourcing for Teja S17, Byadgi, Kashmiri, Sannam S4, and Bird Eye chillies. Buhler Sortex cleaned, HTST steam-sterilized, and zero-payment 1 kg sample ready.
          </motion.p>

          {/* Staggered Glassmorphic Stat Pills */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 max-w-2xl mx-auto pt-2"
          >
            {[
              { label: '250+ Containers', desc: 'Annual FCL Shipments' },
              { label: '50+ Countries', desc: 'Global Port Network' },
              { label: 'ISO 22000 & HACCP', desc: 'Non-ETO Certified' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-md hover:border-brand-accent/40 transition-colors"
              >
                <span className="text-sm sm:text-base font-black text-brand-accent block tabular-nums">{stat.label}</span>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mt-1 block">{stat.desc}</span>
              </div>
            ))}
          </motion.div>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <Link
              href="#rfq-section"
              className="bg-brand-primary hover:bg-brand-secondary text-brand-accent font-extrabold px-8 py-4 rounded-xl text-sm transition-transform duration-300 hover:scale-105 inline-flex items-center gap-2 shadow-2xl shadow-brand-primary/30"
            >
              {t('hero.cta')} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/products"
              className="bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold px-7 py-4 rounded-xl text-sm transition-all inline-flex items-center gap-2 backdrop-blur-md"
            >
              Browse All 11 Varieties
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. Export Category Forms (All 6 Filterable Divisions) */}
      <section className="py-10 bg-brand-bg dark:bg-brand-dark/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 text-center max-w-2xl mx-auto">
            <span className="text-brand-primary font-black uppercase tracking-widest text-xs block mb-1.5">
              Product Divisions
            </span>
            <h2 className="text-3xl font-black display-tight text-brand-text dark:text-white">
              Export Category Forms
            </h2>
            <p className="text-xs text-brand-text/60 dark:text-gray-400 mt-1">
              Click any format — from whole pods to chilled-milled powders and seeds — to filter matching export varieties immediately.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.id}`}
                className="bg-white dark:bg-brand-surface border border-gray-200/70 dark:border-white/10 rounded-2xl p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="h-44 w-full rounded-xl overflow-hidden mb-4 relative bg-gray-100 dark:bg-brand-dark border border-gray-100 dark:border-white/10">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2.5 right-2.5 bg-brand-dark/85 backdrop-blur-md text-brand-accent text-[9px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      Export Division
                    </div>
                  </div>
                  <h3 className="font-black text-base text-brand-text dark:text-white mb-1 group-hover:text-brand-primary transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-brand-text/65 dark:text-gray-400 leading-relaxed mb-4">
                    {cat.description}
                  </p>
                </div>
                <span className="text-xs font-extrabold text-brand-primary dark:text-brand-accent flex items-center gap-1">
                  Explore {cat.name} <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Popular Red Chilli Varieties + Advantages */}
      <section className="py-10 bg-white dark:bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <span className="text-brand-primary font-black uppercase tracking-widest text-xs block mb-1.5">
                Featured Export Harvests
              </span>
              <h2 className="text-3xl font-black display-tight text-brand-text dark:text-white">
                Popular Red Chilli Varieties
              </h2>
            </div>
            <Link
              href="/products"
              className="bg-brand-primary/10 hover:bg-brand-primary hover:text-white text-brand-primary text-xs font-extrabold px-5 py-2.5 rounded-xl transition-colors inline-flex items-center gap-1"
            >
              View Full Catalog ({chillies.length} varieties) <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredChillies.slice(0, 6).map((c) => {
              const live = livePrices[c.id];
              return (
                <div
                  key={c.id}
                  className="bg-brand-bg/50 dark:bg-brand-surface border border-gray-200/80 dark:border-white/10 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between group hover:shadow-xl transition-all duration-300"
                >
                  <div className="h-48 relative bg-gray-100 dark:bg-brand-dark overflow-hidden">
                    <img
                      src={c.images.solo}
                      alt={c.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-brand-dark/90 backdrop-blur-md text-brand-accent text-[9px] font-extrabold px-2.5 py-0.5 rounded-full flex items-center gap-1 uppercase tracking-wider border border-brand-accent/25">
                      <Flame className="h-3 w-3 fill-brand-accent text-brand-accent" /> {c.heat}
                    </div>
                    <div className="absolute bottom-2 left-3 right-3 bg-brand-dark/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 flex justify-between items-center text-white">
                      <span className="font-extrabold text-xs">{c.name}</span>
                      <span className="text-[10px] text-gray-300 uppercase font-bold">{c.origin.split(',')[0]}</span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <p className="text-xs text-brand-text/75 dark:text-gray-300 line-clamp-2 leading-relaxed">
                        {c.description}
                      </p>

                      {/* Key Advantage Highlight */}
                      <div className="bg-white dark:bg-brand-dark/60 p-2.5 rounded-xl border border-gray-200/70 dark:border-white/10 text-[11px] text-brand-text/80 dark:text-gray-300 flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{c.advantages[0]}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-[10px] border-t border-b border-gray-200/70 dark:border-white/10 py-2 font-bold text-brand-text/65 dark:text-gray-400 tabular-nums">
                        <div>
                          SHU: <span className="text-brand-primary dark:text-brand-accent">{c.shu}</span>
                        </div>
                        <div>
                          ASTA: <span className="text-brand-text dark:text-white">{c.asta}</span>
                        </div>
                        <div>
                          MOQ: <span className="text-brand-text dark:text-white">{c.moq}</span>
                        </div>
                        <div>
                          Ref Spot:{' '}
                          <span className="text-emerald-600 dark:text-emerald-400">
                            ${(live?.spot_price_usd_mt || c.defaultSpotUsdMt).toLocaleString()}/MT
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Link
                        href={`/products/${c.slug}`}
                        className="bg-brand-primary hover:bg-brand-secondary text-white text-xs font-bold py-2.5 rounded-xl flex-1 text-center transition-all"
                      >
                        Specs &amp; 1kg Sample
                      </Link>
                      <Link
                        href={`/?quote=${c.id}#rfq-section`}
                        className="border border-brand-primary/30 hover:border-brand-primary text-brand-primary dark:text-brand-accent text-xs font-bold px-3.5 py-2.5 rounded-xl transition-all"
                      >
                        Quote
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Interactive "From Seed to Global Container" Video & Timeline Showcase */}
      <SeedToExportShowcase />

      {/* 5. 3-Click Chilli Matchmaker & Container Load Planner */}
      <ChilliMatchmaker />

      {/* 6. Why Global Buyers Choose ABHI */}
      <section className="py-10 bg-white dark:bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="text-brand-primary font-black uppercase tracking-widest text-xs block mb-1.5">
                  Quality Sourcing
                </span>
                <h2 className="text-3xl font-black display-tight text-brand-text dark:text-white">
                  Why Global Spice Buyers Settle For ABHI
                </h2>
                <p className="text-xs text-brand-text/65 dark:text-gray-400 mt-1 max-w-lg leading-relaxed">
                  End-to-end supply chain control from Kothagudem, Warangal &amp; Guntur contract farms, cold warehousing, Sortex cleaning, HTST steam sterilization, and FCL stuffing.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-medium text-brand-text dark:text-white">
                {[
                  {
                    label: 'Farm-Direct Sourcing',
                    desc: 'Eliminates mid-agents, guaranteeing fresh 2026 harvest lots and competitive FOB pricing.',
                    icon: <Tractor className="h-5 w-5 text-brand-primary" />,
                  },
                  {
                    label: 'HTST Steam Sterilization',
                    desc: 'Non-chemical pathogen treatment meeting strict EU, UK & US FDA regulations.',
                    icon: <ThermometerSun className="h-5 w-5 text-brand-primary" />,
                  },
                  {
                    label: 'Chilled Milling (40–80 Mesh)',
                    desc: 'Water-cooled grinders preserve volatile essential oils and natural ASTA crimson color.',
                    icon: <Factory className="h-5 w-5 text-brand-primary" />,
                  },
                  {
                    label: 'Complete Export Dossiers',
                    desc: 'Phytosanitary, APEDA RCMC, Spice Board COA, Eurofins/SGS lab testing & B/L.',
                    icon: <FileSignature className="h-5 w-5 text-brand-primary" />,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-brand-bg/60 dark:bg-brand-surface p-4 rounded-xl border border-gray-200/70 dark:border-white/10 shadow-sm space-y-2"
                  >
                    <div className="flex items-center gap-2 font-bold text-brand-text dark:text-white text-sm">
                      {item.icon}
                      {item.label}
                    </div>
                    <p className="text-[11px] text-brand-text/65 dark:text-gray-400 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-brand-bg/60 dark:bg-brand-surface p-6 rounded-3xl border border-gray-200/80 dark:border-white/10 shadow-sm space-y-5">
              <h3 className="font-extrabold text-sm uppercase tracking-widest text-brand-text dark:text-white border-b border-gray-200 dark:border-white/10 pb-3 flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-brand-primary" /> Global Logistics Footprint
              </h3>

              <div className="space-y-4">
                {[
                  { count: '250+ Containers', desc: 'Chennai & Krishnapatnam ports', percent: 85 },
                  { count: '50+ Countries Served', desc: 'USA, EU, UAE, UK, SE Asia', percent: 78 },
                  { count: '99.9% Clean Sorting', desc: 'Buhler Sortex optical grading', percent: 99 },
                ].map((stat) => (
                  <div key={stat.count} className="space-y-1.5 text-xs">
                    <div className="flex justify-between items-center font-bold">
                      <span className="text-brand-text dark:text-white tabular-nums">{stat.count}</span>
                      <span className="text-[10px] text-brand-primary dark:text-brand-accent uppercase">{stat.desc}</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-brand-dark h-2 rounded-full overflow-hidden">
                      <div className="bg-brand-primary h-full rounded-full" style={{ width: `${stat.percent}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex items-center gap-2 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                <Sparkles className="h-4 w-4" /> Airfreight samples ship within 24h from Hyderabad (HYD).
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Zero-Payment Direct B2B Booking Form */}
      <section className="py-10 bg-brand-bg dark:bg-brand-dark/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InquiryForm />
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
