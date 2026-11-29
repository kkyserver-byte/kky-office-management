'use client';

import { Controller, useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import { FormWrapper, InputGroup, PhoneInput } from '@/components/common/Form';
import { Button } from '@/components/ui/button';
import {
  type ClientFormValues,
  clientSchema,
} from '@/features/clients/schemas/client.schema';
import { useModalStore } from '@/stores/modalStore';

interface Props {
  onSubmit: (formData: Partial<ClientFormValues>) => Promise<void> | void;
  initValues?: ClientFormValues;
}

export default function ClientForm({ onSubmit, initValues }: Props) {
  const closeModal = useModalStore((state) => state.closeModal);
  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid, isDirty },
  } = useForm<ClientFormValues>({
    resolver: zodResolver(clientSchema),
    mode: 'onChange',
    defaultValues: {
      name: initValues ? initValues.name : '',
      phone: initValues ? initValues.phone : '',
      email: initValues ? initValues.email : '',
      memo: initValues ? initValues.memo : '',
    },
  });

  const onSubmitForm = handleSubmit(async (data: ClientFormValues) => {
    return await onSubmit(data);
  });

  return (
    <FormWrapper onSubmit={onSubmitForm}>
      <InputGroup
        label='이름'
        id='name'
        placeholder='이름을 입력해주세요.'
        errorMsg={errors.name?.message}
        req
        {...register('name')}
      />

      <Controller
        name='phone'
        control={control}
        render={({ field }) => (
          <InputGroup label='연락처' errorMsg={errors.phone?.message}>
            <PhoneInput {...field} placeholder='- 없이 입력해주세요.' />
          </InputGroup>
        )}
      />

      <InputGroup
        label='이메일'
        id='email'
        placeholder='이메일을 입력해주세요.'
        errorMsg={errors.email?.message}
        {...register('email')}
      />

      <InputGroup label='메모'>
        <textarea {...register('memo')} placeholder='메모를 입력해주세요.' />
      </InputGroup>

      <div className='flex gap-2'>
        <Button
          type='submit'
          className='flex-1'
          size={'lg'}
          disabled={!isValid || isSubmitting || !isDirty}
        >
          등록
        </Button>
        <Button
          type='button'
          className='flex-1'
          size={'lg'}
          variant={'outline'}
          onClick={closeModal}
          disabled={isSubmitting}
        >
          취소
        </Button>
      </div>
    </FormWrapper>
  );
}
