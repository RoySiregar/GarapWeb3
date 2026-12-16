import { getSocialLinks, SOCIAL_COLORS } from '@/lib/socials';
import { SocialIcon } from '@/components/SocialIcon';

export function FloatingSocialBar() {
  const socials = getSocialLinks();

  if (socials.length === 0) return null;

  return (
    <>
      {/* Desktop / large tablet: vertical rail on the right, labels expand left on hover/focus */}
      <nav
        aria-label="Media sosial"
        className="pointer-events-none fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2 xl:flex"
      >
        {socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            title={social.label}
            className={`pointer-events-auto group flex items-center rounded-full border bg-zinc-950/85 px-2 py-2 text-xs shadow-lg shadow-black/30 backdrop-blur transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/40 motion-reduce:transition-none ${SOCIAL_COLORS[social.kind]}`}
          >
            <span className="mr-0 max-w-0 overflow-hidden whitespace-nowrap font-mono text-[11px] opacity-0 transition-all duration-300 ease-out group-hover:mr-2 group-hover:max-w-[7rem] group-hover:opacity-100 group-focus-visible:mr-2 group-focus-visible:max-w-[7rem] group-focus-visible:opacity-100 group-active:mr-2 group-active:max-w-[7rem] group-active:opacity-100 motion-reduce:transition-none">
              {social.label}
            </span>
            <SocialIcon kind={social.kind} />
          </a>
        ))}
      </nav>

      {/* Mobile / tablet: sticky bottom bar with visible labels */}
      <nav
        aria-label="Media sosial"
        className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-3 xl:hidden"
      >
        <div className="flex items-center gap-1 rounded-full border border-zinc-800 bg-zinc-950/90 px-2 py-1.5 shadow-lg shadow-black/40 backdrop-blur">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
              className={`flex min-w-12 flex-col items-center gap-0.5 rounded-full px-2 py-1 text-[9px] font-mono transition-colors ${SOCIAL_COLORS[social.kind]}`}
            >
              <SocialIcon kind={social.kind} />
              <span>{social.label}</span>
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}
