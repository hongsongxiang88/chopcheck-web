'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function LanguageSwitcher() {
  const pathname = usePathname() || '/';
  const isDe = pathname === '/de' || pathname.startsWith('/de/');
  const target = isDe ? pathname.replace(/^\/de(\/|$)/, '/') || '/' : `/de${pathname === '/' ? '' : pathname}`;

  return (
    <Link
      href={target}
      className="rounded-md border border-line px-3 py-1.5 text-xs font-medium text-paper hover:bg-chop/10 transition-colors"
    >
      {isDe ? 'EN' : 'DE'}
    </Link>
  );
}