'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { navigation } from '@/config/navigation';

export default function Navigation() {
  const pathname = usePathname();
  return (
    <nav className='flex flex-col gap-1 mt-5'>
      {navigation.map((item) => {
        const isActive =
          item.href === '/'
            ? pathname === '/'
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`
            flex items-center gap-3 rounded-lg px-3 py-2
            text-slate-600 
            hover:bg-brand-500 hover:text-brand-50
            ${isActive && 'bg-brand-100 text-brand-900'}
          `}
          >
            <Icon size={20} />
            <span>{item.title}</span>
          </Link>
        );
      })}
    </nav>
  );
}
