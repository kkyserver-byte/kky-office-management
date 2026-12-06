'use client';

import { useRouter, useSearchParams } from 'next/navigation';

import { useQueryClient } from '@tanstack/react-query';
import { Pencil, Trash2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { deleteClient } from '@/features/clients/api/delete-client';
import { updateClient } from '@/features/clients/api/update-client';
import ClientForm from '@/features/clients/components/ClientForm/ClientForm';
import type { ClientFormValues } from '@/features/clients/schemas/client.schema';
import type { ClientType } from '@/features/clients/types/client.types';
import { useAlertModalStore } from '@/stores/alertModalStore';
import { useModalStore } from '@/stores/modalStore';

interface Props {
  client: ClientType;
  onDeleteSuccess?: () => void;
}

export default function ClientActions({ client, onDeleteSuccess }: Props) {
  const searchParams = useSearchParams();

  const currentPage = Number(searchParams.get('page') ?? 1);
  const PAGE_SIZE = 10;
  const queryClient = useQueryClient();
  const router = useRouter();

  const openModal = useModalStore((state) => state.openModal);
  const closeModal = useModalStore((state) => state.closeModal);

  const openAlertModal = useAlertModalStore((state) => state.openAlertModal);
  const closeAlertModal = useAlertModalStore((state) => state.closeAlertModal);

  const refreshClients = async () => {
    await queryClient.invalidateQueries({
      queryKey: ['clients'],
    });

    router.refresh();
  };

  // 수정
  const handleUpdate = async (data: ClientFormValues) => {
    try {
      await updateClient(client.id, data);

      await refreshClients();
      closeModal();
    } catch (error) {
      console.error('의뢰인 수정 실패:', error);
      alert('의뢰인 수정에 실패했습니다.');
    }
  };

  const handleEditClick = () => {
    openModal(
      '의뢰인 정보 수정',
      <ClientForm
        key={client.id}
        initialValues={{
          name: client.name,
          phone: client.phone ?? '',
          email: client.email ?? '',
          memo: client.memo ?? '',
        }}
        onSubmit={handleUpdate}
      />
    );
  };

  // 삭제 실행
  const handleDelete = async () => {
    try {
      await deleteClient(client.id);

      await queryClient.invalidateQueries({
        queryKey: ['clients'],
      });

      closeAlertModal(false);

      onDeleteSuccess?.();
    } catch (error) {
      console.error('의뢰인 삭제 실패:', error);

      openAlertModal({
        title: '삭제 실패',
        desc: '의뢰인 삭제 중 오류가 발생했습니다.',
        onAction: () => closeAlertModal(false),
      });
    }
  };

  // 삭제 확인 모달
  const handleDeleteClick = () => {
    openAlertModal({
      title: '의뢰인 삭제',
      desc: `${client.name} 의뢰인을 삭제하시겠습니까?\n삭제한 정보는 복구할 수 없습니다.`,
      onAction: handleDelete,
      onCancel: () => closeAlertModal(false),
    });
  };

  return (
    <div className='flex items-center justify-center gap-1'>
      <Button
        type='button'
        variant='ghost'
        size='icon'
        aria-label='의뢰인 수정'
        title='수정'
        onClick={handleEditClick}
      >
        <Pencil className='size-4' />
      </Button>

      <Button
        type='button'
        variant='ghost'
        size='icon'
        aria-label='의뢰인 삭제'
        title='삭제'
        onClick={handleDeleteClick}
      >
        <Trash2 className='size-4 text-destructive' />
      </Button>
    </div>
  );
}
