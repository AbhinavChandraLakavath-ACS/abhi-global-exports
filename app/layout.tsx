import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { CurrencyProvider as AppCurrencyProvider } from '@/context/CurrencyContext';
import MotionProvider from '@/components/providers/MotionProvider';
import Chatbot from '@/components/chatbot/Chatbot';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL('https://ipmchillies.com'),
  title: {
    default: 'ABHI GLOBAL EXPORTS | Indian Dried Red Chilli Exporter (ipmchillies.com)',
    template: '%s | ABHI GLOBAL EXPORTS',
  },
  description:
    'Direct B2B Indian dried red chilli exporter from Telangana & Guntur. Teja S17, Byadgi, Kashmiri, Sannam S4, Bird Eye. Non-ETO HTST steam sterilized, Buhler Sortex cleaned, ISO 22000 & HACCP certified.',
  keywords: [
    'indian chilli exporter',
    'ipmchillies',
    'teja s17 chilli bulk',
    'byadgi high asta chilli',
    'guntur red chilli wholesale',
    'telangana chilli exporter',
    'kashmiri chilli bulk supplier',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: 'https://ipmchillies.com',
    siteName: 'ABHI GLOBAL EXPORTS',
    title: 'ABHI GLOBAL EXPORTS | Indian Dried Red Chilli Exporter',
    description:
      'Bulk whole, stemless, powder, flakes & seeds sourced direct from Telangana & Guntur farms. Zero-payment 1kg quality sample booking & instant container RFQs.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased ${inter.variable}`}>
      <body className="flex min-h-full flex-col font-sans bg-brand-bg text-brand-text dark:bg-brand-dark dark:text-white transition-colors duration-300">
        <MotionProvider>
          <LanguageProvider>
            <AppCurrencyProvider>
              {children}
              <Chatbot />
            </AppCurrencyProvider>
          </LanguageProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
