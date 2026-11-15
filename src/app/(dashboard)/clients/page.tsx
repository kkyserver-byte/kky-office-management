import { createClient } from '@/lib/supabase/server';

export default async function ClientsPage() {
  const supabase = await createClient();

  const { data: clients, error } = await supabase
    .from('clients')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('의뢰인 조회 오류:', error.message);

    return (
      <div>
        <h1>의뢰인 목록</h1>
        <p>의뢰인 정보를 불러오지 못했습니다.</p>
      </div>
    );
  }

  console.log(clients);

  return (
    <div className='p-6'>
      <h1 className='text-xl font-bold mb-4'>의뢰인 목록</h1>

      {clients.length === 0 ? (
        <p>등록된 의뢰인이 없습니다.</p>
      ) : (
        <div className='space-y-3'>
          {clients.map((client) => (
            <div
              key={client.id}
              className='border border-app-border rounded-lg p-4'
            >
              <h2 className='font-semibold'>{client.name}</h2>

              <p className='text-sm text-gray-500'>
                연락처: {client.phone || '-'}
              </p>

              <p className='text-sm text-gray-500'>
                이메일: {client.email || '-'}
              </p>

              <p className='text-sm text-gray-500'>
                메모: {client.memo || '-'}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
