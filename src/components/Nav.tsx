import Link from 'next/link';

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#0a0a12]/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-lg font-bold tracking-tight text-white">
            Garap<span className="text-violet-400">Web3</span>
          </span>
        </Link>
        <nav className="flex items-center gap-5 text-sm text-zinc-400">
          <Link href="/" className="hover:text-white transition-colors">
            Garapan
          </Link>
          <Link href="/berita" className="hover:text-white transition-colors">
            Berita
          </Link>
        </nav>
      </div>
    </header>
  );
}
