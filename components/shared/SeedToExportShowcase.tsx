'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Sparkles,
  CheckCircle2,
  SlidersHorizontal,
  ShieldCheck,
  Sprout,
  Sun,
  Scissors,
  Eye,
  ThermometerSun,
  PackageCheck,
} from 'lucide-react';

interface StageItem {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  purity: number;
  image: string;
  detail: string;
  icon: React.ReactNode;
}

const STAGES: StageItem[] = [
  {
    id: 'seed',
    num: '01',
    title: 'Certified Seed Selection',
    subtitle: 'High-Capsaicin & High-ASTA Germplasm',
    purity: 95.0,
    image: '/images/categories/chilli-seeds.jpg',
    detail: 'Non-GMO contract farm seeds vetted for uniform pod wall thickness, ASTA pigment stability, and capsaicin potency.',
    icon: <Sprout className="h-4 w-4" />,
  },
  {
    id: 'cultivation',
    num: '02',
    title: 'Telangana & Guntur Cultivation',
    subtitle: 'IPM Farm-Direct Traceability',
    purity: 96.2,
    image: '/images/products/farm-cultivation.jpg',
    detail: 'Grown across mineral-rich black cotton soils of Kothagudem, Warangal, Guntur, and Byadgi under Integrated Pest Management.',
    icon: <Sparkles className="h-4 w-4" />,
  },
  {
    id: 'drying',
    num: '03',
    title: 'Hygienic Sun Drying',
    subtitle: 'Elevated Tarpaulin <12% Moisture',
    purity: 97.4,
    image: '/images/products/drying-guntur-yard.jpg',
    detail: 'Clean elevated solar drying prevents soil contact and locks moisture strictly below 12% to stop aflatoxin growth.',
    icon: <Sun className="h-4 w-4" />,
  },
  {
    id: 'destemming',
    num: '04',
    title: 'Automated Destemming',
    subtitle: 'Precision Rotary Stalk Cutting',
    purity: 98.1,
    image: '/images/categories/stemless-chillies.jpg',
    detail: 'High-speed stainless-steel rotary cutters separate green calyx stems cleanly without fracturing whole red pods.',
    icon: <Scissors className="h-4 w-4" />,
  },
  {
    id: 'sortex',
    num: '05',
    title: 'Buhler Sortex Optical Sorting',
    subtitle: 'CCD Camera Color Separation',
    purity: 99.5,
    image: '/images/products/guntur-chilli-market.jpg',
    detail: 'Dual-sided high-speed optical cameras eject pale, yellow-damaged, and foreign particles at millisecond precision.',
    icon: <Eye className="h-4 w-4" />,
  },
  {
    id: 'steam',
    num: '06',
    title: 'HTST Steam Sterilization',
    subtitle: 'Non-ETO EU/US Compliant Sanitation',
    purity: 99.8,
    image: '/images/categories/chilli-powder.jpg',
    detail: 'Pure saturated steam eliminates Salmonella and E. coli (TPC < 10,000 cfu/g) with 0.00 mg/kg chemical ETO residue.',
    icon: <ThermometerSun className="h-4 w-4" />,
  },
  {
    id: 'packing',
    num: '07',
    title: 'Lab COA & Container Packing',
    subtitle: 'Metal Detected & Sealed FCL Export',
    purity: 99.9,
    image: '/images/products/bulk-warehouse.jpg',
    detail: '0.5mm metal detection, HPLC/ASTA Certificate of Analysis verification, and hermetically packed 10kg–50kg export sacks.',
    icon: <PackageCheck className="h-4 w-4" />,
  },
];

