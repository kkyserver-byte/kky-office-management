import { notFound } from 'next/navigation';

import ClientDetailArea from '@/features/clients/components/ClientDetail/ClientDetailArea';
import { createClient } from '@/lib/supabase/server';

const PAGE_SIZE = 10;

interface Props {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{
    casePage?: string;
  }>;
}

export default async function ClientDetailPage({
  params,
  searchParams,
}: Props) {
  const { id } = await params;
  const { casePage } = await searchParams;

  const parsedPage = Number(casePage ?? 1);
  const requestedPage =
    Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const supabase = await createClient();

  // 의뢰인 기본 정보와 사건 전체 개수 조회
  const [{ data: client, error: clientError }, { count, error: countError }] =
    await Promise.all([
      supabase.from('clients').select('*').eq('id', id).maybeSingle(),

      supabase
        .from('cases')
        .select('*', { count: 'exact', head: true })
        .eq('client_id', id),
    ]);

  if (clientError) {
    console.error('의뢰인 상세 조회 오류:', clientError.message);
    throw new Error('의뢰인 정보를 불러오지 못했습니다.');
  }

  if (!client) {
    notFound();
  }

  if (countError) {
    console.error('사건 개수 조회 오류:', countError.message);
    throw new Error('사건 목록을 불러오지 못했습니다.');
  }

  const totalCount = count ?? 0;
  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  // 존재하지 않는 페이지라면 마지막 페이지로 보정
  const currentPage =
    totalPages === 0 ? 1 : Math.min(requestedPage, totalPages);

  const from = (currentPage - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  // 해당 의뢰인의 사건 목록 조회
  const { data: cases, error: casesError } = await supabase
    .from('cases')
    .select('*')
    .eq('client_id', id)
    .order('created_at', { ascending: false })
    .range(from, to);

  if (casesError) {
    console.error('사건 목록 조회 오류:', casesError.message);
    throw new Error('사건 목록을 불러오지 못했습니다.');
  }

  return (
    <ClientDetailArea
      client={client}
      cases={cases ?? []}
      totalPages={totalPages}
    />
  );
}
