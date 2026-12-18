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
    title: 'Seed Selection',
    subtitle: 'High-Capsaicin & High-ASTA Germplasm',
    purity: 95.0,
    image: '/images/categories/chilli-seeds.jpg',
    detail: 'Non-GMO contract farm seeds vetted for uniform pod wall thickness, ASTA pigment stability, and capsaicin potency.',
    icon: <Sprout className="h-4 w-4" />,
  },
  {
    id: 'farm',
    num: '02',
    title: 'Farm Cultivation',
    subtitle: 'Telangana & Guntur IPM Traceability',
    purity: 96.2,
    image: '/images/products/farm-cultivation.jpg',
    detail: 'Grown across mineral-rich black cotton soils of Kothagudem, Warangal, Guntur, and Byadgi under Integrated Pest Management.',
    icon: <Sparkles className="h-4 w-4" />,
  },
  {
    id: 'drying',
    num: '03',
    title: 'Sun Drying',
    subtitle: 'Elevated Tarpaulin <12% Moisture',
    purity: 97.4,
    image: '/images/products/drying-guntur-yard.jpg',
    detail: 'Clean elevated solar drying prevents soil contact and locks moisture strictly below 12% to stop aflatoxin growth.',
    icon: <Sun className="h-4 w-4" />,
  },
  {
    id: 'destemming',
    num: '04',
    title: 'Destemming',
    subtitle: 'Precision Rotary Stalk Cutting',
    purity: 98.1,
    image: '/images/categories/stemless-chillies.jpg',
    detail: 'High-speed stainless-steel rotary cutters separate green calyx stems cleanly without fracturing whole red pods.',
    icon: <Scissors className="h-4 w-4" />,
  },
  {
    id: 'sortex',
    num: '05',
    title: 'Buhler Sortex',
    subtitle: 'CCD Camera Optical Color Sorting',
    purity: 99.5,
    image: '/images/products/guntur-chilli-market.jpg',
    detail: 'Dual-sided high-speed optical cameras eject pale, yellow-damaged, and foreign particles at millisecond precision.',
    icon: <Eye className="h-4 w-4" />,
  },
  {
    id: 'steam',
    num: '06',
    title: 'HTST Steam',
    subtitle: 'Non-ETO EU/US Compliant Sanitation',
    purity: 99.8,
    image: '/images/categories/chilli-powder.jpg',
    detail: 'Pure saturated steam eliminates Salmonella and E. coli (TPC < 10,000 cfu/g) with 0.00 mg/kg chemical ETO residue.',
    icon: <ThermometerSun className="h-4 w-4" />,
  },
  {
    id: 'container',
    num: '07',
    title: 'Container Export',
    subtitle: 'Lab COA, Metal Detection & FCL',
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

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STAGES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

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
    <section className="py-12 lg:py-16 obsidian-stage text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 liquid-glass-dark text-brand-accent text-[10px] font-black uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
              <Sparkles className="h-3.5 w-3.5" /> Seed-to-Export Cinematic Pipeline
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black display-futuristic">
              From Seed to <span className="text-brand-accent">Global Container</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl mt-2 leading-relaxed">
              Follow our Telangana &amp; Guntur export line — from certified germplasm and solar drying to Buhler Sortex optical grading and Non-ETO HTST steam sterilization.
            </p>
          </div>

          <div className="liquid-glass-dark rounded-2xl px-5 py-3.5 flex items-center gap-4 shrink-0">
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
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        </div>

        {/* 7 Synchronized HUD Stage Pills */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {STAGES.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={stage.id}
                onClick={() => handleStageSelect(idx)}
                className={`relative px-4 py-2 rounded-full text-xs font-extrabold whitespace-nowrap shrink-0 transition-all flex items-center gap-1.5 ${
                  isActive ? 'text-brand-dark' : 'liquid-glass-dark text-gray-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="seed-hud-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 bg-brand-accent rounded-full shadow-lg"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {stage.icon}
                  <span>
                    {stage.num} {stage.title}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Cinema Frame + Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8">
            <div className="relative rounded-[32px] overflow-hidden border border-white/20 bg-black aspect-[16/9] shadow-2xl">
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
                  initial={{ scale: 1.07, opacity: 0.5 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full object-cover"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/20 pointer-events-none" />

              {/* Top HUD */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <div className="liquid-glass-dark px-3.5 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-2 text-brand-accent">
                  <span className="h-2 w-2 rounded-full bg-brand-secondary animate-pulse" />
                  Stage {activeStage.num} / 07 • {activeStage.subtitle}
                </div>
              </div>

              {/* Bottom Liquid Glass Scrubber Bar */}
              <div className="absolute bottom-4 left-4 right-4 liquid-glass-dark rounded-[24px] p-4 sm:p-5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-white flex items-center gap-2">
                      <span className="text-brand-accent">{activeStage.num}.</span> {activeStage.title}
                    </h3>
                    <p className="text-xs text-gray-200 mt-0.5 max-w-2xl leading-relaxed">{activeStage.detail}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {hasMp4 && (
                      <button
                        onClick={() => setIsMuted(!isMuted)}
                        className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                        aria-label={isMuted ? 'Unmute Video' : 'Mute Video'}
                      >
                        {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                      </button>
                    )}
                    <button
                      onClick={togglePlay}
                      className="px-4 py-2 rounded-full bg-brand-primary hover:bg-brand-secondary text-white flex items-center gap-1.5 text-xs font-extrabold transition-colors shadow-lg"
                    >
                      {isAutoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                      <span>{isAutoPlaying ? 'Pause' : 'Play'}</span>
                    </button>
                  </div>
                </div>

                {/* Scrubber Bar */}
                <div className="grid grid-cols-7 gap-1.5">
                  {STAGES.map((stage, idx) => (
                    <button
                      key={stage.id}
                      onClick={() => handleStageSelect(idx)}
                      className="text-left focus:outline-none py-1"
                      aria-label={`Jump to ${stage.title}`}
                    >
                      <div className="h-1.5 rounded-full bg-white/20 overflow-hidden">
                        <motion.div
                          className="h-full bg-brand-accent rounded-full"
                          animate={{
                            width: idx <= activeIndex ? '100%' : '0%',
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
          </div>

          {/* Right: Interactive Before/After Sortex + Chapter List */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            <div className="liquid-glass-dark rounded-[24px] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-accent flex items-center gap-1.5">
                  <SlidersHorizontal className="h-3.5 w-3.5" /> Sortex Optical Check
                </span>
                <span className="text-[11px] font-black text-emerald-400 tabular-nums">{sortexSplit}% Clean</span>
              </div>

              <div className="relative h-36 rounded-2xl overflow-hidden border border-white/15 select-none">
                <img
                  src="/images/products/drying-guntur-yard.jpg"
                  alt="Raw sun-dried harvest before Sortex"
                  className="absolute inset-0 w-full h-full object-cover saturate-75 contrast-90"
                />
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sortexSplit}% 0 0)` }}
                >
                  <img
                    src="/images/products/teja-s17-solo.jpg"
                    alt="Sorted 99.9% optical grade pods"
                    className="w-full h-full object-cover saturate-115 contrast-105"
                  />
                </div>
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-brand-accent pointer-events-none"
                  style={{ left: `${sortexSplit}%` }}
                />
              </div>

              <input
                type="range"
                min={10}
                max={90}
                value={sortexSplit}
                onChange={(e) => setSortexSplit(Number(e.target.value))}
                aria-label="Compare before and after Sortex sorting"
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="liquid-glass-dark rounded-[24px] p-3 space-y-1.5 flex-1">
              {STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.id}
                    onClick={() => handleStageSelect(idx)}
                    className={`w-full text-left px-3 py-2 rounded-xl transition-all flex items-center justify-between text-xs ${
                      isActive ? 'bg-brand-primary/35 text-white font-black' : 'text-gray-300 hover:bg-white/5 font-semibold'
                    }`}
                  >
                    <span className="truncate">
                      {stage.num}. {stage.title}
                    </span>
                    <span className="flex items-center gap-1.5 tabular-nums text-[10px] text-brand-accent">
                      {stage.purity.toFixed(1)}%
                      {isActive && <CheckCircle2 className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
