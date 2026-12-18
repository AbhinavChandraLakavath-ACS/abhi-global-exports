'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/shared/WhatsAppButton';
import InquiryForm from '@/components/shared/InquiryForm';
import SeedToExportShowcase from '@/components/shared/SeedToExportShowcase';
import ChilliMatchmaker from '@/components/shared/ChilliMatchmaker';
import ExportRouteMap from '@/components/shared/ExportRouteMap';
import TiltProductCard from '@/components/shared/TiltProductCard';
import BlurReveal from '@/components/shared/BlurReveal';
import { chillies, categories } from '@/data/chillies';
import { useLanguage } from '@/context/LanguageContext';
import Link from 'next/link';
import { motion, useScroll } from 'framer-motion';
import {
  Flame,
  ArrowRight,
  Tractor,
  ThermometerSun,
  FileSignature,
  Factory,
  Ship,
  Eye,
} from 'lucide-react';

const HeroChilliStage = dynamic(() => import('@/components/3d/HeroChilliStage'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[360px] lg:min-h-[480px] flex items-center justify-center">
      <div className="w-60 h-60 rounded-full bg-brand-primary/20 blur-2xl animate-pulse" />
    </div>
  ),
});

interface LivePriceItem {
  product_id: string;
  spot_price_usd_mt: number;
  crop_status: string;
}

