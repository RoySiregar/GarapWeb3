import { SITE_LINKS } from '@/lib/site-links';

export type SocialKind = 'telegram' | 'youtube' | 'x' | 'discord';

export type SocialLink = {
  label: string;
  href: string;
  kind: SocialKind;
};

export const SOCIAL_COLORS: Record<SocialKind, string> = {
  telegram: 'text-sky-300 border-sky-500/30 hover:border-sky-400/60 hover:bg-sky-500/10',
  youtube: 'text-rose-300 border-rose-500/30 hover:border-rose-400/60 hover:bg-rose-500/10',
  x: 'text-zinc-200 border-zinc-700 hover:border-zinc-500 hover:bg-zinc-800',
  discord: 'text-indigo-300 border-indigo-500/30 hover:border-indigo-400/60 hover:bg-indigo-500/10',
};

export function getSocialLinks(): SocialLink[] {
  const all: SocialLink[] = [
    { label: 'Telegram', href: SITE_LINKS.telegramChannel, kind: 'telegram' },
    { label: 'YouTube', href: SITE_LINKS.youtube, kind: 'youtube' },
    { label: 'X', href: SITE_LINKS.x, kind: 'x' },
    { label: 'Discord', href: SITE_LINKS.discord, kind: 'discord' },
  ];

  return all.filter((social) => Boolean(social.href));
}
