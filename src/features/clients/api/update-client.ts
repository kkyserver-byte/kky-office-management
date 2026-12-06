import type { ClientFormValues } from '@/features/clients/schemas/client.schema';
import { createClient as createSupabaseClient } from '@/lib/supabase/client';

export async function updateClient(id: string, data: ClientFormValues) {
  const supabase = createSupabaseClient();

  const { data: client, error } = await supabase
    .from('clients')
    .update({
      name: data.name,
      phone: data.phone || null,
      email: data.email || null,
      memo: data.memo || null,
    })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return client;
}
