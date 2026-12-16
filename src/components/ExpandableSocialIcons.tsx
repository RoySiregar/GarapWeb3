import { SITE_LINKS } from '@/lib/site-links';

type Kind = 'telegram' | 'youtube' | 'x' | 'discord';

type Social = {
  label: string;
  href: string;
  kind: Kind;
  color: string;
};

function SocialIcon({ kind }: { kind: Kind }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'h-4 w-4',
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

  if (kind === 'youtube') {
    return (
      <svg {...common}>
        <rect x="3" y="6" width="18" height="12" rx="4" />
        <path d="M10 9.5v5l4.5-2.5L10 9.5Z" fill="currentColor" stroke="none" />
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

export function ExpandableSocialIcons({ className = '' }: { className?: string }) {
  const allSocials: Social[] = [
    {
      label: 'Telegram',
      href: SITE_LINKS.telegramChannel,
      kind: 'telegram',
      color: 'text-sky-300 border-sky-500/30 hover:border-sky-400/60 hover:bg-sky-500/10',
    },
    {
      label: 'YouTube',
      href: SITE_LINKS.youtube,
      kind: 'youtube',
      color: 'text-rose-300 border-rose-500/30 hover:border-rose-400/60 hover:bg-rose-500/10',
    },
    {
      label: 'X',
      href: SITE_LINKS.x,
      kind: 'x',
      color: 'text-zinc-200 border-zinc-700 hover:border-zinc-500 hover:bg-zinc-800',
    },
    {
      label: 'Discord',
      href: SITE_LINKS.discord,
      kind: 'discord',
      color: 'text-indigo-300 border-indigo-500/30 hover:border-indigo-400/60 hover:bg-indigo-500/10',
    },
  ];

  const socials = allSocials.filter((social) => Boolean(social.href));

  if (socials.length === 0) {
    return <p className="text-xs text-zinc-500">Kanal komunitas segera diumumkan.</p>;
  }

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          title={social.label}
          className={`group inline-flex items-center rounded-full border bg-zinc-950/60 px-2.5 py-2 text-xs transition-all duration-300 ease-out hover:pr-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/40 ${social.color}`}
        >
          <SocialIcon kind={social.kind} />
          <span className="ml-2 max-w-[7rem] overflow-hidden whitespace-nowrap font-mono text-[11px] opacity-100 transition-all duration-300 ease-out sm:ml-0 sm:max-w-0 sm:opacity-0 sm:group-hover:ml-2 sm:group-hover:max-w-[7rem] sm:group-hover:opacity-100 sm:group-focus-visible:ml-2 sm:group-focus-visible:max-w-[7rem] sm:group-focus-visible:opacity-100 sm:group-active:ml-2 sm:group-active:max-w-[7rem] sm:group-active:opacity-100">
            {social.label}
          </span>
        </a>
      ))}
    </div>
  );
}
