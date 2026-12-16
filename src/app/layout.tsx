import type { Metadata } from 'next';
import './globals.css';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { FloatingSocialBar } from '@/components/FloatingSocialBar';
import { FloatingSocialBarGate } from '@/components/FloatingSocialBarGate';
import { siteBase } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(siteBase()),
  title: {
    default: 'GarapWeb3 — Direktori Airdrop & Garapan',
    template: '%s · GarapWeb3',
  },
  description:
    'Kurasi airdrop, testnet, dan Web3 games lengkap dengan panduan langkah demi langkah, estimasi reward, status biaya, dan jaringan. DYOR.',
  applicationName: 'GarapWeb3',
  keywords: ['airdrop', 'crypto', 'testnet', 'web3 games', 'garapan', 'retroactive', 'DYOR'],
  authors: [{ name: 'GarapWeb3' }],
  openGraph: {
    title: 'GarapWeb3 — Direktori Airdrop & Garapan',
    description:
      'Kurasi airdrop, testnet, dan Web3 games lengkap dengan panduan langkah demi langkah.',
    type: 'website',
    siteName: 'GarapWeb3',
    url: siteBase(),
    locale: 'id_ID',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GarapWeb3 — Direktori Airdrop & Garapan',
    description: 'Kurasi airdrop & garapan dengan panduan langkah demi langkah. DYOR.',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className="dark">
      <body className="min-h-screen bg-[#0a0a12] text-zinc-100 font-sans antialiased pb-24 xl:pb-0">
        <Nav />
        <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-6">{children}</main>
        <Footer />
        <FloatingSocialBarGate>
          <FloatingSocialBar />
        </FloatingSocialBarGate>
      </body>
    </html>
  );
}
