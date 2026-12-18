import type { Metadata } from 'next';
import HomeClient from '@/components/home/HomeClient';

export const metadata: Metadata = {
  title: 'ABHI GLOBAL EXPORTS | Indian Dried Red Chilli Exporter (ipmchillies.com)',
  description:
    'Export-grade Indian dried red chillies (Teja S17, Byadgi, Kashmiri, Sannam S4, Bird Eye) sourced direct from Telangana & Guntur. Non-ETO steam sterilized, zero-payment 1kg sample & bulk container bookings.',
  alternates: {
    canonical: 'https://ipmchillies.com/',
  },
  openGraph: {
    title: 'ABHI GLOBAL EXPORTS | Direct Telangana & Guntur Red Chilli Exporter',
    description:
      'Bulk whole, stemless, powder, crushed, flakes & chilli seeds. Instant zero-payment container RFQs & 1kg Lab-COA quality samples.',
    url: 'https://ipmchillies.com/',
  },
};

export default function HomePage() {
  return <HomeClient />;
}
