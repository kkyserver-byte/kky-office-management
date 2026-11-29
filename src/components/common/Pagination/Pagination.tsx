'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';

import PaginationButton from '@/components/common/Pagination/PaginationButton';

interface PaginationProps {
  totalPages: number;
  pageParam?: string;
}

export function Pagination({
  totalPages,
  pageParam = 'page',
}: PaginationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (totalPages <= 0) return null;

  // URL에서 현재 페이지를 가져온다.
  const parsedPage = Number(searchParams.get(pageParam) ?? 1);

  const currentPage = Number.isInteger(parsedPage)
    ? Math.min(Math.max(parsedPage, 1), totalPages)
    : 1;

  // 페이지 이동 시 기존 검색 조건 등의 쿼리 파라미터를 유지한다.
  const movePage = (page: number) => {
    const nextPage = Math.min(Math.max(page, 1), totalPages);

    if (nextPage === currentPage) return;

    const params = new URLSearchParams(searchParams.toString());
    params.set(pageParam, String(nextPage));

    router.push(`${pathname}?${params.toString()}`, {
      scroll: false,
    });
  };

  // 현재 페이지를 기준으로 5개씩 표시한다.
  const pageGroupSize = 5;
  const startPage =
    Math.floor((currentPage - 1) / pageGroupSize) * pageGroupSize + 1;

  const endPage = Math.min(startPage + pageGroupSize - 1, totalPages);

  const pages = Array.from(
    { length: endPage - startPage + 1 },
    (_, index) => startPage + index
  );

  return (
    <div className='flex justify-center items-center gap-0.5 mt-10'>
      <PaginationButton
        onClick={() => movePage(1)}
        disabled={currentPage === 1}
        aria-label='첫 페이지'
      >
        <ChevronsLeft className='size-5' />
      </PaginationButton>
      <PaginationButton
        onClick={() => movePage(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label='이전 페이지'
      >
        <ChevronLeft className='size-5' />
      </PaginationButton>

      {pages.map((page) => (
        <PaginationButton
          key={page}
          onClick={() => movePage(page)}
          disabled={page === currentPage}
          active={page === currentPage}
          aria-current={page === currentPage ? 'page' : undefined}
        >
          {page}
        </PaginationButton>
      ))}

      <PaginationButton
        onClick={() => movePage(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label='다음 페이지'
      >
        <ChevronRight className='size-5' />
      </PaginationButton>
      <PaginationButton
        onClick={() => movePage(totalPages)}
        disabled={currentPage === totalPages}
        aria-label='마지막 페이지'
      >
        <ChevronsRight className='size-5' />
      </PaginationButton>
    </div>
  );
}
