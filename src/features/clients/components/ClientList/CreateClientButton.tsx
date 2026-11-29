'use client';

import { useQueryClient } from '@tanstack/react-query';

import { Button } from '@/components/ui/button';
import { createClient } from '@/features/clients/api/create-client';
import ClientForm from '@/features/clients/components/ClientForm/ClientForm';
import { ClientFormValues } from '@/features/clients/schemas/client.schema';
import { useModalStore } from '@/stores/modalStore';

export default function CreateClientButton() {
  const queryClient = useQueryClient();

  const openModal = useModalStore((state) => state.openModal);
  const closeModal = useModalStore((state) => state.closeModal);

  const onSubmit = async (data: Partial<ClientFormValues>) => {
    const newData: ClientFormValues = {
      name: '',
      phone: '',
      email: '',
      memo: '',
      ...data,
    };

    try {
      await createClient(newData);

      // 의뢰인 목록 캐시 무효화
      await queryClient.invalidateQueries({
        queryKey: ['clients'],
      });

      closeModal();
    } catch (error) {
      console.error('의뢰인 등록 실패:', error);
    }
  };

  const createModalOpen = () => {
    openModal('의뢰인 등록', <ClientForm onSubmit={onSubmit} />);
  };

  return (
    <div className='mb-2 flex justify-end'>
      <Button onClick={createModalOpen}>의뢰인 등록하기</Button>
    </div>
  );
}
