import { ReactNode } from 'react';

export default function Container({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className='p-8'>
      <h1 className='text-2xl font-bold mb-10'>{title}</h1>
      {children}
    </div>
  );
}
