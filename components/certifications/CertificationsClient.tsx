'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { certificates, type CertificationItem } from '@/data/certifications';
import { generateCertificationPdfBytes, triggerBrowserPdfDownload } from '@/lib/pdfGenerator';
import { ShieldCheck, Download, FileSignature } from 'lucide-react';

export default function CertificationsClient() {
  const [downloadingName, setDownloadingName] = useState<string | null>(null);

  const handleDownload = async (cert: CertificationItem) => {
    setDownloadingName(cert.name);
    try {
      const bytes = await generateCertificationPdfBytes(cert);
      const safeSlug = cert.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      triggerBrowserPdfDownload(bytes, `ABHI-${safeSlug}-Compliance.pdf`);
    } finally {
      setDownloadingName(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-10 text-center max-w-3xl mx-auto">
        <span className="bg-brand-primary/10 text-brand-primary dark:text-brand-accent text-[10px] font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-block mb-3">
          Verified Compliance
        </span>
        <h1 className="text-3xl sm:text-4xl font-black display-tight text-brand-text dark:text-white">
          Certifications &amp; <span className="text-brand-primary">Quality Marks</span>
        </h1>
        <p className="text-sm text-brand-text/65 dark:text-gray-400 mt-2 leading-relaxed">
          ABHI GLOBAL EXPORTS operates under strict international sanitary, phytosanitary, and Non-ETO food safety rules. Download official compliance summaries below.
        </p>
      </div>

      {/* Certifications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-10">
        {certificates.map((cert) => {
          const isBusy = downloadingName === cert.name;
          return (
            <div
              key={cert.name}
              className="bg-white dark:bg-brand-surface border border-gray-200/80 dark:border-white/10 rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-brand-primary/10 p-2.5 rounded-xl text-brand-primary">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[9px] font-bold text-gray-400">
                    REG: {cert.certNumber}
                  </span>
                </div>

                <h3 className="font-black text-base text-brand-text dark:text-white mb-1 group-hover:text-brand-primary transition-colors">
                  {cert.name}
                </h3>
                <p className="text-[10px] text-brand-primary dark:text-brand-accent uppercase font-bold tracking-wider mb-3">
                  {cert.authority.split(',')[0]}
                </p>
                <p className="text-xs text-brand-text/75 dark:text-gray-300 leading-relaxed">{cert.description}</p>
              </div>

              <div className="pt-5 border-t border-gray-100 dark:border-white/10 mt-5 flex justify-between items-center gap-2">
                <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider truncate">
                  Valid: {cert.validUntil}
                </span>
                <button
                  onClick={() => handleDownload(cert)}
                  disabled={isBusy}
                  className="px-2.5 py-2 bg-brand-bg hover:bg-brand-primary hover:text-white dark:bg-brand-dark dark:hover:bg-brand-primary rounded-lg text-brand-primary dark:text-brand-accent transition-colors text-[10px] font-extrabold inline-flex items-center gap-1 shrink-0 disabled:opacity-60"
                  title="Download Compliance PDF"
                >
                  <Download className="h-3.5 w-3.5" /> {isBusy ? 'PDF...' : 'PDF'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Compliance CTA */}
      <div className="bg-white dark:bg-brand-surface p-6 rounded-2xl border border-gray-200/80 dark:border-white/10 shadow-sm grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        <div className="lg:col-span-2 space-y-2">
          <h3 className="font-black text-lg text-brand-text dark:text-white flex items-center gap-2">
            <FileSignature className="h-5 w-5 text-brand-primary" /> Request Full Import Compliance &amp; Eurofins COA Pack
          </h3>
          <p className="text-xs text-brand-text/65 dark:text-gray-400 leading-relaxed">
            Need lot-specific Eurofins/SGS pesticide MRL, aflatoxin, or Sudan dye lab reports for EU, UK, US FDA, or GCC customs? Book a sample or request the compliance dossier directly.
          </p>
        </div>
        <div className="flex justify-end">
          <Link
            href="/#rfq-section"
            className="bg-brand-primary hover:bg-brand-secondary text-white text-xs font-extrabold px-6 py-3.5 rounded-xl shadow-md transition-all block w-full text-center lg:w-auto"
          >
            Contact Compliance Officer
          </Link>
        </div>
      </div>
    </div>
  );
}
