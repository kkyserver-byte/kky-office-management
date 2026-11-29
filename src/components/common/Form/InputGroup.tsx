import { InputHTMLAttributes, ReactNode } from 'react';

import { TriangleAlert } from 'lucide-react';

import { Field, FieldDescription, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils/cn';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  desc?: string;
  errorMsg?: string;
  req?: boolean;
  children?: ReactNode;
}

export function InputGroup({
  label,
  desc,
  errorMsg,
  req = false,
  children,
  ...inputProps
}: Props) {
  return (
    <Field>
      <FieldLabel htmlFor={inputProps.id} className='font-bold gap-0.5'>
        {label}
        {req && <span className='text-red-500'>*</span>}
      </FieldLabel>
      {children ? children : <Input type='text' {...inputProps} />}

      {desc && (
        <FieldDescription className={cn('text-[13px]')}>
          {desc}
        </FieldDescription>
      )}

      {errorMsg && (
        <p className={cn('text-red-500 flex items-start gap-1 text-sm')}>
          <TriangleAlert className={cn('size-4 shrink-0 mt-0.5')} />
          {errorMsg}
        </p>
      )}
    </Field>
  );
}
