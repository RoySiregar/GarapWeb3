import { getSocialLinks, SOCIAL_COLORS } from '@/lib/socials';
import { SocialIcon } from '@/components/SocialIcon';

export function ExpandableSocialIcons({ className = '' }: { className?: string }) {
  const socials = getSocialLinks();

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
          className={`group inline-flex items-center rounded-full border bg-zinc-950/60 px-2.5 py-2 text-xs transition-all duration-300 ease-out hover:pr-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/40 motion-reduce:transition-none ${SOCIAL_COLORS[social.kind]}`}
        >
          <SocialIcon kind={social.kind} />
          <span className="ml-2 max-w-[7rem] overflow-hidden whitespace-nowrap font-mono text-[11px] opacity-100 transition-all duration-300 ease-out sm:ml-0 sm:max-w-0 sm:opacity-0 sm:group-hover:ml-2 sm:group-hover:max-w-[7rem] sm:group-hover:opacity-100 sm:group-focus-visible:ml-2 sm:group-focus-visible:max-w-[7rem] sm:group-focus-visible:opacity-100 sm:group-active:ml-2 sm:group-active:max-w-[7rem] sm:group-active:opacity-100 motion-reduce:transition-none">
            {social.label}
          </span>
        </a>
      ))}
    </div>
  );
}
