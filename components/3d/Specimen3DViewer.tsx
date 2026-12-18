'use client';

import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Flame, Image as ImageIcon, Package, Sparkles } from 'lucide-react';
import type { ChilliProduct } from '@/data/chillies';

interface Specimen3DViewerProps {
  product: ChilliProduct;
  selectedView: 'solo' | 'bulk';
  onSelectView: (view: 'solo' | 'bulk') => void;
  activeFormLabel: string;
  activeMoisture: string;
  activeFcl20: string;
}

export default function Specimen3DViewer({
  product,
  selectedView,
  onSelectView,
  activeFormLabel,
  activeMoisture,
  activeFcl20,
}: Specimen3DViewerProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 220, damping: 24 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { stiffness: 220, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="obsidian-stage rounded-[28px] p-5 sm:p-6 border border-white/15 shadow-2xl text-white flex flex-col justify-between space-y-5 relative overflow-hidden">
      {/* Top Specimen HUD Header */}
      <div className="flex justify-between items-center relative z-10">
        <span className="liquid-glass-dark text-brand-accent text-[10px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider flex items-center gap-1.5">
          <Flame className="h-3.5 w-3.5 fill-brand-accent text-brand-accent" /> {product.heat} • {activeFormLabel}
        </span>
        <span className="text-[10px] text-gray-300 font-bold uppercase tracking-widest">
          3D Specimen HUD
        </span>
      </div>

      {/* 3D Orbital Pedestal & Parallax Depth Stage */}
      <div
        ref={stageRef}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: 1200 }}
        className="relative py-2"
      >
        <motion.div
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="relative h-72 sm:h-80 rounded-[24px] overflow-hidden border border-white/20 bg-black/50 shadow-2xl"
        >
          {/* Floating Specimen Image */}
          <img
            src={selectedView === 'solo' ? product.images.solo : product.images.bulk}
            alt={`${product.name} ${selectedView} photography`}
            className={`w-full h-full object-cover transition-transform duration-500 ${hovered ? 'scale-105' : 'scale-100'}`}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25 pointer-events-none" />

          {/* Orbital Glow Ring */}
          <div className="absolute inset-3 rounded-[18px] border border-brand-accent/25 pointer-events-none" />

          {/* Floating Spec HUD Overlay */}
          <div
            style={{ transform: 'translateZ(26px)' }}
            className="absolute top-3 left-3 liquid-glass-dark px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1.5 text-white"
          >
            <Sparkles className="h-3 w-3 text-brand-accent" />
            {selectedView === 'solo' ? 'Variety Pod Specimen' : 'Bulk Harvest & Sacks'}
          </div>

          <div
            style={{ transform: 'translateZ(28px)' }}
            className="absolute bottom-3 left-3 right-3 liquid-glass-dark rounded-2xl p-3 grid grid-cols-4 gap-2 text-center tabular-nums"
          >
            <div>
              <span className="text-[9px] text-gray-400 uppercase font-bold block">SHU</span>
              <strong className="text-[11px] font-black text-brand-accent">{product.shu.split('-')[0].trim()}</strong>
            </div>
            <div>
              <span className="text-[9px] text-gray-400 uppercase font-bold block">ASTA</span>
              <strong className="text-[11px] font-black text-white">{product.asta}</strong>
            </div>
            <div>
              <span className="text-[9px] text-gray-400 uppercase font-bold block">Moisture</span>
              <strong className="text-[11px] font-black text-emerald-400">{activeMoisture}</strong>
            </div>
            <div>
              <span className="text-[9px] text-gray-400 uppercase font-bold block">20ft FCL</span>
              <strong className="text-[11px] font-black text-white">{activeFcl20}</strong>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Liquid Glass Solo / Bulk Switcher */}
      <div className="grid grid-cols-2 gap-2 p-1.5 liquid-glass-dark rounded-2xl relative z-10">
        <button
          type="button"
          onClick={() => onSelectView('solo')}
          className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            selectedView === 'solo'
              ? 'bg-brand-primary text-white shadow-lg'
              : 'text-gray-300 hover:text-white'
          }`}
        >
          <ImageIcon className="h-3.5 w-3.5" /> Variety Specimen
        </button>
        <button
          type="button"
          onClick={() => onSelectView('bulk')}
          className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            selectedView === 'bulk'
              ? 'bg-brand-primary text-white shadow-lg'
              : 'text-gray-300 hover:text-white'
          }`}
        >
          <Package className="h-3.5 w-3.5" /> Bulk / Yard View
        </button>
      </div>

      {/* Title & Badges */}
      <div className="text-center space-y-2 relative z-10">
        <h1 className="text-2xl sm:text-3xl font-black display-futuristic text-white">{product.name}</h1>
        <p className="text-xs text-gray-300 uppercase tracking-widest font-extrabold tabular-nums">
          Origin: {product.origin}
        </p>
        <div className="flex flex-wrap gap-2 justify-center pt-1">
          <span className="bg-white/10 text-gray-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-white/15">
            {product.organic ? 'Organic Certified' : 'Conventional Sourced'}
          </span>
          <span className="bg-white/10 text-gray-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-white/15">
            {product.machineCleaned ? 'Buhler Sortex Cleaned' : 'Hand Sorted'}
          </span>
          <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-400/25">
            {product.cropStatus}
          </span>
        </div>
      </div>
    </div>
  );
}
