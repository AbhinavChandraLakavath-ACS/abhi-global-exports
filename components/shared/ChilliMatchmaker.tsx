'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { chillies, type ChilliForm, type ChilliProduct } from '@/data/chillies';
import { defaultExportDestinations } from '@/components/shared/ExportRouteMap';
import { Flame, Sparkles, ArrowRight, Ship, CheckCircle2, Sliders } from 'lucide-react';

type EndUse = 'sauce' | 'color' | 'everyday' | 'specialty';

const END_USES: { id: EndUse; label: string; desc: string }[] = [
  { id: 'sauce', label: 'Hot Sauces & Capsaicin Extracts', desc: 'High SHU intensity & extraction yield' },
  { id: 'color', label: 'Natural Color & Mild Curries', desc: 'High 130–240 ASTA crimson pigment' },
  { id: 'everyday', label: 'Commercial Powder & Flakes', desc: 'Balanced heat & year-round consistency' },
  { id: 'specialty', label: 'Gourmet & Ethnic Whole Pods', desc: 'Unique spherical/fleshy aroma profiles' },
];

const FORMS: { id: ChilliForm; label: string }[] = [
  { id: 'whole', label: 'Whole' },
  { id: 'stemless', label: 'Stemless' },
  { id: 'powder', label: 'Powder' },
  { id: 'crushed', label: 'Crushed' },
  { id: 'flakes', label: 'Flakes' },
  { id: 'seeds', label: 'Seeds' },
];

const INCOTERMS = ['FOB', 'CIF', 'CNF', 'DDP'] as const;

function getMidShu(shu: string): number {
  const nums = shu.replace(/,/g, '').match(/\d+/g)?.map(Number) || [35000];
  if (nums.length >= 2) return (nums[0] + nums[1]) / 2;
  return nums[0];
}

