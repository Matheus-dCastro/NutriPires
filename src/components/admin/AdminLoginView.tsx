import { ArrowLeft, ShieldCheck, Sparkles } from 'lucide-react';
import { ADMIN_EMAIL, isSupabaseConfigured } from '../../lib/supabase';

interface AdminLoginViewProps {
  authError: string | null;
  onLoginGoogle: () => Promise<void>;
  onLoginDemo: () => void;
  onGoPublic: () => void;
}

export function AdminLoginView({
  authError,
  onLoginGoogle,
  onLoginDemo,
  onGoPublic,
}: AdminLoginViewProps) {
  return (
    <main className="container admin-shell" style={{ maxWidth: '580px' }}>
      <div className="admin-card">
        <div>
          <span className="pill" style={{ marginBottom: '0.6rem' }}>
            <ShieldCheck size={14} aria-hidden="true" />
            Acesso Restrito • Gmail Único
          </span>
          <h1 style={{ fontSize: '1.75rem' }}>Painel Administrativo</h1>
        </div>

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          Esta rota é privada e não possui links públicos no portfólio. O acesso é
          autenticado via <strong>Google (Gmail)</strong> pelo Supabase Auth (sessão em{' '}
          <code>sessionStorage</code>, sem tokens no <code>localStorage</code>) e protegido
          por <strong>RLS</strong> no banco de dados e Storage.
        </p>

        <div className="alert-box alert-info">
          {isSupabaseConfigured ? (
            <>
              <strong>Supabase conectado.</strong>{' '}
              {ADMIN_EMAIL
                ? `E-mail autorizado: ${ADMIN_EMAIL}.`
                : 'A validação final de e-mail será aplicada pelo RLS no Supabase.'}
            </>
          ) : (
            <>
              <strong>Modo Preview (sem .env.local):</strong> o projeto já está pronto para o
              Supabase. Você pode entrar em Modo Demo para testar a edição dinâmica agora.
            </>
          )}
        </div>

        {authError && <div className="alert-box alert-error">{authError}</div>}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => void onLoginGoogle()}
          >
            Entrar com Google (Gmail Único)
          </button>

          {!isSupabaseConfigured && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onLoginDemo}
            >
              <Sparkles size={16} aria-hidden="true" />
              Testar Painel CMS em Modo Demo
            </button>
          )}

          <button
            type="button"
            className="btn btn-ghost"
            onClick={onGoPublic}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Voltar ao Portfólio Público
          </button>
        </div>
      </div>
    </main>
  );
}
