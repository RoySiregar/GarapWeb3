import Link from 'next/link';
import { CopyButton } from '@/components/CopyButton';
import { DONATION_WALLETS, SITE_LINKS } from '@/lib/site-links';

type Social = {
  label: string;
  href: string;
  kind: 'telegram' | 'x' | 'discord';
};

function SocialIcon({ kind }: { kind: Social['kind'] }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'h-3.5 w-3.5',
    'aria-hidden': true,
  };

  if (kind === 'telegram') {
    return (
      <svg {...common}>
        <path d="M22 3 2 11l6 2 2 6 4-4 5 3 3-15Z" />
        <path d="M8 13l9-6-6 8" />
      </svg>
    );
  }
  if (kind === 'x') {
    return (
      <svg {...common}>
        <path d="M4 4l16 16" />
        <path d="M20 4 4 20" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M5 6h14v9H9l-4 3V6Z" />
      <path d="M9 10h.01M15 10h.01" />
    </svg>
  );
}

export function Footer() {
  const allSocials: Social[] = [
    { label: 'Channel Telegram', href: SITE_LINKS.telegramChannel, kind: 'telegram' },
    { label: 'Grup Telegram', href: SITE_LINKS.telegramGroup, kind: 'telegram' },
    { label: 'X (Twitter)', href: SITE_LINKS.x, kind: 'x' },
    { label: 'Discord', href: SITE_LINKS.discord, kind: 'discord' },
  ];
  const socials = allSocials.filter((social) => Boolean(social.href));

  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-900 mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="sm:col-span-2 space-y-3">
          <Link href="/" className="inline-flex items-center">
            <span className="text-lg font-bold tracking-tight text-white">
              Garap<span className="text-violet-400">Web3</span>
            </span>
          </Link>

          <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
            Tentang GarapWeb3
          </h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            GarapWeb3 adalah platform agregator informasi gratis seputar airdrop kripto. Kami
            bukan pihak penyelenggara maupun afiliasi dari proyek-proyek yang terdaftar, melainkan
            hanya merangkum informasi untuk memudahkan riset Anda.
          </p>
          <p className="text-xs text-zinc-400 leading-relaxed">
            <strong className="text-zinc-200">Peringatan Keamanan:</strong> Selalu lakukan riset
            mandiri (DYOR) dan baca{' '}
            <Link href="/keamanan" className="text-violet-300 hover:text-violet-200 underline">
              panduan keamanan kami
            </Link>{' '}
            sebelum menghubungkan dompet kripto (wallet) Anda ke situs mana pun. Waspadai tautan
            palsu (phishing).
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
            Dukung Kami (Donasi)
          </h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Layanan di GarapWeb3 100% gratis. Jika informasi kami bermanfaat, Anda dapat
            mendukung operasional situs ini melalui donasi sukarela ke alamat dompet berikut:
          </p>

          <div className="space-y-2">
            {DONATION_WALLETS.map((wallet) => (
              <div key={wallet.address} className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-2.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                  {wallet.label}
                </div>
                <div className="mt-1 flex items-start gap-2">
                  <code className="text-[11px] text-zinc-300 break-all leading-relaxed">
                    {wallet.address}
                  </code>
                  <CopyButton value={wallet.address} />
                </div>
              </div>
            ))}
          </div>

          <p className="text-[10px] text-zinc-500">
            Hanya kirim aset sesuai jaringan yang tertera.
          </p>
        </div>

        <div className="space-y-5">
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Komunitas</h3>
            {socials.length > 0 ? (
              <ul className="mt-2 space-y-1.5">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-violet-300 transition-colors"
                    >
                      <SocialIcon kind={social.kind} />
                      {social.label} <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-xs text-zinc-500">Kanal komunitas segera diumumkan.</p>
            )}
            <Link
              href="/contact"
              className="mt-2 inline-flex items-center gap-1 text-xs text-violet-300 hover:text-violet-200"
            >
              Contact / Get Listed <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400">Legal</h3>
            <ul className="mt-2 space-y-1.5 text-xs text-zinc-400">
              <li>
                <Link href="/terms" className="hover:text-violet-300">
                  Syarat &amp; Ketentuan
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-violet-300">
                  Kebijakan Privasi
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-violet-300">
                  Get Listed / Contact Us
                </Link>
              </li>
              <li>
                <Link href="/keamanan" className="hover:text-violet-300">
                  Panduan Keamanan
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-zinc-500">
          <span>© {year} GarapWeb3. All Rights Reserved.</span>
          <span className="flex items-center gap-3">
            <span>NEXT.JS • PRISMA • POSTGRES</span>
            <Link href="/admin" className="text-zinc-600 hover:text-violet-300">
              Admin
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