export default function SeedToExportShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [hasMp4, setHasMp4] = useState(false);
  const [sortexSplit, setSortexSplit] = useState(55);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeStage = STAGES[activeIndex];

  // Auto-advance chapters when no MP4 is active (or synced)
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STAGES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  // Check gently if /videos/seed-to-processing.mp4 exists
  useEffect(() => {
    let active = true;
    fetch('/videos/seed-to-processing.mp4', { method: 'HEAD' })
      .then((res) => {
        if (active && res.ok) setHasMp4(true);
      })
      .catch(() => {
        if (active) setHasMp4(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const togglePlay = () => {
    setIsAutoPlaying((prev) => {
      const next = !prev;
      if (videoRef.current && hasMp4) {
        if (next) videoRef.current.play().catch(() => {});
        else videoRef.current.pause();
      }
      return next;
    });
  };

  const handleStageSelect = (idx: number) => {
    setActiveIndex(idx);
    if (videoRef.current && hasMp4 && videoRef.current.duration) {
      videoRef.current.currentTime = (idx / STAGES.length) * videoRef.current.duration;
    }
  };

  return (
    <section className="py-10 lg:py-14 bg-brand-dark text-white relative overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute -top-32 left-1/4 w-96 h-96 bg-brand-primary rounded-full blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-brand-accent rounded-full blur-[130px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/10 text-brand-accent text-[10px] font-black uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
              <Sparkles className="h-3.5 w-3.5" /> Seed-to-Export Traceability
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black display-tight leading-tight">
              From Seed to <span className="text-brand-accent">Global Container</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl mt-2 leading-relaxed">
              Follow every stage of our Telangana &amp; Guntur export pipeline — from farm germplasm and solar drying to Buhler Sortex optical grading and Non-ETO HTST steam sterilization.
            </p>
          </div>

          {/* Animated Purity Gauge Pill */}
          <div className="glass-panel rounded-2xl px-5 py-3.5 flex items-center gap-4 shrink-0 border border-white/15 bg-white/5">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">
                Optical &amp; Lab Purity Gauge
              </span>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-2xl font-black text-brand-accent tabular-nums">
                  {activeStage.purity.toFixed(1)}%
                </span>
                <span className="text-[11px] text-emerald-400 font-bold flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5" /> Stage {activeStage.num}
                </span>
              </div>
            </div>
            <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-brand-primary to-brand-accent rounded-full"
                animate={{ width: `${activeStage.purity}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </div>
          </div>
        </div>

        {/* Main Stage Viewport + Chapter Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Video / Animated Motion Stage */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-black aspect-[16/10] shadow-2xl">
              {hasMp4 ? (
                <video
                  ref={videoRef}
                  src="/videos/seed-to-processing.mp4"
                  autoPlay
                  muted={isMuted}
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <motion.img
                  key={activeStage.id}
                  src={activeStage.image}
                  alt={activeStage.title}
                  initial={{ scale: 1.08, opacity: 0.4 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="w-full h-full object-cover"
                />
              )}

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/25 pointer-events-none" />

              {/* Top Overlay Pill + Controls */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <div className="bg-black/60 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-2 text-brand-accent">
                  <span className="h-2 w-2 rounded-full bg-brand-secondary animate-pulse" />
                  Stage {activeStage.num} / 07 • {activeStage.subtitle}
                </div>

                <div className="flex items-center gap-2">
                  {hasMp4 && (
                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className="p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white hover:bg-white/20 transition-colors"
                      aria-label={isMuted ? 'Unmute Video' : 'Mute Video'}
                    >
                      {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </button>
                  )}
                  <button
                    onClick={togglePlay}
                    className="px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white hover:bg-white/20 transition-colors flex items-center gap-1.5 text-[11px] font-bold"
                    aria-label={isAutoPlaying ? 'Pause Timeline' : 'Play Timeline'}
                  >
                    {isAutoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    <span>{isAutoPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                </div>
              </div>

              {/* Bottom Stage Caption + Animated Progress Rail */}
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 space-y-3">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
                    <span className="text-brand-accent">{activeStage.num}.</span> {activeStage.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-200 mt-1 max-w-xl leading-relaxed">
                    {activeStage.detail}
                  </p>
                </div>

                {/* 7-Segment Apple-Style Chapter Progress Rail */}
                <div className="grid grid-cols-7 gap-1.5 pt-1">
                  {STAGES.map((stage, idx) => (
                    <button
                      key={stage.id}
                      onClick={() => handleStageSelect(idx)}
                      className="group text-left focus:outline-none"
                      aria-label={`Jump to ${stage.title}`}
                    >
                      <div className="h-1.5 rounded-full bg-white/20 overflow-hidden">
                        <motion.div
                          className="h-full bg-brand-accent rounded-full"
                          animate={{
                            width: idx < activeIndex ? '100%' : idx === activeIndex ? '100%' : '0%',
                            opacity: idx <= activeIndex ? 1 : 0.3,
                          }}
                          transition={{ duration: 0.35 }}
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Before vs After Sortex Drag Comparison */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-brand-accent flex items-center gap-1.5">
                    <SlidersHorizontal className="h-3.5 w-3.5" /> Interactive Sortex Inspection
                  </span>
                  <h4 className="text-sm font-black text-white mt-0.5">
                    Before vs. After Buhler Sortex Optical Grading
                  </h4>
                </div>
                <span className="text-[11px] font-bold text-emerald-400 tabular-nums">
                  {sortexSplit}% Clean Optical View
                </span>
              </div>

              <div className="relative h-36 sm:h-44 rounded-xl overflow-hidden border border-white/10 select-none">
                {/* Raw Unsorted Layer */}
                <img
                  src="/images/products/drying-guntur-yard.jpg"
                  alt="Raw sun-dried field harvest prior to optical sorting"
                  className="absolute inset-0 w-full h-full object-cover saturate-75 contrast-90 brightness-90"
                />
                <span className="absolute bottom-2.5 left-3 bg-black/75 text-gray-200 text-[10px] font-bold px-2.5 py-1 rounded-md border border-white/10">
                  Before: Raw Field Harvest (~94% purity)
                </span>

                {/* After Sortex Clean Layer */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sortexSplit}% 0 0)` }}
                >
                  <img
                    src="/images/products/teja-s17-solo.jpg"
                    alt="Buhler Sortex optically sorted export grade pods"
                    className="w-full h-full object-cover saturate-115 contrast-105"
                  />
                  <span className="absolute bottom-2.5 right-3 bg-brand-primary/95 text-brand-accent text-[10px] font-black px-2.5 py-1 rounded-md border border-brand-accent/30">
                    After Sortex: 99.9% Export Grade
                  </span>
                </div>

                {/* Vertical Divider Handle */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-brand-accent shadow-lg pointer-events-none"
                  style={{ left: `${sortexSplit}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-brand-accent text-brand-dark font-black text-xs flex items-center justify-center shadow-xl">
                    ↔
                  </div>
                </div>
              </div>

              <input
                type="range"
                min={10}
                max={90}
                value={sortexSplit}
                onChange={(e) => setSortexSplit(Number(e.target.value))}
                aria-label="Compare before and after Sortex optical sorting"
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          </div>

          {/* Right: 7-Step Clickable Vertical Pipeline */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-2.5">
            {STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.id}
                  onClick={() => handleStageSelect(idx)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center gap-3.5 ${
                    isActive
                      ? 'bg-brand-primary/20 border-brand-accent/60 shadow-lg shadow-brand-primary/10'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-black text-xs ${
                      isActive ? 'bg-brand-accent text-brand-dark' : 'bg-white/10 text-gray-300'
                    }`}
                  >
                    {stage.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black text-white truncate">
                        {stage.num}. {stage.title}
                      </span>
                      <span className="text-[10px] font-bold text-brand-accent tabular-nums shrink-0">
                        {stage.purity.toFixed(1)}%
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400 truncate mt-0.5">{stage.subtitle}</p>
                  </div>
                  {isActive && <CheckCircle2 className="h-4 w-4 text-brand-accent shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
