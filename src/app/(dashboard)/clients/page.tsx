import ClientListArea from '@/features/clients/components/ClientList/ClientListArea';
import { createClient } from '@/lib/supabase/server';

const PAGE_SIZE = 10;

interface Props {
  searchParams: Promise<{
    page?: string;
  }>;
}

export default async function ClientsPage({ searchParams }: Props) {
  const { page } = await searchParams;

  const parsedPage = Number(page ?? 1);
  const currentPage =
    Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const from = (currentPage - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  const supabase = await createClient();

  const {
    data: clients,
    count,
    error,
  } = await supabase
    .from('clients')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, to);

  if (error) {
    console.error('의뢰인 조회 오류:', error.message);

    return (
      <div>
        <h1>의뢰인 목록</h1>
        <p>의뢰인 정보를 불러오지 못했습니다.</p>
      </div>
    );
  }

  const totalPages = Math.ceil((count ?? 0) / PAGE_SIZE);

  return (
    <ClientListArea
      initClients={clients}
      totalPages={totalPages}
      currentPage={currentPage}
    />
  );
}
