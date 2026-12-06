'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useAlertModalStore } from '@/stores/alertModalStore';

export default function AlertModalContainer() {
  const alertModal = useAlertModalStore((state) => state.alertModal);
  const closeAlertModal = useAlertModalStore((state) => state.closeAlertModal);

  const { title, desc, onAction, onCancel, isOpen } = alertModal;

  return (
    <AlertDialog open={isOpen} onOpenChange={closeAlertModal}>
      <AlertDialogContent className='bg-white'>
        <AlertDialogHeader className='place-items-center! gap-5 text-center'>
          <AlertDialogTitle className='text-lg'>{title}</AlertDialogTitle>
          {desc && (
            <AlertDialogDescription className='text-center! text-base whitespace-pre-line'>
              {desc}
            </AlertDialogDescription>
          )}
        </AlertDialogHeader>
        <AlertDialogFooter className='bg-white border-0'>
          <AlertDialogCancel className='flex-1' size={'lg'} onClick={onCancel}>
            취소
          </AlertDialogCancel>
          <AlertDialogAction className='flex-1' size={'lg'} onClick={onAction}>
            확인
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
