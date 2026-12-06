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
      <h2 className='text-2xl font-bold mb-10'>{title}</h2>
      {children}
    </div>
  );
}
