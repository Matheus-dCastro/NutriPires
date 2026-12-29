import { ADMIN_EMAIL, isSupabaseConfigured, supabase } from '../lib/supabase';
import type { AdminSession } from '../types/portfolio';

// Sessão de demonstração mantida exclusivamente em memória (nunca salva em localStorage).
let memoryDemoSession: AdminSession | null = null;

export function isEmailAuthorized(email?: string | null): boolean {
  if (!email) return false;
  if (!ADMIN_EMAIL) return true; // A trava definitiva permanece no RLS do Supabase.
  return email.trim().toLowerCase() === ADMIN_EMAIL;
}

export async function getCurrentAdminSession(): Promise<{
  session: AdminSession | null;
  error: string | null;
}> {
  if (!isSupabaseConfigured || !supabase) {
    return { session: memoryDemoSession, error: null };
  }

  const { data, error } = await supabase.auth.getSession();
  if (error) {
    return { session: null, error: error.message };
  }

  const user = data.session?.user;
  if (!user?.email) {
    return { session: null, error: null };
  }

  if (!isEmailAuthorized(user.email)) {
    await supabase.auth.signOut();
    return {
      session: null,
      error: `Acesso negado para ${user.email}. Este painel aceita apenas o Gmail autorizado da proprietária.`,
    };
  }

  return {
    session: {
      email: user.email,
      name:
        (user.user_metadata?.full_name as string | undefined) ||
        user.email.split('@')[0],
      avatarUrl: user.user_metadata?.avatar_url as string | undefined,
      mode: 'supabase',
    },
    error: null,
  };
}

export async function signInWithGoogle(): Promise<{ error: string | null }> {
  if (!isSupabaseConfigured || !supabase) {
    return {
      error:
        'Supabase ainda não configurado. Use o botão "Entrar em Modo Demo" abaixo ou preencha o arquivo .env.local.',
    };
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const redirectTo = `${window.location.origin}${normalizedBase}admin`;

  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo,
      queryParams: {
        prompt: 'select_account',
      },
    },
  });

  return { error: error ? error.message : null };
}

export function signInDemo(emailInput?: string): AdminSession {
  const email = (emailInput?.trim() || ADMIN_EMAIL || 'bruna.pires@gmail.com').toLowerCase();
  memoryDemoSession = {
    email,
    name: 'Bruna Pires (Modo Demo)',
    mode: 'demo',
  };
  return memoryDemoSession;
}

export async function signOutAdmin(): Promise<void> {
  memoryDemoSession = null;
  if (isSupabaseConfigured && supabase) {
    await supabase.auth.signOut();
  }
}

export function subscribeToAuthChanges(
  callback: (session: AdminSession | null, error: string | null) => void
): () => void {
  if (!isSupabaseConfigured || !supabase) {
    return () => undefined;
  }

  const client = supabase;
  const { data } = client.auth.onAuthStateChange(async (_event, supaSession) => {
    const user = supaSession?.user;
    if (!user?.email) {
      callback(null, null);
      return;
    }

    if (!isEmailAuthorized(user.email)) {
      await client.auth.signOut();
      callback(
        null,
        `Acesso negado para ${user.email}. Apenas o Gmail autorizado pode gerenciar este portfólio.`
      );
      return;
    }

    callback(
      {
        email: user.email,
        name:
          (user.user_metadata?.full_name as string | undefined) ||
          user.email.split('@')[0],
        avatarUrl: user.user_metadata?.avatar_url as string | undefined,
        mode: 'supabase',
      },
      null
    );
  });

  return () => data.subscription.unsubscribe();
}
