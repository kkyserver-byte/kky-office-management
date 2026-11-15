'use client';
import { useRouter } from 'next/navigation';

import { LogOutIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { createClient } from '@/lib/supabase/client';

export default function Logout() {
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();

    await supabase.auth.signOut();

    router.replace('/login');
    router.refresh();
  };

  return (
    <Button
      variant={'outline'}
      size={'lg'}
      className={`flex items-center gap-3 rounded-lg px-3 py-2 w-full mt-auto hover:bg-brand-100`}
      onClick={handleLogout}
    >
      <LogOutIcon size={20} />
      로그아웃
    </Button>
  );
}
