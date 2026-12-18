'use client';

import React, { useState } from 'react';
import SeedToExportShowcase from '@/components/shared/SeedToExportShowcase';
import { Factory } from 'lucide-react';

interface ProcessStep {
  step: string;
  title: string;
  machinery: string;
  standards: string;
  image: string;
  description: string;
}

const steps: ProcessStep[] = [
  {
    step: 'Step 01',
    title: 'Cold Storage & Warehousing',
    machinery: 'Climate-controlled warehouse (5°C to 10°C)',
    standards: 'HACCP Standard Storage',
    image: '/images/facility/cold-storage.jpg',
    description:
      'Chilli pods sourced from contract farmers in Telangana & Guntur enter cold storage immediately to preserve natural ASTA color, essential oils, and prevent aflatoxin formation.',
  },
  {
    step: 'Step 02',
    title: 'Aspirated Air Cleaning',
    machinery: 'High-volume vibro-screen air separators',
    standards: '99.5% purity grading',
    image: '/images/facility/air-cleaning.jpg',
    description:
      'Raw chillies pass through pre-cleaners where stones, dust, and light foreign particles are extracted via mechanical vibration screens and high-velocity air currents.',
  },
  {
    step: 'Step 03',
    title: 'Automated Destemming',
    machinery: 'Chilli Stem Cutting machines',
    standards: 'With or Without stalk specification',
    image: '/images/facility/destemming.jpg',
    description:
      'Based on buyer specs (stemless vs. with-stalk), pods pass through specialized rollers and rotary cutting blades that separate green calyx stalks cleanly without breaking pods.',
  },
  {
    step: 'Step 04',
    title: 'Optical Color Sorting',
    machinery: 'Buhler Sortex CCD Color Sorter',
    standards: 'Zero discolored pods',
    image: '/images/facility/sortex.jpg',
    description:
      'High-speed optical sorting cameras scan each falling pod, instantly ejecting discolored, pale yellow, or damaged chillies to guarantee uniform red integrity.',
  },
  {
    step: 'Step 05',
    title: 'Milling & Pulverization',
    machinery: 'Water-cooled pin mill grinders',
    standards: 'Custom mesh size (40 - 80 mesh)',
    image: '/images/facility/milling.jpg',
    description:
      'For powder, crushed, and flake orders, sorted pods enter chilled milling lines. Water-cooled grinding prevents heat buildup, locking in pungent volatile oils.',
  },
  {
    step: 'Step 06',
    title: 'Continuous Steam Sterilization',
    machinery: 'HTST (High Temperature Short Time) Sterilizer',
    standards: 'Total Plate Count (TPC) < 10,000 cfu/g',
    image: '/images/facility/htst-sterilizer.jpg',
    description:
      'Pure saturated steam eliminates Salmonella, E. coli, yeasts, and molds with 0.00 mg/kg chemical ETO fumigation residue, complying with strict EU and US FDA rules.',
  },
  {
    step: 'Step 07',
    title: 'Metal Detection & Quality Lab',
    machinery: 'In-line magnet separators & metal detectors',
    standards: 'Ferrous/Non-ferrous detection (0.5mm)',
    image: '/images/facility/metal-detector.jpg',
    description:
      'Spices pass magnetic bars and in-line metal detectors while our QA lab verifies moisture, ASTA color, and HPLC capsaicin levels for every container COA.',
  },
  {
    step: 'Step 08',
    title: 'Sanitary Automated Packing',
    machinery: 'Form-Fill-Seal bagging machines',
    standards: '10kg, 20kg, 25kg, 50kg export bags',
    image: '/images/facility/packing.jpg',
    description:
      'Finished chillies are sealed inside multi-layer paper bags, HDPE/PP sacks, or vacuum jute bags inside positive-pressure clean rooms before FCL loading.',
  },
];

function FacilityImage({ src, alt, step }: { src: string; alt: string; step: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="h-36 bg-gradient-to-br from-brand-dark via-[#220707] to-brand-dark flex flex-col items-center justify-center text-white p-4 text-center">
        <Factory className="h-7 w-7 text-brand-accent mb-1.5" />
        <span className="text-[10px] font-black uppercase tracking-widest text-brand-accent">{step}</span>
        <span className="text-[11px] font-bold text-gray-300">{alt}</span>
      </div>
    );
  }

  return (
    <div className="h-36 bg-brand-dark overflow-hidden relative">
      <img
        src={src}
        alt={alt}
        onError={() => setFailed(true)}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
    </div>
  );
}

export default function ProcessingPlantClient() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <span className="bg-brand-primary/10 text-brand-primary dark:text-brand-accent text-[10px] font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-block mb-3">
            Modern Export Infrastructure
          </span>
          <h1 className="text-3xl sm:text-4xl font-black display-tight text-brand-text dark:text-white">
            Guntur &amp; Telangana <span className="text-brand-primary">Processing Facility</span>
          </h1>
          <p className="text-sm text-brand-text/65 dark:text-gray-400 mt-2 leading-relaxed">
            Step-by-step tour of our cleaning, destemming, Buhler Sortex optical sorting, chilled grinding, and Non-ETO HTST steam sterilization pipeline.
          </p>
        </div>

        {/* 8-Step Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-10">
          {steps.map((s) => (
            <div
              key={s.step}
              className="bg-white dark:bg-brand-surface border border-gray-200/80 dark:border-white/10 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between group hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <FacilityImage src={s.image} alt={s.title} step={s.step} />
                <div className="p-5 space-y-3">
                  <div className="flex justify-between items-center border-b border-gray-100 dark:border-white/10 pb-2">
                    <span className="font-extrabold text-brand-primary dark:text-brand-accent text-[11px] uppercase tracking-wider">
                      {s.step}
                    </span>
                    <span className="bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                      Active Line
                    </span>
                  </div>
                  <h3 className="font-black text-base text-brand-text dark:text-white group-hover:text-brand-primary transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-xs text-brand-text/75 dark:text-gray-300 leading-relaxed">{s.description}</p>
                </div>
              </div>

              <div className="p-4 bg-brand-bg/60 dark:bg-brand-dark/50 border-t border-gray-100 dark:border-white/10 text-[10px] space-y-1.5">
                <div>
                  <span className="text-gray-400 block font-bold uppercase">Machinery</span>
                  <span className="font-bold text-brand-text dark:text-white line-clamp-1">{s.machinery}</span>
                </div>
                <div className="pt-1 border-t border-gray-200/60 dark:border-white/10">
                  <span className="text-gray-400 block font-bold uppercase">Compliance Standard</span>
                  <span className="font-bold text-brand-primary dark:text-brand-accent">{s.standards}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Plant Stats */}
        <div className="bg-brand-dark text-white rounded-3xl p-8 border border-white/10 grid grid-cols-1 md:grid-cols-3 gap-6 text-center mb-10">
          <div>
            <span className="text-2xl font-black text-brand-accent tabular-nums">15,000 MT</span>
            <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-bold">Annual Capacity</p>
          </div>
          <div className="border-t md:border-t-0 md:border-l md:border-r border-white/10 py-4 md:py-0">
            <span className="text-2xl font-black text-brand-accent tabular-nums">99.9% Purity</span>
            <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-bold">Buhler Sortex Clean Rate</p>
          </div>
          <div>
            <span className="text-2xl font-black text-brand-accent">HTST Steam</span>
            <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-bold">Non-ETO Chemical-Free</p>
          </div>
        </div>
      </div>

      {/* Seed-to-Export Showcase */}
      <SeedToExportShowcase />
    </>
  );
}
