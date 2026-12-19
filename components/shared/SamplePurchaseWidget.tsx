'use client';

import React, { useState } from 'react';
import type { ChilliProduct } from '@/data/chillies';
import {
  FlaskConical,
  CheckCircle2,
  ShieldCheck,
  Truck,
  FileText,
  Package,
  AlertCircle,
  ArrowRight,
  PhoneCall,
} from 'lucide-react';

interface SamplePurchaseWidgetProps {
  product: ChilliProduct;
}

export default function SamplePurchaseWidget({ product }: SamplePurchaseWidgetProps) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    country: 'United States',
    sampleType: 'Whole Pods (With Stalk)',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [orderCode, setOrderCode] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          order_type: 'SAMPLE_1KG',
          buyer_name: formData.name,
          company_name: formData.company,
          buyer_email: formData.email,
          buyer_phone: formData.phone,
          country: formData.country,
          destination_port: `${formData.city} (${formData.zipCode})`,
          items: [
            {
              productId: product.id,
              name: product.name,
              form: formData.sampleType,
              quantityMt: 0.001,
            },
          ],
          packaging: '1.0 KG Vacuum Sealed Sample Kit',
          incoterm: 'DHL/FedEx Express Air (HYD)',
          notes: `Sample Address: ${formData.address}, ${formData.city}, ${formData.zipCode}, ${formData.country} | Format: ${formData.sampleType}`,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setOrderCode(data.order_code || `AGE-2026-${Math.floor(1000 + Math.random() * 9000)}`);
        setSubmitted(true);
      } else {
        setErrorMessage(data.error || 'Failed to submit sample booking. Please try again.');
      }
    } catch {
      setErrorMessage('Network error occurred. Please check your connection or WhatsApp +91 9866353270.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="sample-purchase-section" className="mt-8 mb-8 scroll-mt-28">
      <div className="bg-white dark:bg-brand-surface border-2 border-brand-primary/20 dark:border-brand-primary/40 rounded-3xl p-5 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-brand-primary via-brand-accent to-brand-secondary" />

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-gray-100 dark:border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 bg-brand-primary/10 text-brand-primary dark:text-brand-accent text-xs font-black px-3 py-1.5 rounded-full uppercase tracking-wider mb-2">
              <FlaskConical className="h-4 w-4" /> Zero-Payment B2B Quality Sample Booking
            </div>
            <h2 className="text-2xl sm:text-3xl font-black display-tight text-brand-text dark:text-white">
              Book 1 kg Quality Evaluation Kit
            </h2>
            <p className="text-xs sm:text-sm text-brand-text/65 dark:text-gray-400 mt-1 max-w-2xl">
              Inspect physical ASTA color, SHU pungency, moisture, and pod grade for{' '}
              <strong className="text-brand-primary dark:text-brand-accent">{product.name}</strong> before committing to container orders.
            </p>
          </div>

          <div className="bg-gradient-to-br from-brand-primary to-brand-secondary text-white p-4 sm:p-5 rounded-2xl text-center md:text-right shrink-0 shadow-lg shadow-brand-primary/20">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-white/85 block">
              Zero Online Payment Required
            </span>
            <div className="text-xl sm:text-2xl font-black tracking-tight mt-0.5">
              Direct Express Booking
            </div>
            <span className="text-[10px] font-bold text-brand-accent block mt-1">
              1kg Vacuum Sample + Lab COA + HYD Air Dispatch
            </span>
          </div>
        </div>

        {/* Strict Limit Notice */}
        <div className="my-5 bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-300 rounded-2xl p-4 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm">
            <strong className="font-extrabold block text-amber-700 dark:text-amber-400 uppercase tracking-wider">
              Strict Sample Allocation: 1.0 KG Maximum Per Company
            </strong>
            <span>
              No credit card or online checkout required. Book your 1 kg sample kit below and our Export Director will call and confirm DHL/FedEx dispatch directly.
            </span>
          </div>
        </div>

        {submitted ? (
          <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-6 sm:p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h3 className="text-2xl font-black text-emerald-900 dark:text-emerald-300">
              Sample Booking Received!
            </h3>
            <p className="text-xs sm:text-sm text-emerald-800 dark:text-emerald-300 max-w-lg mx-auto">
              Reference:{' '}
              <span className="font-extrabold font-mono bg-emerald-200/70 dark:bg-emerald-900/70 px-2 py-0.5 rounded">
                {orderCode}
              </span>
              . <strong>Our Export Director will call &amp; confirm shortly</strong> to coordinate DHL/FedEx air courier dispatch for{' '}
              <strong>{product.name}</strong>.
            </p>

            <div className="bg-white dark:bg-brand-dark p-4 rounded-xl border border-emerald-200 dark:border-emerald-800 text-left max-w-md mx-auto space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-500">Sample Variety:</span>
                <span className="font-bold">{product.name} (1.0 kg)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Format:</span>
                <span className="font-bold">{formData.sampleType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Destination:</span>
                <span className="font-bold">
                  {formData.city}, {formData.country}
                </span>
              </div>
            </div>

            <button
              onClick={() => setSubmitted(false)}
              className="bg-brand-primary hover:bg-brand-secondary text-white font-extrabold px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-colors"
            >
              Book Sample For Another Variety
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Inclusions */}
            <div className="lg:col-span-5 space-y-3">
              <h3 className="font-black text-sm uppercase tracking-wider text-brand-text dark:text-white flex items-center gap-2">
                <Package className="h-4 w-4 text-brand-primary" /> Included in 1 kg Evaluation Kit:
              </h3>

              {[
                {
                  icon: <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />,
                  title: '1.0 KG Hermetically Vacuum-Sealed Lot',
                  desc: 'Moisture-locked pack preserving natural ASTA color and essential capsaicin oils.',
                },
                {
                  icon: <FileText className="h-5 w-5 text-brand-primary shrink-0 mt-0.5" />,
                  title: 'Official Lab COA & HPLC Certificate',
                  desc: 'Certified laboratory test sheet detailing SHU pungency, ASTA color value, and moisture %.',
                },
                {
                  icon: <Truck className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />,
                  title: 'Express Air Dispatch from Hyderabad (HYD)',
                  desc: 'Coordinated via DHL / FedEx Express directly to your purchasing desk or QA lab.',
                },
                {
                  icon: <ShieldCheck className="h-5 w-5 text-purple-500 shrink-0 mt-0.5" />,
                  title: 'Non-ETO HTST Sterilized Lot',
                  desc: 'Compliant with EU, US FDA, GCC, and ASEAN import food-safety guidelines.',
                },
              ].map((inc) => (
                <div
                  key={inc.title}
                  className="flex items-start gap-3 bg-brand-bg/60 dark:bg-brand-dark/50 p-3.5 rounded-xl border border-gray-200/70 dark:border-white/10"
                >
                  {inc.icon}
                  <div>
                    <strong className="text-xs font-extrabold text-brand-text dark:text-white block">{inc.title}</strong>
                    <span className="text-[11px] text-brand-text/70 dark:text-gray-400 leading-snug block">
                      {inc.desc}
                    </span>
                  </div>
                </div>
              ))}

              <div className="p-4 rounded-xl border border-gray-200/80 dark:border-white/10 bg-gray-50/70 dark:bg-brand-dark/40 text-[11px] text-gray-600 dark:text-gray-300 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-brand-primary dark:text-brand-accent">
                  <PhoneCall className="h-3.5 w-3.5" /> Direct Director Confirmation
                </div>
                <p>No online checkout fees. Lalu Lakavath (+91 9866353270) confirms dispatch schedules offline.</p>
              </div>
            </div>

            {/* Right: Zero-Payment Booking Form */}
            <div className="lg:col-span-7 bg-brand-bg/40 dark:bg-brand-dark/60 p-5 sm:p-6 rounded-2xl border border-gray-200/80 dark:border-white/10">
              <h3 className="font-extrabold text-sm text-brand-text dark:text-white mb-4 flex items-center justify-between">
                <span>Shipping &amp; Contact Details</span>
                <span className="text-xs font-bold text-brand-primary bg-brand-primary/10 px-2.5 py-0.5 rounded-full">
                  1.0 KG Fixed Allocation
                </span>
              </h3>

              {errorMessage && (
                <div className="mb-4 bg-red-50 dark:bg-red-950/40 border border-red-200 text-red-700 dark:text-red-300 text-xs p-3 rounded-xl">
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-extrabold text-brand-text/70 dark:text-gray-300 uppercase tracking-wider mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-white dark:bg-brand-dark border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-brand-primary text-brand-text dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-extrabold text-brand-text/70 dark:text-gray-300 uppercase tracking-wider mb-1">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      name="company"
                      required
                      placeholder="e.g. Global Foods Corp"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-white dark:bg-brand-dark border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-brand-primary text-brand-text dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-extrabold text-brand-text/70 dark:text-gray-300 uppercase tracking-wider mb-1">
                      Work Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="john@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-white dark:bg-brand-dark border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-brand-primary text-brand-text dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-extrabold text-brand-text/70 dark:text-gray-300 uppercase tracking-wider mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+1 555 000 0000"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-white dark:bg-brand-dark border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-brand-primary text-brand-text dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-extrabold text-brand-text/70 dark:text-gray-300 uppercase tracking-wider mb-1">
                    Preferred Sample Processing Format
                  </label>
                  <select
                    name="sampleType"
                    value={formData.sampleType}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-white dark:bg-brand-dark border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-brand-primary text-brand-text dark:text-white font-medium"
                  >
                    <option value="Whole Pods (With Stalk)">Whole Pods (With Stalk)</option>
                    <option value="Stemless Pods (Without Stalk)">Stemless Pods (Without Stalk)</option>
                    <option value="Fine Ground Chilli Powder">Fine Ground Chilli Powder</option>
                    <option value="Crushed Flakes (Coarse)">Crushed Flakes (Coarse)</option>
                    <option value="Chilli Seeds Only">Chilli Seeds Only</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-extrabold text-brand-text/70 dark:text-gray-300 uppercase tracking-wider mb-1">
                    Destination Shipping Address *
                  </label>
                  <input
                    type="text"
                    name="address"
                    required
                    placeholder="Street Address, Suite / Building"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-white dark:bg-brand-dark border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-brand-primary text-brand-text dark:text-white mb-2"
                  />
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      name="city"
                      required
                      placeholder="City"
                      value={formData.city}
                      onChange={handleChange}
                      className="px-3 py-2 text-xs rounded-xl bg-white dark:bg-brand-dark border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-brand-primary text-brand-text dark:text-white"
                    />
                    <input
                      type="text"
                      name="zipCode"
                      required
                      placeholder="ZIP / Postal"
                      value={formData.zipCode}
                      onChange={handleChange}
                      className="px-3 py-2 text-xs rounded-xl bg-white dark:bg-brand-dark border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-brand-primary text-brand-text dark:text-white"
                    />
                    <input
                      type="text"
                      name="country"
                      required
                      placeholder="Country"
                      value={formData.country}
                      onChange={handleChange}
                      className="px-3 py-2 text-xs rounded-xl bg-white dark:bg-brand-dark border border-gray-200 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-brand-primary text-brand-text dark:text-white font-semibold"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-brand-primary hover:bg-brand-secondary text-white font-extrabold py-3.5 rounded-xl shadow-lg shadow-brand-primary/20 text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all disabled:opacity-50 mt-2"
                >
                  {loading ? (
                    <span>Confirming Sample Booking...</span>
                  ) : (
                    <>
                      <span>Book 1 kg Sample Kit (Zero Payment)</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
