'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Flame, CheckCircle2, Scale, ArrowUpRight } from 'lucide-react';
import { useCurrency } from '@/context/CurrencyContext';
import type { ChilliProduct } from '@/data/chillies';

interface TiltProductCardProps {
  product: ChilliProduct;
  spotUsdMt?: number;
  formQuery?: string;
  subtitleOverride?: string;
  moistureLabel?: string;
  moistureValue?: string;
  fcl20Value?: string;
  showCompare?: boolean;
  isCompared?: boolean;
  onCompareToggle?: (id: string) => void;
}

function getHeatPercent(heat: ChilliProduct['heat']): number {
  switch (heat) {
    case 'Mild':
      return 22;
    case 'Medium':
      return 48;
    case 'High':
      return 70;
    case 'Very High':
      return 84;
    case 'Extremely High':
      return 96;
    default:
      return 50;
  }
}

function getAstaPercent(asta: string): number {
  const nums = asta.match(/\d+/g)?.map(Number) || [70];
  const maxVal = Math.max(...nums);
  return Math.min(100, Math.round((maxVal / 240) * 100));
}

export default function TiltProductCard({
  product,
  spotUsdMt,
  formQuery = '',
  subtitleOverride,
  moistureLabel = 'Min MOQ',
  moistureValue,
  fcl20Value,
  showCompare = false,
  isCompared = false,
  onCompareToggle,
}: TiltProductCardProps) {
  const { formatPrice } = useCurrency();
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), { stiffness: 260, damping: 24 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), { stiffness: 260, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
    cardRef.current?.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    cardRef.current?.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const heatPct = getHeatPercent(product.heat);
  const astaPct = getAstaPercent(product.asta);
  const activeSpot = spotUsdMt ?? product.defaultSpotUsdMt;
  const querySuffix = formQuery ? `?form=${formQuery}` : '';

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="soft-card specular-highlight h-full flex flex-col justify-between overflow-hidden p-3.5 transition-shadow duration-300 hover:shadow-2xl group"
      >
        {/* Lifted 3D Image Stage */}
        <div
          style={{ transform: 'translateZ(24px)' }}
          className="h-48 relative rounded-[20px] bg-gray-100 dark:bg-brand-dark overflow-hidden shadow-md"
        >
          <img
            src={product.images.solo}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          <div className="absolute top-3 left-3 liquid-glass-dark text-brand-accent text-[9px] font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1 uppercase tracking-wider">
            <Flame className="h-3 w-3 fill-brand-accent text-brand-accent" /> {product.heat}
          </div>

          {product.organic && (
            <div className="absolute top-3 right-3 bg-emerald-600/90 backdrop-blur-md text-white text-[9px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider border border-white/25">
              Organic
            </div>
          )}

          <div className="absolute bottom-2.5 left-2.5 right-2.5 liquid-glass-dark px-3.5 py-2 rounded-2xl flex justify-between items-center text-white">
            <span className="font-extrabold text-xs tracking-tight">{product.name}</span>
            <span className="text-[10px] text-gray-300 uppercase font-bold">
              {product.origin.split(',')[0]}
            </span>
          </div>
        </div>

        {/* Content & Plasma Bars */}
        <div className="p-2.5 pt-4 flex-1 flex flex-col justify-between space-y-3.5">
          <div className="space-y-3">
            <p className="text-xs text-brand-text/75 dark:text-gray-300 line-clamp-2 leading-relaxed">
              {subtitleOverride || product.description}
            </p>

            {/* Animated SHU & ASTA Plasma Bars */}
            <div className="space-y-2 bg-[#F5F5F7] dark:bg-brand-dark/60 p-3 rounded-2xl border border-gray-200/70 dark:border-white/10">
              <div>
                <div className="flex justify-between text-[10px] font-bold mb-1 tabular-nums">
                  <span className="text-gray-500 dark:text-gray-400 uppercase">Heat (SHU)</span>
                  <span className="text-brand-primary dark:text-brand-accent font-extrabold">{product.shu}</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${heatPct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-[#FF6B00] via-[#E53935] to-[#B71C1C]"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] font-bold mb-1 tabular-nums">
                  <span className="text-gray-500 dark:text-gray-400 uppercase">Color (ASTA)</span>
                  <span className="text-brand-text dark:text-white font-extrabold">{product.asta}</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${astaPct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-[#B71C1C] via-[#E53935] to-[#FFC107]"
                  />
                </div>
              </div>
            </div>

            <div className="bg-emerald-500/5 p-2.5 rounded-2xl border border-emerald-500/20 text-[11px] text-brand-text/80 dark:text-gray-300 flex items-start gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
              <span className="line-clamp-2">{product.advantages[0]}</span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-[10px] font-bold tabular-nums pt-0.5">
              <div>
                <span className="text-gray-400 block uppercase text-[9px]">{moistureLabel}</span>
                <span className="text-brand-text dark:text-white">{moistureValue || product.moq}</span>
              </div>
              <div>
                <span className="text-gray-400 block uppercase text-[9px]">20ft FCL</span>
                <span className="text-brand-text dark:text-white">{fcl20Value || product.containerCapacity.fcl20}</span>
              </div>
              <div className="text-right">
                <span className="text-gray-400 block uppercase text-[9px]">Ref Spot/MT</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-black">{formatPrice(activeSpot)}</span>
              </div>
            </div>
          </div>

          <div className="space-y-1.5 pt-1">
            <div className="flex gap-2">
              <Link
                href={`/products/${product.slug}${querySuffix}`}
                className="bg-brand-primary hover:bg-brand-secondary text-white text-xs font-extrabold py-2.5 px-3 rounded-xl flex-1 text-center transition-all flex items-center justify-center gap-1 focus-visible:outline-2 focus-visible:outline-brand-accent"
              >
                Specs &amp; 1kg Kit <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>

              {showCompare && onCompareToggle && (
                <button
                  onClick={() => onCompareToggle(product.id)}
                  className={`p-2.5 border rounded-xl transition-all focus-visible:outline-2 focus-visible:outline-brand-primary ${
                    isCompared
                      ? 'bg-brand-primary/15 border-brand-primary text-brand-primary dark:border-brand-accent dark:text-brand-accent'
                      : 'border-gray-200 dark:border-white/15 text-brand-text dark:text-gray-200 hover:border-brand-primary'
                  }`}
                  title="Compare Variety (up to 3)"
                  aria-label={`Compare ${product.name}`}
                >
                  <Scale className="h-4 w-4" />
                </button>
              )}
            </div>

            <Link
              href={`/?quote=${product.id}${formQuery ? `&form=${formQuery}` : ''}#rfq-section`}
              className="text-center block text-[11px] font-bold text-brand-primary hover:text-brand-secondary py-1 dark:text-brand-accent"
            >
              Book / Request Quote (No Payment)
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
