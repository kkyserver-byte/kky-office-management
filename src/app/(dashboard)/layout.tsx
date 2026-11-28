import Header from '@/components/layout/Header';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='max-w-300 flex mx-auto min-w-300'>
      {/* Header */}
      <Header />
      {/* main */}
      <main className='flex-1'>{children}</main>
    </div>
  );
}
