'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { chillies, type ChilliForm } from '@/data/chillies';
import {
  Mail,
  Phone,
  User,
  Globe,
  Briefcase,
  Anchor,
  FileText,
  CheckCircle2,
  HelpCircle,
  Send,
  ShieldCheck,
} from 'lucide-react';

const COUNTRY_PORTS: Record<string, string[]> = {
  'United Arab Emirates': ['Jebel Ali', 'Khalifa Port', 'Sharjah'],
  'United States': ['New York / New Jersey', 'Los Angeles', 'Long Beach', 'Houston', 'Savannah'],
  'United Kingdom': ['Felixstowe', 'Southampton', 'London Gateway', 'Liverpool'],
  Netherlands: ['Rotterdam', 'Amsterdam'],
  Singapore: ['Port of Singapore'],
  China: ['Shanghai', 'Shenzhen', 'Ningbo', 'Qingdao'],
  Malaysia: ['Port Klang', 'Tanjung Pelepas'],
  Vietnam: ['Ho Chi Minh City', 'Hai Phong'],
  'Sri Lanka': ['Colombo'],
  Bangladesh: ['Chittagong'],
  Thailand: ['Laem Chabang'],
  Germany: ['Hamburg', 'Bremen'],
  Other: ['Other (Please Specify in Notes)'],
};

const PHONE_CODES = [
  { code: '+1', label: '+1 (US/CA)' },
  { code: '+44', label: '+44 (UK)' },
  { code: '+91', label: '+91 (IND)' },
  { code: '+971', label: '+971 (UAE)' },
  { code: '+65', label: '+65 (SG)' },
  { code: '+86', label: '+86 (CN)' },
  { code: '+60', label: '+60 (MY)' },
  { code: '+84', label: '+84 (VN)' },
  { code: '+49', label: '+49 (DE)' },
  { code: '+94', label: '+94 (LK)' },
  { code: '+880', label: '+880 (BD)' },
  { code: '+66', label: '+66 (TH)' },
  { code: '+', label: 'Other' },
];

