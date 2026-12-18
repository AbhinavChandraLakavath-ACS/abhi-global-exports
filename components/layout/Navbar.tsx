'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useCurrency } from '@/context/CurrencyContext';
import { chillies, categories } from '@/data/chillies';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ChevronDown,
  Globe,
  ArrowRight,
  ShieldCheck,
  Flame,
  User,
  CheckCircle2,
  AlertCircle,
  Building2,
  Newspaper,
} from 'lucide-react';

const CURRENCIES = ['USD', 'EUR', 'AED', 'INR'] as const;

export default function Navbar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const { currency, setCurrency } = useCurrency();

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<'products' | 'categories' | 'company' | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);

  const [buyerProfile, setBuyerProfile] = useState<{
    name: string;
    company: string;
    email: string;
    taxId: string;
    isVerified: boolean;
  }>({
    name: '',
    company: '',
    email: '',
    taxId: '',
    isVerified: false,
  });

  const [vName, setVName] = useState('');
  const [vCompany, setVCompany] = useState('');
  const [vEmail, setVEmail] = useState('');
  const [vTaxId, setVTaxId] = useState('');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('buyer_verification_profile');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        queueMicrotask(() => setBuyerProfile(parsed));
      } catch {
        // Ignore invalid local storage JSON
      }
    }
  }, []);

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vName || !vCompany || !vEmail) return;
    const updated = {
      name: vName,
      company: vCompany,
      email: vEmail,
      taxId: vTaxId || 'TAX-VERIFIED-B2B',
      isVerified: true,
    };
    setBuyerProfile(updated);
    localStorage.setItem('buyer_verification_profile', JSON.stringify(updated));
    setIsVerifyModalOpen(false);
    setIsProfileOpen(false);
  };

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
      <div
        className={`max-w-7xl mx-auto liquid-glass rounded-full pointer-events-auto transition-all duration-300 ${
          isScrolled ? 'py-2 px-4 sm:px-6 shadow-2xl' : 'py-3 px-5 sm:px-7'
        }`}
      >
        <div className="flex justify-between items-center gap-3">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0 focus-visible:outline-2 focus-visible:outline-brand-primary rounded-full px-1">
            <div className="flex flex-col">
              <span className="font-black text-base sm:text-lg tracking-tight text-brand-primary dark:text-white uppercase leading-none">
                ABHI <span className="text-brand-accent font-light ml-0.5">GLOBAL EXPORTS</span>
              </span>
              <span className="text-[8px] sm:text-[9px] font-extrabold uppercase tracking-widest text-brand-text/65 dark:text-gray-300 mt-0.5">
                Chilli Export Portal
              </span>
            </div>
          </Link>

          {/* Desktop Links with layoutId Active Pill */}
          <nav className="hidden lg:flex items-center gap-1.5 shrink-0">
            <Link
              href="/"
              className={`relative px-3.5 py-2 rounded-full font-extrabold text-xs uppercase tracking-wider transition-colors ${
                pathname === '/' ? 'text-white' : 'text-brand-text dark:text-gray-200 hover:text-brand-primary'
              }`}
            >
              {pathname === '/' && (
                <motion.span
                  layoutId="nav-active-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  className="absolute inset-0 bg-brand-primary rounded-full shadow"
                />
              )}
              <span className="relative z-10">{t('nav.home')}</span>
            </Link>

            {/* Chillies Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setActiveMegaMenu('products')}
              onMouseLeave={() => setActiveMegaMenu(null)}
            >
              <button
                className={`relative px-3.5 py-2 rounded-full flex items-center gap-1 font-extrabold text-xs uppercase tracking-wider transition-colors ${
                  pathname.startsWith('/products')
                    ? 'text-white'
                    : 'text-brand-text dark:text-gray-200 hover:text-brand-primary'
                }`}
              >
                {pathname.startsWith('/products') && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 bg-brand-primary rounded-full shadow"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1">
                  Chillies <ChevronDown className="h-3.5 w-3.5" />
                </span>
              </button>

              <AnimatePresence>
                {activeMegaMenu === 'products' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 10 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[650px] z-50"
                  >
                    <div className="liquid-glass rounded-[28px] p-6 grid grid-cols-2 gap-6 bg-white/90 dark:bg-brand-surface/90">
                      <div>
                        <h4 className="font-extrabold text-xs uppercase tracking-widest text-brand-primary dark:text-brand-accent border-b border-gray-200/70 dark:border-white/10 pb-2 mb-3">
                          11 Export Indian Varieties
                        </h4>
                        <div className="grid grid-cols-2 gap-2">
                          {chillies.map((c) => (
                            <Link
                              key={c.id}
                              href={`/products/${c.slug}`}
                              onClick={() => setActiveMegaMenu(null)}
                              className="text-xs text-brand-text/85 dark:text-gray-100 hover:text-brand-primary dark:hover:text-brand-accent transition-colors py-1 font-bold flex items-center gap-1.5"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-brand-primary shrink-0" />
                              <span className="truncate">{c.name}</span>
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div className="bg-white/75 dark:bg-brand-dark/70 p-4 rounded-2xl border border-gray-200/70 dark:border-white/10 flex flex-col justify-between">
                        <div>
                          <h4 className="font-extrabold text-xs text-brand-primary dark:text-brand-accent uppercase tracking-wider mb-1">
                            Browse All 11 Chillies
                          </h4>
                          <p className="text-[11px] text-brand-text/75 dark:text-gray-300 leading-relaxed mb-4">
                            Filter by export form, Scoville heat SHU, ASTA color value, and 20ft FCL capacities.
                          </p>
                        </div>
                        <Link
                          href="/products"
                          onClick={() => setActiveMegaMenu(null)}
                          className="bg-brand-primary hover:bg-brand-secondary text-white text-xs font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1 transition-all"
                        >
                          View Products Catalog <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Categories Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveMegaMenu('categories')}
              onMouseLeave={() => setActiveMegaMenu(null)}
            >
              <button className="px-3.5 py-2 rounded-full flex items-center gap-1 font-extrabold text-xs uppercase tracking-wider text-brand-text dark:text-gray-200 hover:text-brand-primary transition-colors">
                Categories <ChevronDown className="h-3.5 w-3.5" />
              </button>

              <AnimatePresence>
                {activeMegaMenu === 'categories' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 10 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[430px] z-50"
                  >
                    <div className="liquid-glass rounded-[28px] p-4 grid grid-cols-2 gap-3 bg-white/90 dark:bg-brand-surface/90">
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          href={`/products?category=${cat.id}`}
                          onClick={() => setActiveMegaMenu(null)}
                          className="p-2.5 hover:bg-white/80 dark:hover:bg-brand-dark/60 rounded-2xl group transition-colors border border-transparent hover:border-gray-200 dark:hover:border-white/10"
                        >
                          <span className="font-bold text-xs text-brand-text dark:text-white group-hover:text-brand-primary dark:group-hover:text-brand-accent transition-colors block">
                            {cat.name}
                          </span>
                          <span className="text-[10px] text-brand-text/65 dark:text-gray-400 line-clamp-1 block mt-0.5">
                            {cat.description}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Company Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveMegaMenu('company')}
              onMouseLeave={() => setActiveMegaMenu(null)}
            >
              <button className="px-3.5 py-2 rounded-full flex items-center gap-1 font-extrabold text-xs uppercase tracking-wider text-brand-text dark:text-gray-200 hover:text-brand-primary transition-colors">
                Company <ChevronDown className="h-3.5 w-3.5" />
              </button>

              <AnimatePresence>
                {activeMegaMenu === 'company' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 10 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[300px] z-50"
                  >
                    <div className="liquid-glass rounded-[24px] p-3 flex flex-col gap-1 text-xs font-bold bg-white/90 dark:bg-brand-surface/90">
                      <Link
                        href="/processing-plant"
                        onClick={() => setActiveMegaMenu(null)}
                        className="p-2.5 flex items-center gap-2 hover:bg-white/80 dark:hover:bg-brand-dark/60 rounded-xl text-brand-text dark:text-white hover:text-brand-primary"
                      >
                        <Building2 className="h-4 w-4 shrink-0" /> Processing Plant Tour
                      </Link>
                      <Link
                        href="/certifications"
                        onClick={() => setActiveMegaMenu(null)}
                        className="p-2.5 flex items-center gap-2 hover:bg-white/80 dark:hover:bg-brand-dark/60 rounded-xl text-brand-text dark:text-white hover:text-brand-primary"
                      >
                        <ShieldCheck className="h-4 w-4 shrink-0" /> ISO &amp; FDA Certifications
                      </Link>
                      <Link
                        href="/export-destinations"
                        onClick={() => setActiveMegaMenu(null)}
                        className="p-2.5 flex items-center gap-2 hover:bg-white/80 dark:hover:bg-brand-dark/60 rounded-xl text-brand-text dark:text-white hover:text-brand-primary"
                      >
                        <Globe className="h-4 w-4 shrink-0" /> 3D Global Trade Globe
                      </Link>
                      <Link
                        href="/blog"
                        onClick={() => setActiveMegaMenu(null)}
                        className="p-2.5 flex items-center gap-2 hover:bg-white/80 dark:hover:bg-brand-dark/60 rounded-xl text-brand-text dark:text-white hover:text-brand-primary"
                      >
                        <Newspaper className="h-4 w-4 shrink-0" /> Harvest Reports &amp; Blog
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right Action Group: Currency Pill + Request Quote + Buyer Profile */}
          <div className="hidden lg:flex items-center shrink-0 gap-2.5">
            {/* Compact Liquid Glass Currency Pill */}
            <div
              className="flex items-center bg-black/5 dark:bg-white/10 rounded-full p-0.5 border border-black/5 dark:border-white/10"
              role="group"
              aria-label="Currency selector"
            >
              {CURRENCIES.map((cur) => (
                <button
                  key={cur}
                  type="button"
                  onClick={() => setCurrency(cur)}
                  className={`px-2 py-1 rounded-full text-[10px] font-black transition-all ${
                    currency === cur
                      ? 'bg-white dark:bg-brand-primary text-brand-primary dark:text-white shadow-sm'
                      : 'text-brand-text/70 dark:text-gray-300 hover:text-brand-primary'
                  }`}
                >
                  {cur}
                </button>
              ))}
            </div>

            <Link
              href="/#rfq-section"
              className="bg-brand-primary hover:bg-brand-secondary text-white text-xs font-black px-4 py-2.5 rounded-full uppercase tracking-wider transition-transform duration-300 hover:scale-105 active:scale-95 shadow-md shadow-brand-primary/25"
            >
              Request Quote
            </Link>

            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 relative border-2 ${
                  buyerProfile.isVerified
                    ? 'border-green-500 bg-green-500/10 text-green-600'
                    : 'border-brand-primary bg-brand-primary/10 text-brand-primary hover:scale-105'
                }`}
                title={buyerProfile.isVerified ? 'Verified B2B Buyer Account' : 'Optional B2B Buyer Profile'}
                aria-label="Buyer Profile"
              >
                <User className="h-4 w-4" />
                <span
                  className={`absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] font-black border-2 border-white dark:border-brand-dark ${
                    buyerProfile.isVerified ? 'bg-green-500 text-white' : 'bg-amber-500 text-white'
                  }`}
                >
                  {buyerProfile.isVerified ? '✓' : '!'}
                </span>
              </button>

              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 top-full mt-3 w-80 liquid-glass bg-white/95 dark:bg-brand-surface/95 rounded-[24px] overflow-hidden z-50 text-xs"
                  >
                    <div className="p-4 bg-gradient-to-br from-brand-primary/10 via-transparent to-amber-500/10 border-b border-gray-100 dark:border-white/10 flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-sm text-white shrink-0 ${
                          buyerProfile.isVerified ? 'bg-green-600' : 'bg-brand-primary'
                        }`}
                      >
                        {buyerProfile.name ? buyerProfile.name.charAt(0).toUpperCase() : 'B'}
                      </div>
                      <div className="overflow-hidden">
                        <h4 className="font-extrabold text-sm text-brand-text dark:text-white truncate">
                          {buyerProfile.name || 'Guest Buyer Account'}
                        </h4>
                        <p className="text-[10px] text-brand-text/60 dark:text-gray-400 truncate">
                          {buyerProfile.company || 'Instant zero-payment booking enabled'}
                        </p>
                        <span
                          className={`inline-flex items-center gap-1 text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider mt-1 ${
                            buyerProfile.isVerified
                              ? 'bg-green-100 text-green-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {buyerProfile.isVerified ? <CheckCircle2 className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                          {buyerProfile.isVerified ? 'Saved Profile' : 'Optional Profile'}
                        </span>
                      </div>
                    </div>

                    <div className="p-3">
                      {!buyerProfile.isVerified ? (
                        <button
                          onClick={() => {
                            setIsVerifyModalOpen(true);
                            setIsProfileOpen(false);
                          }}
                          className="w-full bg-brand-primary hover:bg-brand-secondary text-white font-extrabold py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 shadow"
                        >
                          <ShieldCheck className="h-4 w-4" /> Save Buyer Profile
                        </button>
                      ) : (
                        <div className="bg-green-50 dark:bg-green-950/40 p-2.5 rounded-xl border border-green-200 dark:border-green-800/50 flex items-center justify-between text-[11px]">
                          <span className="font-bold text-green-700 dark:text-green-300">Tax ID: {buyerProfile.taxId}</span>
                          <span className="text-[9px] bg-green-600 text-white px-1.5 py-0.5 rounded font-black">ACTIVE</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setIsVerifyModalOpen(true)}
              className={`w-8 h-8 rounded-full flex items-center justify-center border ${
                buyerProfile.isVerified ? 'border-green-500 text-green-600' : 'border-brand-primary text-brand-primary'
              }`}
              aria-label="Buyer Profile"
            >
              <User className="h-4 w-4" />
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 bg-black/5 dark:bg-white/10 rounded-full text-brand-text dark:text-white hover:text-brand-primary transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Buyer Profile Modal */}
      <AnimatePresence>
        {isVerifyModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-dark/80 backdrop-blur-md flex items-center justify-center p-4 pointer-events-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="soft-card p-6 sm:p-8 max-w-md w-full relative"
            >
              <button
                onClick={() => setIsVerifyModalOpen(false)}
                className="absolute top-5 right-5 text-gray-400 hover:text-brand-primary p-1"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="text-center mb-6">
                <div className="w-14 h-14 bg-brand-primary/10 text-brand-primary rounded-full flex items-center justify-center mx-auto mb-3">
                  <ShieldCheck className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-black text-brand-text dark:text-white">Save B2B Buyer Profile</h3>
                <p className="text-xs text-brand-text/60 dark:text-gray-400 mt-1">
                  Optional fast-track details for repeat wholesale container RFQs &amp; sample kits.
                </p>
              </div>

              <form onSubmit={handleVerifySubmit} className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-brand-text/70 dark:text-gray-300 block mb-1 uppercase text-[10px]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={vName}
                    onChange={(e) => setVName(e.target.value)}
                    placeholder="e.g. John Doe"
                    className="soft-input w-full rounded-xl p-2.5 text-brand-text dark:text-white font-bold"
                    required
                  />
                </div>
                <div>
                  <label className="font-bold text-brand-text/70 dark:text-gray-300 block mb-1 uppercase text-[10px]">
                    Company / Business Name *
                  </label>
                  <input
                    type="text"
                    value={vCompany}
                    onChange={(e) => setVCompany(e.target.value)}
                    placeholder="e.g. Global Spice Importers Ltd"
                    className="soft-input w-full rounded-xl p-2.5 text-brand-text dark:text-white font-bold"
                    required
                  />
                </div>
                <div>
                  <label className="font-bold text-brand-text/70 dark:text-gray-300 block mb-1 uppercase text-[10px]">
                    Business Email *
                  </label>
                  <input
                    type="email"
                    value={vEmail}
                    onChange={(e) => setVEmail(e.target.value)}
                    placeholder="purchasing@company.com"
                    className="soft-input w-full rounded-xl p-2.5 text-brand-text dark:text-white font-bold"
                    required
                  />
                </div>
                <div>
                  <label className="font-bold text-brand-text/70 dark:text-gray-300 block mb-1 uppercase text-[10px]">
                    Tax ID / VAT / Registration No (Optional)
                  </label>
                  <input
                    type="text"
                    value={vTaxId}
                    onChange={(e) => setVTaxId(e.target.value)}
                    placeholder="e.g. VAT-98765432"
                    className="soft-input w-full rounded-xl p-2.5 text-brand-text dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-primary hover:bg-brand-secondary text-white font-extrabold py-3 rounded-xl shadow-lg uppercase tracking-wider text-xs flex items-center justify-center gap-2 mt-2"
                >
                  <CheckCircle2 className="h-4 w-4" /> Save Buyer Profile
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Liquid Glass Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            className="lg:hidden mt-2 max-w-7xl mx-auto liquid-glass bg-white/95 dark:bg-brand-surface/95 rounded-[28px] shadow-2xl overflow-hidden pointer-events-auto"
          >
            <div className="px-6 py-5 flex flex-col gap-3 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200/60 dark:border-white/10">
                <span className="font-extrabold uppercase tracking-wider text-gray-500">Currency</span>
                <div className="flex gap-1">
                  {CURRENCIES.map((cur) => (
                    <button
                      key={cur}
                      type="button"
                      onClick={() => setCurrency(cur)}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-black ${
                        currency === cur
                          ? 'bg-brand-primary text-white'
                          : 'bg-black/5 dark:bg-white/10 text-brand-text dark:text-gray-200'
                      }`}
                    >
                      {cur}
                    </button>
                  ))}
                </div>
              </div>

              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="font-extrabold text-sm py-2 border-b border-gray-100 dark:border-white/10 text-brand-text dark:text-white"
              >
                Home
              </Link>
              <Link
                href="/products"
                onClick={() => setIsOpen(false)}
                className="font-extrabold text-sm py-2 border-b border-gray-100 dark:border-white/10 text-brand-text dark:text-white flex items-center gap-2"
              >
                <Flame className="h-4 w-4 shrink-0 text-brand-primary" /> Chilli Products Catalog
              </Link>
              <Link
                href="/processing-plant"
                onClick={() => setIsOpen(false)}
                className="font-bold py-2 border-b border-gray-100 dark:border-white/10 text-brand-text/80 dark:text-gray-200 flex items-center gap-2"
              >
                <Building2 className="h-4 w-4 shrink-0 text-brand-primary" /> Processing Plant Tour
              </Link>
              <Link
                href="/certifications"
                onClick={() => setIsOpen(false)}
                className="font-bold py-2 border-b border-gray-100 dark:border-white/10 text-brand-text/80 dark:text-gray-200 flex items-center gap-2"
              >
                <ShieldCheck className="h-4 w-4 shrink-0 text-brand-primary" /> ISO &amp; FDA Certifications
              </Link>
              <Link
                href="/export-destinations"
                onClick={() => setIsOpen(false)}
                className="font-bold py-2 border-b border-gray-100 dark:border-white/10 text-brand-text/80 dark:text-gray-200 flex items-center gap-2"
              >
                <Globe className="h-4 w-4 shrink-0 text-brand-primary" /> 3D Trade Globe &amp; Ports
              </Link>
              <Link
                href="/blog"
                onClick={() => setIsOpen(false)}
                className="font-bold py-2 border-b border-gray-100 dark:border-white/10 text-brand-text/80 dark:text-gray-200 flex items-center gap-2"
              >
                <Newspaper className="h-4 w-4 shrink-0 text-brand-primary" /> Harvest Reports &amp; Blog
              </Link>

              <Link
                href="/#rfq-section"
                onClick={() => setIsOpen(false)}
                className="bg-brand-primary hover:bg-brand-secondary text-white text-xs font-black py-3 rounded-2xl text-center shadow-lg uppercase tracking-wider mt-2"
              >
                Request Wholesale RFQ Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
