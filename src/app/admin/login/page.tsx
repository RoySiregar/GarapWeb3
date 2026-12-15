import Link from 'next/link';
import { redirect } from 'next/navigation';
import { isAdmin } from '@/lib/auth';
import { login } from '../actions';

export const metadata = {
  title: 'Admin Login — GarapWeb3',
  robots: { index: false, follow: false },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await isAdmin()) redirect('/admin');
  const sp = await searchParams;

  return (
    <div className="max-w-sm mx-auto mt-10">
      <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6 space-y-4">
        <h1 className="text-xl font-bold text-white">Admin login</h1>
        <p className="text-xs text-zinc-400">Masuk untuk mengelola garapan &amp; berita.</p>
        {sp.error === 'rate' ? (
          <p className="text-xs text-rose-400">Terlalu banyak percobaan. Coba lagi dalam 1 menit.</p>
        ) : sp.error ? (
          <p className="text-xs text-rose-400">Password salah.</p>
        ) : null}
        <form action={login} className="space-y-3">
          <input
            type="password"
            name="password"
            required
            autoFocus
            placeholder="Password"
            className="w-full rounded-lg bg-zinc-900 border border-zinc-800 px-3 py-2.5 text-sm focus:outline-none focus:border-violet-500/50"
          />
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-violet-500 hover:bg-violet-400 text-white text-sm font-semibold"
          >
            Sign in
          </button>
        </form>
        <Link href="/" className="block text-center text-xs text-violet-300 hover:text-violet-200">
          ← Back to site
        </Link>
      </div>
    </div>
  );
}
