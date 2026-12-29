import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim() ?? '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ?? '';

export const ADMIN_EMAIL = (import.meta.env.VITE_ADMIN_EMAIL?.trim() ?? '').toLowerCase();

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('SEU-PROJETO') &&
    !supabaseAnonKey.includes('sua-chave')
);

// Usa sessionStorage (e nunca localStorage) para tokens de autenticação OAuth,
// garantindo que nenhum dado sensível de sessão permaneça gravado no localStorage.
const authStorage =
  typeof window !== 'undefined' ? window.sessionStorage : undefined;

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        flowType: 'pkce',
        storage: authStorage,
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;
