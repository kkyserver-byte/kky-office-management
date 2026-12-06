import { createClient as createSupabaseClient } from '@/lib/supabase/client';

export async function deleteClient(id: string) {
  const supabase = createSupabaseClient();

  const { error } = await supabase.from('clients').delete().eq('id', id);

  if (error) {
    throw error;
  }

  const { count, error: countError } = await supabase
    .from('clients')
    .select('*', { count: 'exact', head: true });

  if (countError) {
    throw countError;
  }

  return count ?? 0;
}