export default function HomeClient() {
  const { t } = useLanguage();
  const featuredChillies = chillies.filter((c) => c.featured);
  const [livePrices, setLivePrices] = useState<Record<string, LivePriceItem>>({});
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [bentoSortexVal, setBentoSortexVal] = useState(60);

  const { scrollY } = useScroll();

  useEffect(() => {
    const unsub = scrollY.on('change', (latest) => {
      setScrollProgress(Math.min(1, latest / 650));
    });
    return () => unsub();
  }, [scrollY]);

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

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x, y });
  };

  return (
    <>
      <Navbar />

      {/* 1. Full-Viewport Obsidian 3D Hero Stage */}
      <section
        onMouseMove={handleHeroMouseMove}
        className="relative min-h-[90vh] flex items-center pt-28 pb-12 overflow-hidden obsidian-stage text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Copy & Liquid Glass Dock */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 liquid-glass-dark px-4 py-1.5 rounded-full text-[11px] font-extrabold text-brand-accent uppercase tracking-widest"
              >
                <Flame className="h-3.5 w-3.5 text-brand-accent fill-brand-accent" />
                <span>2026 Fresh Crop In Stock • Non-ETO Steam Sterilized</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 22, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="text-4xl sm:text-5xl lg:text-6xl font-black display-futuristic"
              >
                {t('hero.title')}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              >
                Direct Telangana &amp; Guntur sourcing for Teja S17, Byadgi, Kashmiri, Sannam S4, and Bird Eye chillies. Sculpted quality from farm to Buhler Sortex grading, HTST steam sterilization, and zero-payment 1 kg sample dispatch.
              </motion.p>

              {/* Magnetic Soft Surface Pill CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1"
              >
                <Link
                  href="#rfq-section"
                  className="bg-brand-primary hover:bg-brand-secondary text-white font-extrabold px-8 py-4 rounded-full text-sm transition-all duration-300 hover:scale-105 active:scale-95 inline-flex items-center gap-2 shadow-2xl shadow-brand-primary/35 focus-visible:outline-2 focus-visible:outline-brand-accent"
                >
                  Book Instant Quote <ArrowRight className="h-4 w-4 text-brand-accent" />
                </Link>
                <Link
                  href="/products"
                  className="liquid-glass-dark hover:bg-white/15 text-white font-bold px-7 py-4 rounded-full text-sm transition-all duration-300 hover:scale-105 inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-brand-accent"
                >
                  Explore 3D Catalog (11)
                </Link>
              </motion.div>

              {/* Floating Liquid Glass KPI Dock */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-3 gap-3 max-w-xl mx-auto lg:mx-0 pt-2"
              >
                {[
                  { label: '250+ Containers', desc: 'Annual FCL' },
                  { label: '50+ Countries', desc: 'Global Ports' },
                  { label: 'HTST Non-ETO', desc: 'ISO & HACCP' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="liquid-glass-dark rounded-2xl p-3.5 text-center lg:text-left hover:border-brand-accent/45 transition-colors"
                  >
                    <span className="text-xs sm:text-sm font-black text-brand-accent block tabular-nums">
                      {stat.label}
                    </span>
                    <span className="text-[10px] text-gray-300 uppercase tracking-widest font-bold mt-0.5 block">
                      {stat.desc}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right 3D WebGL Red Chilli & Golden Embers Canvas */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <HeroChilliStage mouseOffset={mouseOffset} scrollProgress={scrollProgress} />

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 liquid-glass-dark px-4 py-1.5 rounded-full text-[10px] font-bold text-gray-200 uppercase tracking-widest whitespace-nowrap pointer-events-none">
                Interactive 3D Export Specimen • Move Cursor
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Export Category Forms (Soft Surface Cards) */}
      <section className="py-12 bg-[#F5F5F7] dark:bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurReveal className="mb-8 text-center max-w-2xl mx-auto">
            <span className="text-brand-primary font-black uppercase tracking-widest text-xs block mb-1.5">
              Product Divisions
            </span>
            <h2 className="text-3xl sm:text-4xl font-black display-futuristic text-brand-text dark:text-white">
              Export Category Forms
            </h2>
            <p className="text-xs text-brand-text/65 dark:text-gray-400 mt-2">
              Click any format — from whole pods to chilled-milled powders and seeds — to filter matching varieties immediately.
            </p>
          </BlurReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.id}`}
                className="soft-card p-5 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 group flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="h-44 w-full rounded-[20px] overflow-hidden mb-4 relative bg-gray-100 dark:bg-brand-dark">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 liquid-glass-dark text-brand-accent text-[9px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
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

      {/* 3. Featured Popular Red Chilli Varieties (3D Perspective Tilt Cards) */}
      <section className="py-12 bg-white dark:bg-brand-dark/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurReveal className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <span className="text-brand-primary font-black uppercase tracking-widest text-xs block mb-1.5">
                Interactive 3D Catalog Preview
              </span>
              <h2 className="text-3xl sm:text-4xl font-black display-futuristic text-brand-text dark:text-white">
                Popular Red Chilli Varieties
              </h2>
            </div>
            <Link
              href="/products"
              className="bg-brand-primary/10 hover:bg-brand-primary hover:text-white text-brand-primary text-xs font-extrabold px-5 py-2.5 rounded-full transition-colors inline-flex items-center gap-1.5"
            >
              View Full Catalog ({chillies.length} varieties) <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </BlurReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredChillies.slice(0, 6).map((c) => (
              <TiltProductCard
                key={c.id}
                product={c}
                spotUsdMt={livePrices[c.id]?.spot_price_usd_mt}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive "From Seed to Global Container" Cinematic Showcase */}
      <SeedToExportShowcase />

      {/* 5. 3-Click Matchmaker & Interactive 3D Container Load Planner */}
      <ChilliMatchmaker />

      {/* 6. 10% ASYMMETRIC BENTO GRID (Single Dedicated Homepage Showcase Section) */}
      <section className="py-12 bg-white dark:bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <BlurReveal className="text-center max-w-2xl mx-auto">
            <span className="text-brand-primary font-black uppercase tracking-widest text-xs block mb-1.5">
              Infrastructure &amp; Compliance
            </span>
            <h2 className="text-3xl sm:text-4xl font-black display-futuristic text-brand-text dark:text-white">
              Why Global Spice Buyers Settle For ABHI
            </h2>
            <p className="text-xs text-brand-text/65 dark:text-gray-400 mt-2">
              Six core advantages uniting Telangana contract farming, optical purity, Non-ETO steam sterilization, and gateway port scale.
            </p>
          </BlurReveal>

          {/* 6-Tile Asymmetric Apple Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 auto-rows-[minmax(175px,auto)]">
            {/* Tile 1 (2x2 Hero Tile): HTST Steam Sterilization */}
            <div className="md:col-span-2 lg:row-span-2 soft-card bg-gradient-to-br from-white via-[#F5F5F7] to-red-50/50 dark:from-brand-surface dark:to-brand-dark p-7 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 bg-brand-primary/10 text-brand-primary dark:text-brand-accent px-3.5 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider">
                  <ThermometerSun className="h-4 w-4" /> Non-ETO Sanitary Assurance
                </div>
                <h3 className="text-2xl sm:text-3xl font-black display-futuristic text-brand-text dark:text-white">
                  Continuous HTST Steam Sterilization
                </h3>
                <p className="text-xs sm:text-sm text-brand-text/75 dark:text-gray-300 leading-relaxed max-w-lg">
                  Pure saturated steam treats whole, stemless, crushed, and ground chillies without Ethylene Oxide chemicals — eliminating Salmonella and E. coli while maintaining 0.00 mg/kg ETO residue for EU, UK &amp; US FDA clearance.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-6 tabular-nums">
                <div className="bg-[#F5F5F7] dark:bg-brand-dark/70 rounded-2xl p-3.5 border border-gray-200/70 dark:border-white/10">
                  <span className="text-[10px] font-bold text-gray-500 uppercase block">Total Plate Count</span>
                  <strong className="text-sm sm:text-base font-black text-brand-primary dark:text-brand-accent">
                    &lt; 10,000 cfu/g
                  </strong>
                </div>
                <div className="bg-[#F5F5F7] dark:bg-brand-dark/70 rounded-2xl p-3.5 border border-gray-200/70 dark:border-white/10">
                  <span className="text-[10px] font-bold text-gray-500 uppercase block">ETO Residue</span>
                  <strong className="text-sm sm:text-base font-black text-emerald-600 dark:text-emerald-400">
                    0.00 mg/kg
                  </strong>
                </div>
                <div className="bg-[#F5F5F7] dark:bg-brand-dark/70 rounded-2xl p-3.5 border border-gray-200/70 dark:border-white/10">
                  <span className="text-[10px] font-bold text-gray-500 uppercase block">Aflatoxin</span>
                  <strong className="text-sm sm:text-base font-black text-brand-text dark:text-white">
                    &lt; 2 ppb Pass
                  </strong>
                </div>
              </div>
            </div>

            {/* Tile 2 (Tall Vertical Tile): 250+ Annual Containers */}
            <div className="lg:row-span-2 obsidian-stage text-white rounded-[28px] p-6 border border-white/15 shadow-xl flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-2xl liquid-glass-dark flex items-center justify-center text-brand-accent">
                  <Ship className="h-5 w-5" />
                </div>
                <div className="text-4xl font-black text-brand-accent tabular-nums display-futuristic">250+</div>
                <h3 className="text-lg font-black text-white">Annual Export Containers</h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Dedicated rail and drayage corridors connecting Telangana &amp; Guntur cold stores to gateway deepwater ports.
                </p>
              </div>

              <div className="space-y-2 pt-4">
                <div className="liquid-glass-dark rounded-2xl p-3 text-xs flex justify-between items-center">
                  <span className="font-bold text-gray-300">Ocean Ports</span>
                  <span className="font-black text-brand-accent">Chennai &amp; Krishnapatnam</span>
                </div>
                <div className="liquid-glass-dark rounded-2xl p-3 text-xs flex justify-between items-center">
                  <span className="font-bold text-gray-300">Air Samples</span>
                  <span className="font-black text-emerald-400">Hyderabad (HYD)</span>
                </div>
              </div>
            </div>

            {/* Tile 3: 99.9% Sortex Optical Purity (Interactive Mini-Scrub) */}
            <div className="soft-card p-5 flex flex-col justify-between space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-brand-text dark:text-white flex items-center gap-1.5">
                  <Eye className="h-4 w-4 text-brand-primary" /> 99.9% Sortex Purity
                </span>
                <span className="text-[11px] font-black text-emerald-600 dark:text-emerald-400 tabular-nums">
                  {bentoSortexVal}%
                </span>
              </div>
              <div className="relative h-20 rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10">
                <img
                  src="/images/products/drying-guntur-yard.jpg"
                  alt="Before Sortex"
                  className="absolute inset-0 w-full h-full object-cover saturate-75"
                />
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - bentoSortexVal}% 0 0)` }}
                >
                  <img
                    src="/images/products/teja-s17-solo.jpg"
                    alt="After Sortex"
                    className="w-full h-full object-cover saturate-115"
                  />
                </div>
              </div>
              <input
                type="range"
                min={15}
                max={90}
                value={bentoSortexVal}
                onChange={(e) => setBentoSortexVal(Number(e.target.value))}
                aria-label="Sortex Before After Preview"
                className="w-full accent-[#B71C1C] cursor-pointer"
              />
            </div>

            {/* Tile 4: Farm-Direct Sourcing */}
            <div className="soft-card p-5 flex flex-col justify-between">
              <div className="w-10 h-10 rounded-2xl bg-brand-primary/10 text-brand-primary flex items-center justify-center">
                <Tractor className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-black text-base text-brand-text dark:text-white">
                  Farm-Direct Guntur &amp; Telangana
                </h3>
                <p className="text-xs text-brand-text/65 dark:text-gray-400 mt-1">
                  Zero middlemen across Kothagudem, Warangal &amp; Guntur auction belts.
                </p>
              </div>
            </div>

            {/* Tile 5 (Wide 2-col): Complete Export Documentation */}
            <div className="md:col-span-2 soft-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 font-black text-base text-brand-text dark:text-white">
                  <FileSignature className="h-5 w-5 text-brand-primary" /> Complete Export Documentation
                </div>
                <p className="text-xs text-brand-text/65 dark:text-gray-400 max-w-md">
                  Every lot ships with Phytosanitary, APEDA RCMC, Spices Board COA, Eurofins/SGS testing, and B/L.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 shrink-0">
                {['ISO 22000', 'HACCP', 'APEDA', 'Spices Board', 'US FDA'].map((b) => (
                  <span
                    key={b}
                    className="bg-[#F5F5F7] dark:bg-brand-dark px-2.5 py-1 rounded-full text-[10px] font-black text-brand-primary dark:text-brand-accent border border-gray-200 dark:border-white/10"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>

            {/* Tile 6 (Wide 2-col): 15,000 MT Annual Milling Capacity */}
            <div className="md:col-span-2 soft-card p-6 flex items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 font-black text-base text-brand-text dark:text-white">
                  <Factory className="h-5 w-5 text-brand-primary" /> 15,000 MT Annual Milling Capacity
                </div>
                <p className="text-xs text-brand-text/65 dark:text-gray-400">
                  Water-cooled pin mills (40–80 custom mesh) preserve volatile aroma and natural ASTA brightness.
                </p>
              </div>
              <Link
                href="/processing-plant"
                className="shrink-0 bg-brand-primary/10 hover:bg-brand-primary text-brand-primary hover:text-white text-xs font-extrabold px-4 py-2.5 rounded-full transition-colors flex items-center gap-1"
              >
                Plant Tour <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. 3D Global Trade Globe Showcase */}
      <section className="py-12 bg-[#F5F5F7] dark:bg-brand-dark/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ExportRouteMap />
        </div>
      </section>

      {/* 8. Soft Surface Uncluttered Zero-Payment B2B Booking Form */}
      <section className="py-12 bg-white dark:bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InquiryForm />
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
