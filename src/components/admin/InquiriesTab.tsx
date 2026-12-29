import { useCallback, useEffect, useState } from 'react';
import { Check, Inbox, Trash2 } from 'lucide-react';
import {
  deleteContactInquiry,
  fetchContactInquiries,
  markInquiryRead,
} from '../../services/portfolioService';
import type { ContactInquiry } from '../../types/portfolio';

interface InquiriesTabProps {
  onNotify: (msg: string) => void;
}

export function InquiriesTab({ onNotify }: InquiriesTabProps) {
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await fetchContactInquiries();
      setInquiries(list);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar mensagens.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <div className="admin-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
        <Inbox size={20} />
        <h2>Propostas de Trabalho &amp; Contatos ({inquiries.length})</h2>
      </div>

      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        Mensagens enviadas pelo formulário público do portfólio. No Supabase, apenas o seu Gmail consegue visualizar esta caixa de entrada.
      </p>

      {error && <div className="alert-box alert-error">{error}</div>}

      {loading ? (
        <p style={{ color: 'var(--text-muted)' }}>Carregando propostas...</p>
      ) : inquiries.length === 0 ? (
        <p style={{ color: 'var(--text-muted)' }}>
          Nenhuma proposta ou mensagem recebida ainda.
        </p>
      ) : (
        <div className="admin-list">
          {inquiries.map((item) => (
            <div key={item.id} className="admin-list-item" style={{ alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', flex: 1 }}>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                  <strong>{item.senderName}</strong>
                  <span className={`pill ${item.isRead ? 'pill-neutral' : 'pill-accent'}`}>
                    {item.isRead ? 'Lida' : 'Nova'}
                  </span>
                </div>
                <span style={{ fontSize: '0.86rem', color: 'var(--brand-primary)', fontWeight: 600 }}>
                  {item.subject} • {item.senderContact}
                </span>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                  {item.message}
                </p>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={async () => {
                    await markInquiryRead(item.id, !item.isRead);
                    await load();
                    onNotify(
                      item.isRead ? 'Marcada como não lida.' : 'Marcada como lida.'
                    );
                  }}
                >
                  <Check size={14} />
                  {item.isRead ? 'Não lida' : 'Marcar lida'}
                </button>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={async () => {
                    await deleteContactInquiry(item.id);
                    await load();
                    onNotify('Mensagem excluída.');
                  }}
                  aria-label="Excluir mensagem"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