export default function InquiryForm({ preselectedChilli }: { preselectedChilli?: string }) {
  const { t } = useLanguage();

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [country, setCountry] = useState('United Arab Emirates');
  const [port, setPort] = useState(COUNTRY_PORTS['United Arab Emirates'][0]);
  const [email, setEmail] = useState('');
  const [phoneCode, setPhoneCode] = useState('+971');
  const [phone, setPhone] = useState('');

  const [selectedProducts, setSelectedProducts] = useState<Record<string, boolean>>({});
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [forms, setForms] = useState<Record<string, ChilliForm>>({});

  const [packaging, setPackaging] = useState('20kg Jute Bag');
  const [incoterm, setIncoterm] = useState('CIF');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [orderCode, setOrderCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    queueMicrotask(() => {
      let defaultProduct = preselectedChilli;
      let defaultForm: ChilliForm = 'whole';
      let defaultQty = 10;

      if (typeof window !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);
        const quoteParam = urlParams.get('quote');
        const formParam = urlParams.get('form') as ChilliForm | null;
        const qtyParam = Number(urlParams.get('qty'));

        if (!defaultProduct && quoteParam) {
          const chilli = chillies.find((c) => c.id === quoteParam || c.slug === quoteParam);
          if (chilli) defaultProduct = chilli.name;
        }
        if (formParam && ['whole', 'stemless', 'powder', 'crushed', 'flakes', 'seeds'].includes(formParam)) {
          defaultForm = formParam;
        }
        if (qtyParam && qtyParam >= 1) {
          defaultQty = qtyParam;
        }

        const savedProfile = localStorage.getItem('buyer_verification_profile');
        if (savedProfile) {
          try {
            const parsed = JSON.parse(savedProfile);
            if (parsed.name) setName((prev) => prev || parsed.name);
            if (parsed.company) setCompany((prev) => prev || parsed.company);
            if (parsed.email) setEmail((prev) => prev || parsed.email);
          } catch {
            // Ignore malformed storage
          }
        }
      }

      if (!defaultProduct) {
        defaultProduct = chillies[0].name;
      }

      setSelectedProducts({ [defaultProduct]: true });
      setQuantities({ [defaultProduct]: defaultQty });
      setForms({ [defaultProduct]: defaultForm });
    });
  }, [preselectedChilli]);

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newCountry = e.target.value;
    setCountry(newCountry);
    setPort(COUNTRY_PORTS[newCountry][0]);
  };

  const toggleProduct = (productName: string) => {
    setSelectedProducts((prev) => {
      const newSel = { ...prev };
      if (newSel[productName]) {
        delete newSel[productName];
      } else {
        newSel[productName] = true;
        if (!quantities[productName]) {
          setQuantities((q) => ({ ...q, [productName]: 10 }));
        }
        if (!forms[productName]) {
          setForms((f) => ({ ...f, [productName]: 'whole' }));
        }
      }
      return newSel;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const activeProducts = Object.keys(selectedProducts).filter((k) => selectedProducts[k]);
    if (!name.trim() || !email.trim() || !company.trim() || !phone.trim() || activeProducts.length === 0) {
      setErrorMsg('Please fill out your name, company, email, phone/WhatsApp, and select at least one chilli variety.');
      return;
    }

    setIsSubmitting(true);

    const itemsPayload = activeProducts.map((pName) => {
      const productObj = chillies.find((c) => c.name === pName);
      return {
        productId: productObj?.id || pName,
        name: pName,
        form: forms[pName] || 'whole',
        quantityMt: quantities[pName] || 10,
      };
    });

    const fullPhone = `${phoneCode} ${phone}`.trim();

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          order_type: 'BULK_RFQ',
          buyer_name: name.trim(),
          company_name: company.trim(),
          buyer_email: email.trim(),
          buyer_phone: fullPhone,
          country,
          destination_port: port,
          items: itemsPayload,
          packaging,
          incoterm,
          notes: message.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || 'Could not submit booking request. Please try again.');
        setIsSubmitting(false);
        return;
      }

      const generatedCode = data.order_code || `AGE-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      setOrderCode(generatedCode);
      setIsSubmitted(true);

      setName('');
      setCompany('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch {
      setErrorMsg('Network error submitting request. Please call or WhatsApp +91 9866353270.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="rfq-section"
      className="bg-white dark:bg-brand-surface p-6 sm:p-10 rounded-3xl shadow-2xl border border-gray-200/80 dark:border-white/10 max-w-3xl mx-auto scroll-mt-24"
    >
      <div className="text-center mb-6 border-b border-gray-100 dark:border-white/10 pb-5">
        <span className="bg-brand-primary/10 text-brand-primary dark:text-brand-accent text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-2">
          Instant Zero-Payment Booking • 30-Second RFQ
        </span>
        <h3 className="text-2xl sm:text-3xl font-black display-tight text-brand-text dark:text-white">
          {t('rfq.title')}
        </h3>
        <p className="text-xs text-brand-text/65 dark:text-gray-400 mt-1 max-w-lg mx-auto">
          No upfront payment or login required. Our Export Director reviews your specifications and calls/emails you with a signed FOB/CIF Proforma Summary.
        </p>
      </div>

      {isSubmitted ? (
        <div className="text-center py-8 space-y-4">
          <div className="bg-emerald-100 dark:bg-emerald-950 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto text-emerald-600 dark:text-emerald-300 shadow-md">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <div className="inline-block bg-brand-primary/10 text-brand-primary dark:text-brand-accent font-mono text-xs font-black px-3 py-1 rounded-full">
            Booking Reference: {orderCode}
          </div>
          <h4 className="text-xl font-black text-brand-text dark:text-white">
            Booking Request Received!
          </h4>
          <p className="text-xs sm:text-sm text-brand-text/70 dark:text-gray-300 max-w-md mx-auto leading-relaxed">
            <strong>Our Export Director (Lalu Lakavath) will call &amp; confirm shortly.</strong> A confirmation copy has been sent to your email, and our team at +91 9866353270 has been alerted immediately.
          </p>

          <div className="pt-3 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={`https://wa.me/919866353270?text=${encodeURIComponent(
                `Hello Lalu, I just submitted B2B Booking ${orderCode} on ipmchillies.com.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-extrabold py-3 px-6 rounded-xl shadow"
            >
              Chat on WhatsApp Now
            </a>
            <button
              onClick={() => setIsSubmitted(false)}
              className="bg-brand-primary hover:bg-brand-secondary text-white text-xs font-bold py-3 px-6 rounded-xl shadow"
            >
              Submit Another Booking
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5 text-xs">
          <div className="bg-brand-bg dark:bg-brand-dark/60 p-3.5 rounded-xl border border-gray-200/70 dark:border-white/10 flex items-start gap-2.5 text-[11px] text-brand-text/75 dark:text-gray-300 leading-relaxed">
            <HelpCircle className="h-4 w-4 text-brand-primary shrink-0 mt-0.5" />
            <span>
              <strong>Zero Online Payment:</strong> Book single or multiple varieties below. We handle Buhler Sortex grading, HTST steam sterilization, lab COA, phytosanitary certificates, and ocean freight.
            </span>
          </div>

          {errorMsg && (
            <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs font-bold p-3 rounded-xl">
              {errorMsg}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-text/70 dark:text-gray-300 block mb-1">
                {t('rfq.name')} *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-brand-bg dark:bg-brand-dark/60 pl-9 pr-3 py-2.5 border border-gray-200 dark:border-white/10 rounded-xl focus:outline-none focus:border-brand-primary text-brand-text dark:text-white"
                  placeholder="Your Full Name"
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-text/70 dark:text-gray-300 block mb-1">
                {t('rfq.company')} *
              </label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full bg-brand-bg dark:bg-brand-dark/60 pl-9 pr-3 py-2.5 border border-gray-200 dark:border-white/10 rounded-xl focus:outline-none focus:border-brand-primary text-brand-text dark:text-white"
                  placeholder="Company / Business Name"
                  required
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-text/70 dark:text-gray-300 block mb-1">
                {t('rfq.email')} *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-brand-bg dark:bg-brand-dark/60 pl-9 pr-3 py-2.5 border border-gray-200 dark:border-white/10 rounded-xl focus:outline-none focus:border-brand-primary text-brand-text dark:text-white"
                  placeholder="buyer@company.com"
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-text/70 dark:text-gray-300 block mb-1">
                WhatsApp / {t('rfq.phone')} *
              </label>
              <div className="flex gap-2">
                <select
                  value={phoneCode}
                  onChange={(e) => setPhoneCode(e.target.value)}
                  className="w-1/3 bg-brand-bg dark:bg-brand-dark/60 border border-gray-200 dark:border-white/10 rounded-xl px-2 py-2.5 focus:outline-none text-brand-text dark:text-white font-bold"
                >
                  {PHONE_CODES.map((pc) => (
                    <option key={pc.label} value={pc.code}>
                      {pc.label}
                    </option>
                  ))}
                </select>
                <div className="relative flex-1">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-brand-bg dark:bg-brand-dark/60 pl-9 pr-3 py-2.5 border border-gray-200 dark:border-white/10 rounded-xl focus:outline-none focus:border-brand-primary text-brand-text dark:text-white"
                    placeholder="Mobile / WhatsApp"
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-b border-gray-100 dark:border-white/10 py-4">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-text/70 dark:text-gray-300 block mb-1">
                Destination Country *
              </label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <select
                  value={country}
                  onChange={handleCountryChange}
                  className="w-full bg-brand-bg dark:bg-brand-dark/60 pl-9 pr-3 py-2.5 border border-gray-200 dark:border-white/10 rounded-xl focus:outline-none focus:border-brand-primary text-brand-text dark:text-white font-bold"
                >
                  {Object.keys(COUNTRY_PORTS).map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-text/70 dark:text-gray-300 block mb-1">
                Destination Port *
              </label>
              <div className="relative">
                <Anchor className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <select
                  value={port}
                  onChange={(e) => setPort(e.target.value)}
                  className="w-full bg-brand-bg dark:bg-brand-dark/60 pl-9 pr-3 py-2.5 border border-gray-200 dark:border-white/10 rounded-xl focus:outline-none focus:border-brand-primary text-brand-text dark:text-white font-bold"
                >
                  {COUNTRY_PORTS[country]?.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-brand-text/70 dark:text-gray-300 block">
              Select Chilli Varieties, Form &amp; Quantities (Metric Tons) *
            </label>
            <div className="bg-brand-bg dark:bg-brand-dark/60 border border-gray-200 dark:border-white/10 rounded-xl p-3 max-h-56 overflow-y-auto space-y-2">
              {chillies.map((c) => (
                <div
                  key={c.id}
                  className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 py-1.5 border-b border-gray-100 dark:border-white/10 last:border-0"
                >
                  <label className="flex items-center gap-2.5 cursor-pointer flex-1 min-w-[160px]">
                    <input
                      type="checkbox"
                      checked={!!selectedProducts[c.name]}
                      onChange={() => toggleProduct(c.name)}
                      className="rounded border-gray-300 text-brand-primary focus:ring-brand-primary w-4 h-4"
                    />
                    <span className="text-xs font-bold text-brand-text dark:text-white">{c.name}</span>
                  </label>

                  {selectedProducts[c.name] && (
                    <div className="flex items-center gap-2">
                      <select
                        value={forms[c.name] || 'whole'}
                        onChange={(e) => setForms((f) => ({ ...f, [c.name]: e.target.value as ChilliForm }))}
                        className="bg-white dark:bg-brand-dark px-2 py-1.5 border border-gray-200 dark:border-white/10 rounded-lg text-[11px] font-bold text-brand-text dark:text-white"
                      >
                        {c.availableForms.map((f) => (
                          <option key={f} value={f}>
                            {f.toUpperCase()}
                          </option>
                        ))}
                      </select>

                      <div className="flex items-center gap-1.5 w-24">
                        <input
                          type="number"
                          min={1}
                          value={quantities[c.name] || 1}
                          onChange={(e) =>
                            setQuantities((q) => ({ ...q, [c.name]: Math.max(1, parseInt(e.target.value) || 1) }))
                          }
                          className="w-full bg-white dark:bg-brand-dark px-2 py-1.5 border border-gray-200 dark:border-white/10 rounded-lg text-xs font-black tabular-nums focus:outline-none focus:border-brand-primary text-brand-text dark:text-white"
                        />
                        <span className="text-[10px] text-brand-text/60 dark:text-gray-400 font-bold uppercase">MT</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-text/70 dark:text-gray-300 block mb-1">
                {t('rfq.packaging')}
              </label>
              <select
                value={packaging}
                onChange={(e) => setPackaging(e.target.value)}
                className="w-full bg-brand-bg dark:bg-brand-dark/60 border border-gray-200 dark:border-white/10 rounded-xl p-2.5 focus:outline-none text-brand-text dark:text-white font-bold"
              >
                <option value="10kg PP Bag">10kg PP Bag</option>
                <option value="20kg Jute Bag">20kg Jute Bag</option>
                <option value="25kg Gunny Bag">25kg Gunny Bag</option>
                <option value="50kg Jute Bag">50kg Jute Bag</option>
                <option value="10kg Cartons">10kg Carton Box</option>
                <option value="Custom Packing">Custom (Specify in Notes)</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-text/70 dark:text-gray-300 block mb-1">
                Preferred Incoterm
              </label>
              <select
                value={incoterm}
                onChange={(e) => setIncoterm(e.target.value)}
                className="w-full bg-brand-bg dark:bg-brand-dark/60 border border-gray-200 dark:border-white/10 rounded-xl p-2.5 focus:outline-none text-brand-text dark:text-white font-bold"
              >
                <option value="CIF">CIF (Cost, Insurance &amp; Freight)</option>
                <option value="FOB">FOB (Chennai / Krishnapatnam)</option>
                <option value="CNF">CNF / CFR</option>
                <option value="DDP">DDP (Delivered Duty Paid)</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-brand-text/70 dark:text-gray-300 block mb-1">
                Special Specifications
              </label>
              <div className="relative">
                <FileText className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-brand-bg dark:bg-brand-dark/60 pl-9 pr-3 py-2.5 border border-gray-200 dark:border-white/10 rounded-xl focus:outline-none focus:border-brand-primary text-brand-text dark:text-white"
                  placeholder="Mesh size, stalk, EU MRL..."
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-brand-primary hover:bg-brand-secondary text-white font-extrabold py-4 rounded-xl transition-all shadow-lg shadow-brand-primary/20 tracking-widest uppercase text-xs flex items-center justify-center gap-2 mt-2 disabled:opacity-60"
          >
            {isSubmitting ? 'Confirming Booking & Alerting Export Desk...' : 'Submit Booking / Request Quote (No Payment)'}{' '}
            <Send className="h-4 w-4" />
          </button>

          <p className="text-[11px] text-center text-brand-text/60 dark:text-gray-400 flex items-center justify-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> Instant email confirmation + direct director callback from +91 9866353270.
          </p>
        </form>
      )}
    </div>
  );
}
