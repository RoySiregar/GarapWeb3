import { getProjectOgData } from '@/lib/cache';
import { ogContentType, ogSize, renderOg } from '@/lib/og';

export const dynamic = 'force-dynamic';
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  let title = 'Garapan Web3';
  let subtitle = 'Panduan langkah demi langkah — GarapWeb3';
  let badge = 'GARAPAN';

  try {
    const project = await getProjectOgData(slug);
    if (project) {
      title = project.name;
      subtitle = project.shortDesc;
      badge = project.networks[0] ?? project.category;
    }
  } catch {
    console.error('OG project fallback: DB unavailable');
  }

  return renderOg({ title, subtitle, badge });
}
