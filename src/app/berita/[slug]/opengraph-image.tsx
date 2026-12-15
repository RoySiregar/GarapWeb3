import { getNewsOgData } from '@/lib/cache';
import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const dynamic = 'force-dynamic';
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  let title = 'Berita Crypto';
  let subtitle = 'Update airdrop, testnet, dan tren Web3 — GarapWeb3';
  const badge = 'BERITA';

  try {
    const article = await getNewsOgData(slug);
    if (article) {
      title = article.title;
      subtitle = article.excerpt;
    }
  } catch {
    console.error('OG news fallback: DB unavailable');
  }

  return renderOg({ title, subtitle, badge });
}
