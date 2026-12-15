import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const size = ogSize;
export const contentType = ogContentType;
export const alt = 'GarapWeb3 — Direktori Airdrop & Garapan';

export default function Image() {
  return renderOg({
    title: 'Direktori Airdrop & Garapan Web3',
    subtitle: 'Kurasi airdrop, testnet, dan Web3 games dengan panduan langkah demi langkah.',
    badge: 'DIRECTORY',
  });
}
