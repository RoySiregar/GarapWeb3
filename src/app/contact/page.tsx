import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/LegalPage';
import { SITE_LINKS } from '@/lib/site-links';

export const metadata: Metadata = {
  title: 'Contact / Get Listed',
  description: 'Hubungi GarapWeb3 untuk pertanyaan, kerja sama, atau pengajuan listing proyek.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  const channels = [
    { label: 'Email', href: SITE_LINKS.contactEmail ? `mailto:${SITE_LINKS.contactEmail}` : '' },
    { label: 'Channel Telegram', href: SITE_LINKS.telegramChannel },
    { label: 'Grup Telegram', href: SITE_LINKS.telegramGroup },
    { label: 'YouTube', href: SITE_LINKS.youtube },
    { label: 'X (Twitter)', href: SITE_LINKS.x },
    { label: 'Discord', href: SITE_LINKS.discord },
  ].filter((channel) => Boolean(channel.href));

  return (
    <LegalPage title="Contact / Get Listed" updated="Desember 2026">
      <p>
        Untuk pertanyaan umum, kerja sama, atau pengajuan listing proyek, gunakan kanal kontak di
        bawah ini.
      </p>

      <h2>Get Listed</h2>
      <p>
        Kirim informasi: nama proyek, website resmi, akun X/Telegram resmi, jaringan, kategori
        (airdrop/testnet/game), deskripsi singkat, serta status/reward. Kami melakukan kurasi dan
        tidak menjamin setiap pengajuan dipublikasikan.
      </p>

      <h2>Iklan / Kerja sama</h2>
      <p>
        Untuk peluang sponsorship atau kerja sama lainnya, silakan hubungi kanal kontak yang
        tersedia.
      </p>

      <h2>Kanal kontak</h2>
      {channels.length > 0 ? (
        <ul>
          {channels.map((channel) => (
            <li key={channel.label}>
              {channel.label}:{' '}
              <a
                href={channel.href}
                target={channel.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={channel.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="text-violet-300 underline"
              >
                {channel.href.startsWith('mailto:') ? SITE_LINKS.contactEmail : channel.href}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p>
          Kanal kontak resmi sedang disiapkan. Pantau pembaruan di halaman{' '}
          <Link href="/berita" className="text-violet-300 underline">
            Berita
          </Link>{' '}
          atau kembali ke{' '}
          <Link href="/" className="text-violet-300 underline">
            beranda
          </Link>
          .
        </p>
      )}

      <p>
        <strong>Peringatan:</strong> Jangan pernah mengirim seed phrase atau private key melalui
        kanal apa pun. Tim kami tidak akan pernah memintanya.
      </p>
    </LegalPage>
  );
}
