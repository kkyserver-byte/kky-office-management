import type { ClientFormValues } from '@/features/clients/schemas/client.schema';
import { createClient as createSupabaseClient } from '@/lib/supabase/client';

export const createClient = async (data: ClientFormValues) => {
  const supabase = createSupabaseClient();

  const { data: client, error } = await supabase
    .from('clients')
    .insert({
      name: data.name,
      phone: data.phone || null,
      email: data.email || null,
      memo: data.memo || null,
    })
    .select()
    .single();

  if (error) {
    throw error;
  }

  return client;
};
