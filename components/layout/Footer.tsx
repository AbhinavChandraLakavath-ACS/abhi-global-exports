'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { chillies } from '@/data/chillies';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

export default function Footer() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || submitting) return;
    setSubmitting(true);

    try {
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
    } catch {
      // Fallback handled gracefully
    }

    try {
      const subscriptions = JSON.parse(localStorage.getItem('newsletter_subs') || '[]');
      subscriptions.push({ email, date: new Date().toISOString() });
      localStorage.setItem('newsletter_subs', JSON.stringify(subscriptions));
    } catch {
      // Ignore storage quota issues
    }

    setSubscribed(true);
    setEmail('');
    setSubmitting(false);
  };

  return (
    <footer className="bg-brand-dark text-white border-t border-white/10 pt-10 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Info */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <span className="font-extrabold text-lg tracking-wider text-white">
                ABHI <span className="text-brand-accent font-light">GLOBAL EXPORTS</span>
              </span>
            </Link>
            <p className="text-xs text-gray-400 leading-relaxed mb-5">
              {t('footer.desc')}
            </p>

            {/* Certifications Quick Badges */}
            <div className="flex flex-wrap gap-1.5">
              {['APEDA', 'SPICE BOARD', 'HACCP', 'ISO 22000', 'HALAL', 'KOSHER'].map((cert) => (
                <span
                  key={cert}
                  className="bg-brand-primary/15 border border-brand-primary/30 text-brand-accent text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-extrabold text-xs uppercase tracking-widest text-brand-accent border-b border-white/10 pb-2 mb-4">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5 text-xs text-gray-400">
              <li>
                <Link href="/" className="hover:text-brand-accent hover:translate-x-1 transition-all duration-200 inline-block">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-brand-accent hover:translate-x-1 transition-all duration-200 inline-block">
                  {t('nav.products')}
                </Link>
              </li>
              <li>
                <Link href="/export-destinations" className="hover:text-brand-accent hover:translate-x-1 transition-all duration-200 inline-block">
                  {t('nav.exportCountries')}
                </Link>
              </li>
              <li>
                <Link href="/processing-plant" className="hover:text-brand-accent hover:translate-x-1 transition-all duration-200 inline-block">
                  {t('nav.plant')}
                </Link>
              </li>
              <li>
                <Link href="/certifications" className="hover:text-brand-accent hover:translate-x-1 transition-all duration-200 inline-block">
                  {t('nav.certifications')}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-brand-accent hover:translate-x-1 transition-all duration-200 inline-block">
                  Market Reports & Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Varieties */}
          <div>
            <h3 className="font-extrabold text-xs uppercase tracking-widest text-brand-accent border-b border-white/10 pb-2 mb-4">
              Premium Chillies
            </h3>
            <ul className="flex flex-col gap-2.5 text-xs text-gray-400">
              {chillies.slice(0, 6).map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/products/${c.slug}`}
                    className="hover:text-brand-accent hover:translate-x-1 transition-all duration-200 inline-block tabular-nums"
                  >
                    {c.name} ({c.shu} SHU)
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details & Newsletter */}
          <div>
            <h3 className="font-extrabold text-xs uppercase tracking-widest text-brand-accent border-b border-white/10 pb-2 mb-4">
              B2B Newsletter
            </h3>
            <p className="text-xs text-gray-400 mb-3 leading-relaxed">
              Subscribe for 2026 harvest reports, spot Guntur & Telangana prices, and export container availability.
            </p>

            {subscribed ? (
              <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs p-3 rounded-lg font-bold mb-5">
                ✓ Subscribed to harvest & spot rate alerts.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex mb-5">
                <input
                  type="email"
                  placeholder="Business Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/5 text-xs px-3 py-2 rounded-l-lg border border-white/15 focus:outline-none focus:border-brand-primary flex-1 text-white"
                  required
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-brand-primary hover:bg-brand-secondary px-3.5 rounded-r-lg flex items-center justify-center transition-all disabled:opacity-60"
                  aria-label="Subscribe"
                >
                  <Send className="h-3.5 w-3.5 text-white" />
                </button>
              </form>
            )}

            <h3 className="font-extrabold text-xs uppercase tracking-widest text-brand-accent border-b border-white/10 pb-1.5 mb-3">
              HQ Address
            </h3>
            <div className="flex flex-col gap-2.5 text-xs text-gray-400">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-brand-secondary shrink-0 mt-0.5" />
                <span>Abhinav Spices Kothagudem, Telangana, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-brand-secondary shrink-0" />
                <a href="mailto:Abhinav.spices@ipmchillies.com" className="hover:text-brand-accent">
                  Abhinav.spices@ipmchillies.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand-secondary shrink-0" />
                <a href="tel:+919866353270" className="hover:text-brand-accent">
                  +91 9866353270 Lalu Lakavath (Abhinav IPM Spices)
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Lower footer copyright */}
        <div className="border-t border-white/10 pt-5 flex flex-col sm:flex-row justify-between items-center text-[11px] text-gray-400 gap-3">
          <p>© {new Date().getFullYear()} {t('footer.rights')} • ipmchillies.com</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-sale" className="hover:text-white transition-colors">
              Terms of Sale
            </Link>
            <Link href="/export-terms" className="hover:text-white transition-colors">
              Export Terms (FOB/CIF)
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
