'use client';

import React, { useState } from 'react';
import SamplePurchaseWidget from '@/components/shared/SamplePurchaseWidget';
import { type ChilliForm, type ChilliProduct } from '@/data/chillies';
import {
  generateProductCoaPdfBytes,
  generateProductSpecPdfBytes,
  triggerBrowserPdfDownload,
} from '@/lib/pdfGenerator';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Flame,
  ChevronRight,
  Download,
  FileText,
  Image as ImageIcon,
  Package,
  HelpCircle,
  FlaskConical,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

interface ProductDetailClientProps {
  product: ChilliProduct;
  initialForm?: string;
}

const FORM_LABELS: Record<ChilliForm, string> = {
  whole: 'Whole Pods',
  stemless: 'Stemless',
  powder: 'Powder',
  crushed: 'Crushed',
  flakes: 'Flakes',
  seeds: 'Seeds',
};

export default function ProductDetailClient({ product, initialForm }: ProductDetailClientProps) {
  const validInitialForm =
    initialForm && product.availableForms.includes(initialForm as ChilliForm)
      ? (initialForm as ChilliForm)
      : product.availableForms[0];

  const [selectedView, setSelectedView] = useState<'solo' | 'bulk'>('solo');
  const [activeForm, setActiveForm] = useState<ChilliForm>(validInitialForm);
  const [activeTab, setActiveTab] = useState<'specs' | 'applications' | 'logistics'>('specs');
  const [downloadingPdf, setDownloadingPdf] = useState<'spec' | 'coa' | null>(null);

  const activeFormSpec = product.formSpecs[activeForm];

  const handleDownloadSpec = async () => {
    setDownloadingPdf('spec');
    try {
      const bytes = await generateProductSpecPdfBytes(product);
      triggerBrowserPdfDownload(bytes, `ABHI-${product.slug}-Specification-Sheet.pdf`);
    } finally {
      setDownloadingPdf(null);
    }
  };

  const handleDownloadCoa = async () => {
    setDownloadingPdf('coa');
    try {
      const bytes = await generateProductCoaPdfBytes(product);
      triggerBrowserPdfDownload(bytes, `ABHI-${product.slug}-Certificate-of-Analysis.pdf`);
    } finally {
      setDownloadingPdf(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Breadcrumbs */}
      <nav className="text-xs text-brand-text/55 dark:text-gray-400 mb-5 flex items-center gap-1.5 font-semibold">
        <Link href="/" className="hover:text-brand-primary">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/products" className="hover:text-brand-primary">
          Products
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-brand-text dark:text-white">{product.name}</span>
      </nav>

      {/* Core Intro Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        {/* Visuals Column */}
        <div className="lg:col-span-5 bg-white dark:bg-brand-surface border border-gray-200/80 dark:border-white/10 p-6 rounded-2xl shadow-sm flex flex-col justify-between items-center text-center">
          <div className="w-full flex justify-between items-center mb-4">
            <span className="bg-brand-primary/10 text-brand-primary dark:text-brand-accent text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
              <Flame className="h-3 w-3 fill-brand-primary" /> {product.heat} Heat
            </span>
            <span className="text-xs text-brand-text/55 dark:text-gray-400 font-bold uppercase tracking-widest">
              Origin: {product.origin.split(',')[0]}
            </span>
          </div>

          <div className="w-full relative h-72 rounded-2xl overflow-hidden mb-4 bg-gray-100 dark:bg-brand-dark border border-gray-200/60 dark:border-white/10 flex items-center justify-center group">
            <img
              src={selectedView === 'solo' ? product.images.solo : product.images.bulk}
              alt={`${product.name} ${selectedView} photography`}
              className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
            />
            <div className="absolute top-3 left-3 bg-brand-dark/90 backdrop-blur-md text-white text-[10px] font-extrabold px-2.5 py-1 rounded-lg border border-white/10 uppercase tracking-wider">
              {selectedView === 'solo' ? 'Variety Pod View' : 'Bulk Harvest / Yard View'}
            </div>
          </div>

          <div className="w-full grid grid-cols-2 gap-2 p-1.5 bg-brand-bg dark:bg-brand-dark/60 rounded-xl border border-gray-200/60 dark:border-white/10 mb-5">
            <button
              onClick={() => setSelectedView('solo')}
              className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                selectedView === 'solo'
                  ? 'bg-brand-primary text-white shadow-md'
                  : 'text-brand-text/70 dark:text-gray-300 hover:text-brand-primary'
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" /> Variety Photo
            </button>
            <button
              onClick={() => setSelectedView('bulk')}
              className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                selectedView === 'bulk'
                  ? 'bg-brand-primary text-white shadow-md'
                  : 'text-brand-text/70 dark:text-gray-300 hover:text-brand-primary'
              }`}
            >
              <Package className="h-3.5 w-3.5" /> Bulk / Yard Photo
            </button>
          </div>

          <div className="w-full space-y-2">
            <h1 className="text-2xl sm:text-3xl font-black display-tight text-brand-text dark:text-white">
              {product.name}
            </h1>
            <p className="text-xs text-brand-text/60 dark:text-gray-400 uppercase tracking-widest font-extrabold tabular-nums">
              SHU: {product.shu} | ASTA: {product.asta}
            </p>
            <div className="flex flex-wrap gap-2 justify-center py-1">
              <span className="bg-gray-100 dark:bg-brand-dark text-brand-text/75 dark:text-gray-300 text-[10px] font-bold px-2.5 py-0.5 rounded border border-gray-200/60 dark:border-white/10">
                {product.organic ? 'Organic Certified' : 'Conventional Sourced'}
              </span>
              <span className="bg-gray-100 dark:bg-brand-dark text-brand-text/75 dark:text-gray-300 text-[10px] font-bold px-2.5 py-0.5 rounded border border-gray-200/60 dark:border-white/10">
                {product.machineCleaned ? 'Buhler Sortex Cleaned' : 'Hand Sorted'}
              </span>
              <span className="bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold px-2.5 py-0.5 rounded border border-emerald-500/20">
                {product.cropStatus}
              </span>
            </div>
          </div>
        </div>

        {/* Right Details Column */}
        <div className="lg:col-span-7 bg-white dark:bg-brand-surface border border-gray-200/80 dark:border-white/10 p-6 rounded-2xl shadow-sm flex flex-col justify-between space-y-5">
          <div className="space-y-5">
            <div>
              <h2 className="text-xs font-black text-brand-primary dark:text-brand-accent uppercase tracking-widest mb-1">
                Export Grade Dried Red Chilli • {product.origin}
              </h2>
              <p className="text-sm text-brand-text/80 dark:text-gray-200 leading-relaxed">{product.description}</p>
            </div>

            {/* Apple-Style LayoutId Form Morph Selector */}
            <div className="bg-brand-bg/70 dark:bg-brand-dark/50 p-4 rounded-2xl border border-gray-200/80 dark:border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-primary dark:text-brand-accent">
                  Select Processing Form (Live Spec Morph)
                </span>
                <span className="text-[10px] font-bold text-gray-500">{activeFormSpec?.label}</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {product.availableForms.map((formId) => {
                  const isActive = activeForm === formId;
                  return (
                    <button
                      key={formId}
                      type="button"
                      onClick={() => setActiveForm(formId)}
                      className={`relative px-3.5 py-2 rounded-xl text-xs font-extrabold transition-colors ${
                        isActive ? 'text-white' : 'text-brand-text/75 dark:text-gray-300 hover:text-brand-primary'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="form-morph-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 bg-brand-primary rounded-xl shadow-md"
                        />
                      )}
                      <span className="relative z-10">{FORM_LABELS[formId]}</span>
                    </button>
                  );
                })}
              </div>

              {activeFormSpec && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-gray-200/60 dark:border-white/10 text-xs tabular-nums">
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase font-bold block">Mesh / Cut</span>
                    <strong className="text-brand-text dark:text-white">{activeFormSpec.meshOrSize}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase font-bold block">Moisture</span>
                    <strong className="text-brand-text dark:text-white">{activeFormSpec.moisture}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase font-bold block">20ft / 40ft FCL</span>
                    <strong className="text-brand-primary dark:text-brand-accent">
                      {activeFormSpec.fcl20} / {activeFormSpec.fcl40}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase font-bold block">Lead Time</span>
                    <strong className="text-brand-text dark:text-white">{activeFormSpec.leadTime}</strong>
                  </div>
                </div>
              )}
            </div>

            {/* Why Buyers Choose This Variety (Key Advantages) */}
            <div className="bg-emerald-500/5 border border-emerald-500/25 p-4 rounded-2xl space-y-2.5">
              <h3 className="font-extrabold text-xs text-emerald-700 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="h-4 w-4" /> Why Buyers Choose {product.name} (Key Advantages)
              </h3>
              <ul className="space-y-2 text-xs text-brand-text/85 dark:text-gray-200">
                {product.advantages.map((adv, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Beginner Guide */}
            <div className="bg-brand-bg/50 dark:bg-brand-dark/50 p-4 rounded-xl border border-gray-200/70 dark:border-white/10 space-y-1.5">
              <h4 className="font-extrabold text-xs text-brand-primary dark:text-brand-accent uppercase tracking-wider flex items-center gap-1.5">
                <HelpCircle className="h-4 w-4" /> Quick Spec Summary
              </h4>
              <ul className="space-y-1 text-xs text-brand-text/80 dark:text-gray-300">
                <li>
                  <strong>Heat:</strong> {product.beginnerGuides.heatNotice}
                </li>
                <li>
                  <strong>Color:</strong> {product.beginnerGuides.colorNotice}
                </li>
                <li>
                  <strong>MOQ:</strong> {product.beginnerGuides.moqNotice}
                </li>
              </ul>
            </div>
          </div>

          {/* CTAs + Real PDF Downloads */}
          <div className="space-y-3 pt-2">
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href={`/?quote=${product.id}&form=${activeForm}#rfq-section`}
                className="bg-brand-primary hover:bg-brand-secondary text-white font-extrabold px-6 py-3.5 rounded-xl text-center text-sm flex-1 shadow-md shadow-brand-primary/15 transition-all"
              >
                Book / Request B2B Quote ({FORM_LABELS[activeForm]})
              </Link>

              <a
                href="#sample-purchase-section"
                className="border-2 border-brand-primary text-brand-primary dark:text-brand-accent hover:bg-brand-primary hover:text-white font-extrabold px-6 py-3.5 rounded-xl text-center text-sm flex-1 transition-all flex items-center justify-center gap-2"
              >
                <FlaskConical className="h-4 w-4" /> Book 1 kg Sample (Free)
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleDownloadSpec}
                disabled={downloadingPdf === 'spec'}
                className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 dark:bg-brand-dark dark:hover:bg-white/10 text-brand-text dark:text-white text-xs font-bold p-3 rounded-xl border border-gray-200/70 dark:border-white/10 transition-colors disabled:opacity-60"
              >
                <Download className="h-4 w-4 text-brand-primary shrink-0" />
                {downloadingPdf === 'spec' ? 'Generating PDF...' : 'Download Spec Sheet (PDF)'}
              </button>

              <button
                type="button"
                onClick={handleDownloadCoa}
                disabled={downloadingPdf === 'coa'}
                className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 dark:bg-brand-dark dark:hover:bg-white/10 text-brand-text dark:text-white text-xs font-bold p-3 rounded-xl border border-gray-200/70 dark:border-white/10 transition-colors disabled:opacity-60"
              >
                <FileText className="h-4 w-4 text-brand-primary shrink-0" />
                {downloadingPdf === 'coa' ? 'Generating PDF...' : 'Download Lab COA (PDF)'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications Tabs */}
      <div className="bg-white dark:bg-brand-surface border border-gray-200/80 dark:border-white/10 rounded-2xl shadow-sm overflow-hidden mb-6">
        <div className="flex border-b border-gray-100 dark:border-white/10 bg-brand-bg/30 overflow-x-auto whitespace-nowrap no-scrollbar">
          {[
            { id: 'specs', label: 'Technical Specifications' },
            { id: 'applications', label: 'Applications & Culinary Uses' },
            { id: 'logistics', label: 'Export & Logistics Details' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as 'specs' | 'applications' | 'logistics')}
              className={`px-6 py-4 text-xs uppercase font-extrabold tracking-wider border-b-2 transition-all ${
                activeTab === tab.id
                  ? 'border-brand-primary text-brand-primary bg-white dark:bg-brand-surface'
                  : 'border-transparent text-brand-text/60 dark:text-gray-400 hover:text-brand-primary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 tabular-nums">
              {Object.entries(product.specifications).map(([key, val]) => (
                <div
                  key={key}
                  className="flex justify-between items-center py-2.5 border-b border-gray-100 dark:border-white/10 text-sm"
                >
                  <span className="text-brand-text/55 dark:text-gray-400 font-bold">{key}</span>
                  <span className="font-extrabold text-brand-text dark:text-white">{val}</span>
                </div>
              ))}
              <div className="flex justify-between items-center py-2.5 border-b border-gray-100 dark:border-white/10 text-sm">
                <span className="text-brand-text/55 dark:text-gray-400 font-bold">Standard Packing</span>
                <span className="font-extrabold text-brand-text dark:text-white">
                  {activeFormSpec ? activeFormSpec.packing : product.packing.join(' / ')}
                </span>
              </div>
              <div className="flex justify-between items-center py-2.5 border-b border-gray-100 dark:border-white/10 text-sm">
                <span className="text-brand-text/55 dark:text-gray-400 font-bold">Harvest Season</span>
                <span className="font-extrabold text-brand-text dark:text-white">{product.harvestSeason}</span>
              </div>
            </div>
          )}

          {activeTab === 'applications' && (
            <div>
              <h4 className="font-extrabold text-sm text-brand-text dark:text-white uppercase tracking-wider mb-4">
                Recommended Industry Uses
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {product.applications.map((app) => (
                  <li key={app} className="flex items-center gap-2 text-brand-text/85 dark:text-gray-200 font-medium">
                    <span className="h-2 w-2 rounded-full bg-brand-primary" />
                    {app}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'logistics' && (
            <div className="space-y-3 text-sm leading-relaxed text-brand-text/85 dark:text-gray-200">
              <p>
                <strong>Incoterms Supported:</strong> FOB (Chennai / Krishnapatnam Port), CNF, CIF (any global destination port), DDP.
              </p>
              <p>
                <strong>Container Packing Capacity ({FORM_LABELS[activeForm]}):</strong> 20ft FCL loads{' '}
                {activeFormSpec ? activeFormSpec.fcl20 : product.containerCapacity.fcl20} and 40ft FCL loads{' '}
                {activeFormSpec ? activeFormSpec.fcl40 : product.containerCapacity.fcl40}.
              </p>
              <p>
                <strong>Documentation Provided:</strong> Certificate of Origin (APEDA), Phytosanitary Certificate, Bill of Lading, Commercial Invoice, Packing List, Laboratory COA (moisture, SHU, ASTA, aflatoxin), and Non-ETO HTST Sanitation Report.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Zero-Payment 1kg Sample Purchase Section */}
      <SamplePurchaseWidget product={product} />
    </div>
  );
}
