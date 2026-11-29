import { ClientType } from '@/features/clients/types/client.types';
import { createClient as createSupabaseClient } from '@/lib/supabase/client';

interface Params {
  page: number;
  pageSize: number;
}

export async function getClients({ page, pageSize }: Params) {
  const supabase = createSupabaseClient();

  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  const { data, error } = await supabase
    .from('clients')
    .select('*')
    .order('created_at', { ascending: false })
    .range(from, to);

  if (error) {
    throw error;
  }

  return data as ClientType[];
}
