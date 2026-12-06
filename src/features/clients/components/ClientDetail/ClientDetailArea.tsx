'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Pagination } from '@/components/common';
import Container from '@/components/layout/Container';
import { Button, buttonVariants } from '@/components/ui/button';
import ClientActions from '@/features/clients/components/ClientActions';
import type { ClientType } from '@/features/clients/types/client.types';
import { handleCopy } from '@/lib/utils/copy';
import { formatPhoneNumber } from '@/lib/utils/phone';

interface CaseType {
  id: string;
  case_category: string;
  case_status: string;
  competent_authority: string | null;
  instance: string | null;
  court_case_number: string | null;
  crim_id: string | null;
  case_name: string | null;
  created_at: string;
}

interface Props {
  client: ClientType;
  cases: CaseType[];
  totalPages: number;
}

const categoryLabels: Record<string, string> = {
  criminal: '형사',
  civil: '민사',
  administrative: '행정',
  family: '가사',
  protection: '보호',
  execution: '집행',
  application: '신청',
  rehabilitation: '회생',
  bankruptcy: '파산',
  non_contentious: '비송',
  labor: '노동',
};

const statusLabels: Record<string, string> = {
  in_progress: '진행 중',
  finalized: '확정',
  completed: '완료',
};

export default function ClientDetailArea({ client, cases, totalPages }: Props) {
  const router = useRouter();

  return (
    <Container title='의뢰인 상세정보'>
      <div className='space-y-8'>
        {/* 기본 정보 */}
        <section className='space-y-4'>
          <div className='flex items-center justify-between'>
            <h2 className='font-bold text-lg'>기본 정보</h2>

            <ClientActions
              client={client}
              onDeleteSuccess={() => router.push('/clients')}
            />
          </div>

          <div className='grid grid-cols-1 gap-5 rounded-lg border p-5 sm:grid-cols-2 bg-white'>
            <div className='space-y-1'>
              <p className='text-sm text-muted-foreground'>이름</p>
              <p className='font-medium'>{client.name}</p>
            </div>

            <div className='space-y-1'>
              <p className='text-sm text-muted-foreground'>연락처</p>

              {client.phone ? (
                <Button
                  variant={'ghost'}
                  className={'p-0 text-base'}
                  onClick={() => handleCopy(client.phone || '')}
                >
                  {formatPhoneNumber(client.phone)}
                </Button>
              ) : (
                <p>-</p>
              )}
            </div>

            <div className='space-y-1'>
              <p className='text-sm text-muted-foreground'>이메일</p>

              {client.email ? (
                <Button
                  variant={'ghost'}
                  className={'p-0 text-base'}
                  onClick={() => handleCopy(client.email || '')}
                >
                  {client.email}
                </Button>
              ) : (
                <p>-</p>
              )}
            </div>

            <div className='space-y-1 sm:col-span-2'>
              <p className='text-sm text-muted-foreground'>메모</p>
              <p className='whitespace-pre-wrap'>{client.memo || '-'}</p>
            </div>
          </div>
        </section>

        {/* 사건 목록 */}
        <section className='space-y-4'>
          <div className='flex items-center justify-between'>
            <h2 className='font-bold text-lg'>
              사건 목록
              <span className='ml-2 text-sm font-normal text-muted-foreground'>
                총 {totalPages === 0 ? 0 : cases.length}건
              </span>
            </h2>

            <Button size='sm'>사건 등록</Button>
          </div>

          <div className='rounded-lg border p-5 bg-white'>
            {cases.length > 0 ? (
              <>
                <div className='overflow-x-auto'>
                  <table className='w-full'>
                    <thead>
                      <tr>
                        <th>사건 유형</th>
                        <th>관할기관</th>
                        <th>사건번호</th>
                        <th>사건명</th>
                        <th>상태</th>
                      </tr>
                    </thead>

                    <tbody>
                      {cases.map((item) => (
                        <tr key={item.id}>
                          <td>
                            {categoryLabels[item.case_category] ??
                              item.case_category}
                          </td>

                          <td>{item.competent_authority || '-'}</td>

                          <td>
                            <Button
                              variant={'ghost'}
                              className={'p-0 text-base'}
                              onClick={() =>
                                handleCopy(
                                  item.court_case_number || item.crim_id || ''
                                )
                              }
                            >
                              {item.court_case_number || item.crim_id || '-'}
                            </Button>
                          </td>

                          <td>{item.case_name || '-'}</td>

                          <td>
                            {statusLabels[item.case_status] ?? item.case_status}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <Pagination totalPages={totalPages} pageParam='casePage' />
              </>
            ) : (
              <div className='py-11 text-center text-muted-foreground'>
                등록된 사건이 없습니다.
              </div>
            )}
          </div>
        </section>
      </div>
    </Container>
  );
}
