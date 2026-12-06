'use client';

import Link from 'next/link';

import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { Pagination } from '@/components/common';
import Container from '@/components/layout/Container';
import { Button, buttonVariants } from '@/components/ui/button';
import { getClients } from '@/features/clients/api/get-client';
import ClientActions from '@/features/clients/components/ClientList/ClientActions';
import CreateClientButton from '@/features/clients/components/ClientList/CreateClientButton';
import { ClientType } from '@/features/clients/types/client.types';
import { handleCopy } from '@/lib/utils/copy';
import { formatPhoneNumber } from '@/lib/utils/phone';

interface Props {
  initData: {
    clients: ClientType[];
    count: number;
  };
  currentPage: number;
}

const PAGE_SIZE = 10;

export default function ClientListArea({ initData, currentPage }: Props) {
  const { data, isError, isFetching } = useQuery({
    queryKey: ['clients', currentPage],
    queryFn: () =>
      getClients({
        page: currentPage,
        pageSize: PAGE_SIZE,
      }),
    initialData: initData,
    staleTime: 30 * 1000,
    placeholderData: keepPreviousData,
  });

  if (isError) {
    return (
      <Container title='의뢰인 목록'>
        <p>의뢰인 정보를 불러오지 못했습니다.</p>
      </Container>
    );
  }

  // React Query 데이터에서 목록과 전체 개수 추출
  const { clients, count } = data;

  // 전체 데이터 개수에 따라 페이지 수 계산
  const totalPages = Math.ceil(count / PAGE_SIZE);

  return (
    <Container title='의뢰인 목록'>
      <CreateClientButton />

      {clients.length > 0 ? (
        <>
          <table>
            <colgroup>
              <col width={150} />
              <col width={200} />
              <col width={'auto'} />
              <col width={150} />
              <col width={100} />
            </colgroup>
            <thead>
              <tr>
                <th>이름</th>
                <th>휴대폰</th>
                <th>이메일</th>
                <th></th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {clients.map((client) => (
                <tr key={client.id}>
                  <td>{client.name}</td>
                  <td>
                    {client.phone && (
                      <Button
                        variant='ghost'
                        onClick={() => handleCopy(client.phone || '')}
                      >
                        {formatPhoneNumber(client.phone ?? '')}
                      </Button>
                    )}
                  </td>
                  <td>
                    {client.email && (
                      <Button
                        variant='ghost'
                        onClick={() => handleCopy(client.email || '')}
                      >
                        {client.email}
                      </Button>
                    )}
                  </td>
                  <td>
                    <Link
                      href={`/clients/${client.id}`}
                      className={buttonVariants({
                        variant: 'outline',
                        size: 'sm',
                        className: 'bg-white',
                      })}
                    >
                      상세보기
                    </Link>
                  </td>
                  <td>
                    <ClientActions client={client} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <Pagination totalPages={totalPages} />
        </>
      ) : (
        <div className='py-25 text-center'>등록된 의뢰인이 없습니다.</div>
      )}

      {isFetching && (
        <p className='text-sm text-muted-foreground'>
          데이터를 불러오는 중입니다.
        </p>
      )}
    </Container>
  );
}
