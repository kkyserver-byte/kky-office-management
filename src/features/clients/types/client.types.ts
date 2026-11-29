import { Database } from '@/lib/supabase/database.types';

export type ClientType = Database['public']['Tables']['clients']['Row'];
