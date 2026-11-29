'use client';

import Link from 'next/link';

import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { Pagination } from '@/components/common';
import Container from '@/components/layout/Container';
import { Button, buttonVariants } from '@/components/ui/button';
import { getClients } from '@/features/clients/api/get-client';
import CreateClientButton from '@/features/clients/components/ClientList/CreateClientButton';
import { ClientType } from '@/features/clients/types/client.types';
import { formatPhoneNumber } from '@/lib/utils/phone';

interface Props {
  initClients: ClientType[];
  totalPages: number;
  currentPage: number;
}

const PAGE_SIZE = 10;

export default function ClientListArea({
  initClients,
  totalPages,
  currentPage,
}: Props) {
  const {
    data: clients,
    isError,
    isFetching,
  } = useQuery({
    queryKey: ['clients', currentPage],
    queryFn: () =>
      getClients({
        page: currentPage,
        pageSize: PAGE_SIZE,
      }),
    initialData: initClients,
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

  return (
    <Container title='의뢰인 목록'>
      <CreateClientButton />

      {clients.length > 0 ? (
        <>
          <table>
            <thead>
              <tr>
                <th>이름</th>
                <th>휴대폰</th>
                <th>이메일</th>
                <th>-</th>
              </tr>
            </thead>

            <tbody>
              {clients.map((client) => (
                <tr key={client.id}>
                  <td>{client.name}</td>

                  <td>
                    <Button variant='ghost'>
                      {formatPhoneNumber(client.phone ?? '')}
                    </Button>
                  </td>

                  <td>
                    <Button variant='ghost'>{client.email}</Button>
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
        <div className='fixed top-0 left-0 w-full h-full bg-white/50 flex items-center justify-center'>
          데이터를 불러오는 중입니다.
        </div>
      )}
    </Container>
  );
}
