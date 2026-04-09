import { createClient } from '@supabase/supabase-js';
import { ENV } from './env';

if (!ENV.supabaseUrl || !ENV.supabaseAnonKey) {
  console.warn('Supabase credentials are not fully configured in environment variables.');
}

export const supabase = createClient(
  ENV.supabaseUrl,
  ENV.supabaseAnonKey
);

// Admin client for server-side operations that bypass RLS
export const supabaseAdmin = createClient(
  ENV.supabaseUrl,
  ENV.supabaseServiceRoleKey || ENV.supabaseAnonKey
);
