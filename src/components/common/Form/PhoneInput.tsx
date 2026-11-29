import { InputHTMLAttributes, Ref } from 'react';

import { Input } from '@/components/ui/input';
import { formatPhoneNumber, onlyNumbers } from '@/lib/utils/phone';

interface PhoneInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'value' | 'onChange'
> {
  value?: string;
  onChange?: (value: string) => void;
  ref: Ref<HTMLInputElement>;
}

export function PhoneInput({
  value = '',
  onChange,
  ref,
  ...props
}: PhoneInputProps) {
  return (
    <Input
      {...props}
      ref={ref}
      type='tel'
      value={formatPhoneNumber(value)}
      maxLength={13}
      onChange={(e) => {
        const numbers = onlyNumbers(e.target.value).slice(0, 11);
        onChange?.(numbers);
      }}
    />
  );
}
