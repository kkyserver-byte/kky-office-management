import Link from 'next/link';

import Logout from '@/components/layout/Logout';
import Navigation from '@/components/layout/Navigation';

export default function Header() {
  return (
    <header className='shrink-0 grow-0 w-62.5 border-r border-app-border min-h-screen p-2 flex flex-col'>
      <h1 className='mt-2'>
        <Link href={'/'} className='py-3 text-2xl font-bold text-center block'>
          법률 업무 관리
        </Link>
      </h1>
      <Navigation />
      <Logout />
    </header>
  );
}