export default function ChilliMatchmaker() {
  const [endUse, setEndUse] = useState<EndUse>('sauce');
  const [targetHeatShu, setTargetHeatShu] = useState<number>(80000);
  const [selectedForm, setSelectedForm] = useState<ChilliForm>('whole');

  // Container Load Slider (5 MT -> 28 MT)
  const [containerMt, setContainerMt] = useState<number>(14);
  const [selectedPortIdx, setSelectedPortIdx] = useState<number>(0);
  const [incoterm, setIncoterm] = useState<(typeof INCOTERMS)[number]>('CIF');

  const recommendations = useMemo(() => {
    const scored = chillies
      .filter((c) => c.availableForms.includes(selectedForm))
      .map((c) => {
        let score = 0;
        const midShu = getMidShu(c.shu);
        const shuDiff = Math.abs(midShu - targetHeatShu);
        score += Math.max(0, 60 - shuDiff / 2200);

        if (endUse === 'sauce' && (c.id === 'teja-s17' || c.id === 'bird-eye' || c.id === '341')) score += 40;
        if (endUse === 'color' && (c.id === 'byadgi' || c.id === 'kashmiri' || c.id === 'wrinkle-chilli')) score += 40;
        if (endUse === 'everyday' && (c.id === 'sannam-s4' || c.id === '334' || c.id === 'guntur')) score += 40;
        if (endUse === 'specialty' && (c.id === 'mundu' || c.id === 'tomato-chilli' || c.id === 'kashmiri')) score += 40;

        return { product: c, score };
      })
      .sort((a, b) => b.score - a.score);

    return scored.slice(0, 2).map((s) => s.product);
  }, [endUse, targetHeatShu, selectedForm]);

  const activeRoute = defaultExportDestinations[selectedPortIdx] || defaultExportDestinations[0];
  const containerType = containerMt <= 14 ? '1 × 20ft FCL' : containerMt <= 25 ? '1 × 40ft FCL' : '1 × 40ft HC + LCL';
  const fillPercentage = Math.min(100, Math.round((containerMt / 28) * 100));

  return (
    <section className="py-10 lg:py-12 bg-brand-bg dark:bg-brand-dark border-y border-gray-200/70 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-brand-primary font-black uppercase tracking-widest text-xs block mb-1.5">
              3-Click Sourcing Engine
            </span>
            <h2 className="text-2xl sm:text-3xl font-black display-tight text-brand-text dark:text-white">
              Chilli Matchmaker &amp; Container Load Planner
            </h2>
          </div>
          <p className="text-xs text-brand-text/65 dark:text-gray-400 max-w-md">
            Dial in your application, Scoville heat target, and export form to match the ideal Indian harvest lot — then size your 20ft/40ft container.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: 3-Click Matchmaker Wizard */}
          <div className="lg:col-span-7 bg-white dark:bg-brand-surface rounded-3xl border border-gray-200/80 dark:border-white/10 p-6 shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              {/* Step 1: End Use */}
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-primary block mb-2">
                  1. Select End Use
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {END_USES.map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => setEndUse(u.id)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        endUse === u.id
                          ? 'bg-brand-primary/10 border-brand-primary text-brand-text dark:text-white shadow-sm'
                          : 'bg-brand-bg/60 dark:bg-brand-dark/50 border-gray-200 dark:border-white/10 text-brand-text/80 dark:text-gray-300 hover:border-brand-primary/40'
                      }`}
                    >
                      <div className="text-xs font-extrabold flex items-center justify-between">
                        <span>{u.label}</span>
                        {endUse === u.id && <CheckCircle2 className="h-3.5 w-3.5 text-brand-primary shrink-0" />}
                      </div>
                      <span className="text-[10px] text-brand-text/60 dark:text-gray-400 block mt-0.5">{u.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Heat Slider */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-[10px] font-black uppercase tracking-widest text-brand-primary">
                    2. Target Heat Intensity
                  </span>
                  <span className="text-xs font-black text-brand-primary dark:text-brand-accent tabular-nums flex items-center gap-1">
                    <Flame className="h-3.5 w-3.5" /> ~{targetHeatShu.toLocaleString()} SHU
                  </span>
                </div>
                <input
                  type="range"
                  min={2000}
                  max={140000}
                  step={2000}
                  value={targetHeatShu}
                  onChange={(e) => setTargetHeatShu(Number(e.target.value))}
                  className="w-full accent-[#B71C1C] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-bold text-gray-400 mt-1">
                  <span>Mild (2k SHU)</span>
                  <span>Medium (40k SHU)</span>
                  <span>Extreme (140k SHU)</span>
                </div>
              </div>

              {/* Step 3: Export Form */}
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-primary block mb-2">
                  3. Required Processing Form
                </span>
                <div className="flex flex-wrap gap-2">
                  {FORMS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSelectedForm(f.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all border ${
                        selectedForm === f.id
                          ? 'bg-brand-primary text-white border-brand-primary shadow-md'
                          : 'bg-brand-bg dark:bg-brand-dark/60 text-brand-text/75 dark:text-gray-300 border-gray-200 dark:border-white/10 hover:border-brand-primary'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Recommended Matches */}
            <div className="pt-4 border-t border-gray-100 dark:border-white/10 space-y-3">
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" /> Top Recommended Varieties ({selectedForm.toUpperCase()})
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {recommendations.map((rec: ChilliProduct) => (
                  <div
                    key={rec.id}
                    className="p-3.5 rounded-2xl bg-brand-bg/70 dark:bg-brand-dark/60 border border-gray-200/80 dark:border-white/10 flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={rec.images.solo}
                        alt={rec.name}
                        className="w-12 h-12 rounded-xl object-cover shrink-0 border border-gray-200 dark:border-white/10"
                      />
                      <div className="min-w-0">
                        <h4 className="font-black text-sm text-brand-text dark:text-white truncate">{rec.name}</h4>
                        <span className="text-[10px] font-bold text-brand-primary dark:text-brand-accent tabular-nums block">
                          {rec.shu} SHU • {rec.asta} ASTA
                        </span>
                      </div>
                    </div>
                    <p className="text-[11px] text-brand-text/70 dark:text-gray-300 line-clamp-2 leading-relaxed">
                      {rec.advantages[0]}
                    </p>
                    <div className="flex gap-2">
                      <Link
                        href={`/?quote=${rec.id}&form=${selectedForm}&qty=${containerMt}#rfq-section`}
                        className="flex-1 bg-brand-primary hover:bg-brand-secondary text-white text-[11px] font-extrabold py-2 px-3 rounded-lg text-center flex items-center justify-center gap-1 transition-all"
                      >
                        Book / Request Quote <ArrowRight className="h-3 w-3" />
                      </Link>
                      <Link
                        href={`/products/${rec.slug}`}
                        className="px-2.5 py-2 rounded-lg border border-gray-200 dark:border-white/15 text-[11px] font-bold text-brand-text dark:text-white hover:border-brand-primary"
                      >
                        Specs
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Visual 5 MT -> 28 MT Container Load Estimator */}
          <div className="lg:col-span-5 bg-brand-dark text-white rounded-3xl border border-white/10 p-6 shadow-xl flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-accent flex items-center gap-1.5">
                  <Ship className="h-3.5 w-3.5" /> Container Load Planner
                </span>
                <span className="bg-white/10 px-2.5 py-1 rounded-full text-[10px] font-black text-emerald-400">
                  {containerType}
                </span>
              </div>

              <div>
                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-xs text-gray-300 font-bold flex items-center gap-1.5">
                    <Sliders className="h-3.5 w-3.5 text-brand-accent" /> Order Volume
                  </span>
                  <span className="text-2xl font-black text-brand-accent tabular-nums">{containerMt} MT</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={28}
                  step={1}
                  value={containerMt}
                  onChange={(e) => setContainerMt(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-gray-400 font-bold mt-1 tabular-nums">
                  <span>5 MT (LCL)</span>
                  <span>14 MT (20ft Whole)</span>
                  <span>24–28 MT (40ft)</span>
                </div>
              </div>

              {/* Visual Container Fill Bar */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2">
                <div className="flex justify-between text-[11px] font-bold">
                  <span className="text-gray-300">Container Capacity Fill</span>
                  <span className="text-brand-accent tabular-nums">{fillPercentage}%</span>
                </div>
                <div className="h-4 bg-black/50 rounded-full overflow-hidden border border-white/10 p-0.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent transition-all duration-300"
                    style={{ width: `${fillPercentage}%` }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2 text-[11px] tabular-nums">
                  <div className="bg-white/5 rounded-xl p-2.5">
                    <span className="text-gray-400 text-[10px] block">20kg Jute Sacks</span>
                    <strong className="text-white">{(containerMt * 50).toLocaleString()} Bags</strong>
                  </div>
                  <div className="bg-white/5 rounded-xl p-2.5">
                    <span className="text-gray-400 text-[10px] block">50kg Jute Sacks</span>
                    <strong className="text-white">{(containerMt * 20).toLocaleString()} Bags</strong>
                  </div>
                </div>
              </div>

              {/* Port & Incoterm Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                    Target Port Route
                  </label>
                  <select
                    value={selectedPortIdx}
                    onChange={(e) => setSelectedPortIdx(Number(e.target.value))}
                    className="w-full bg-white/10 border border-white/15 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none"
                  >
                    {defaultExportDestinations.map((d, idx) => (
                      <option key={d.id} value={idx} className="bg-brand-dark text-white">
                        {d.name} ({d.country.split(' ')[0]})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                    Trade Incoterm
                  </label>
                  <div className="grid grid-cols-4 gap-1">
                    {INCOTERMS.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setIncoterm(term)}
                        className={`py-2 rounded-lg text-[10px] font-black border transition-all ${
                          incoterm === term
                            ? 'bg-brand-accent text-brand-dark border-brand-accent'
                            : 'bg-white/5 text-gray-300 border-white/10 hover:bg-white/10'
                        }`}
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">Gateway Port:</span>
                <span className="font-bold text-white">{activeRoute.port}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Est. Ocean Transit:</span>
                <span className="font-black text-emerald-400 tabular-nums">{activeRoute.transitDays}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Dispatch Origin:</span>
                <span className="font-bold text-brand-accent">Telangana / Chennai &amp; Krishnapatnam</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
