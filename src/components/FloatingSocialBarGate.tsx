'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Menyembunyikan floating social bar di area admin.
 * Bar tetap persisten di root layout untuk semua halaman publik.
 */
export function FloatingSocialBarGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) return null;

  return <>{children}</>;
}
