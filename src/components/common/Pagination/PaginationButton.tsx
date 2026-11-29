import { ButtonHTMLAttributes, ReactNode } from 'react';

export default function PaginationButton({
  active,
  children,
  ...props
}: {
  active?: boolean;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type='button'
      {...props}
      className={`w-6 h-6 hover:bg-brand-100 rounded-[3px] text-sm ${active && 'bg-brand-900! text-white'}`}
    >
      {children}
    </button>
  );
}
