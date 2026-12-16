import type { SocialKind } from '@/lib/socials';

export function SocialIcon({
  kind,
  className = 'h-4 w-4',
}: {
  kind: SocialKind;
  className?: string;
}) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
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
