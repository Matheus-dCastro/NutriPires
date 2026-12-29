import { useCallback, useEffect, useState } from 'react';
import { Plus, Search, ShieldCheck, Trash2, Users } from 'lucide-react';
import {
  deletePatient,
  fetchPatients,
  savePatient,
} from '../../services/portfolioService';
import type { PatientRecord, PatientStatus } from '../../types/portfolio';

interface PatientsTabProps {
  onNotify: (msg: string) => void;
}

const STATUS_LABELS: Record<PatientStatus, string> = {
  ativo: 'Ativo',
  acompanhamento: 'Em Acompanhamento',
  concluido: 'Concluído',
};

function calculateBmi(weightKg: number | null, heightCm: number | null): string | null {
  if (!weightKg || !heightCm || heightCm <= 0) return null;
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  return bmi.toFixed(1);
}

const EMPTY_FORM = {
  id: undefined as string | undefined,
  fullName: '',
  age: '',
  phone: '',
  email: '',
  goal: '',
  weightKg: '',
  heightCm: '',
  status: 'ativo' as PatientStatus,
  notes: '',
  nextFollowUp: '',
};

export function PatientsTab({ onNotify }: PatientsTabProps) {
  const [patients, setPatients] = useState<PatientRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<PatientStatus | 'todos'>('todos');
  const [form, setForm] = useState(EMPTY_FORM);

  const loadPatients = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await fetchPatients();
      setPatients(list);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar pacientes.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadPatients();
  }, [loadPatients]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await savePatient({
        id: form.id,
        fullName: form.fullName.trim(),
        age: form.age ? Number(form.age) : null,
        phone: form.phone.trim(),
        email: form.email.trim(),
        goal: form.goal.trim(),
        weightKg: form.weightKg ? Number(form.weightKg.replace(',', '.')) : null,
        heightCm: form.heightCm ? Number(form.heightCm.replace(',', '.')) : null,
        status: form.status,
        notes: form.notes.trim(),
        nextFollowUp: form.nextFollowUp,
      });
      setForm(EMPTY_FORM);
      await loadPatients();
      onNotify(
        form.id
          ? 'Ficha do paciente atualizada com sucesso!'
          : 'Paciente cadastrado com sucesso!'
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao salvar paciente.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    setSaving(true);
    setError(null);
    try {
      await deletePatient(id);
      await loadPatients();
      onNotify('Registro de paciente removido.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao remover paciente.');
    } finally {
      setSaving(false);
    }
  }

  const filtered = patients.filter((p) => {
    const matchesStatus = statusFilter === 'todos' || p.status === statusFilter;
    const term = search.trim().toLowerCase();
    const matchesSearch =
      !term ||
      p.fullName.toLowerCase().includes(term) ||
      p.goal.toLowerCase().includes(term) ||
      p.phone.toLowerCase().includes(term);
    return matchesStatus && matchesSearch;
  });

  const previewBmi = calculateBmi(
    form.weightKg ? Number(form.weightKg.replace(',', '.')) : null,
    form.heightCm ? Number(form.heightCm.replace(',', '.')) : null
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="alert-box alert-info" style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
        <ShieldCheck size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
        <div>
          <strong>Protótipo Local (não vai para o deploy):</strong> esta aba existe apenas em ambiente de desenvolvimento (<code>npm run dev</code>) como ideia inicial e é removida automaticamente no build de produção do GitHub Pages. Os dados de exemplo ficam somente na memória da aba e nunca são gravados no <code>localStorage</code>.
        </div>
      </div>

      {error && <div className="alert-box alert-error">{error}</div>}

      <form className="admin-card" onSubmit={handleSubmit}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <h2>{form.id ? 'Editar Ficha do Paciente' : 'Novo Paciente'}</h2>
          {previewBmi && (
            <span className="pill">IMC estimado: {previewBmi} kg/m²</span>
          )}
        </div>

        <div className="form-grid">
          <div className="field">
            <label htmlFor="patName">Nome Completo</label>
            <input
              id="patName"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="patStatus">Status do Acompanhamento</label>
            <select
              id="patStatus"
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value as PatientStatus })
              }
            >
              <option value="ativo">Ativo</option>
              <option value="acompanhamento">Em Acompanhamento</option>
              <option value="concluido">Concluído</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="patAge">Idade</label>
            <input
              id="patAge"
              type="number"
              min={0}
              max={120}
              placeholder="Ex.: 29"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="patPhone">Telefone / WhatsApp</label>
            <input
              id="patPhone"
              placeholder="(31) 99999-9999"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="patEmail">E-mail</label>
            <input
              id="patEmail"
              type="email"
              placeholder="paciente@email.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="patFollowUp">Próximo Retorno</label>
            <input
              id="patFollowUp"
              type="date"
              value={form.nextFollowUp}
              onChange={(e) => setForm({ ...form, nextFollowUp: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="patWeight">Peso (kg)</label>
            <input
              id="patWeight"
              inputMode="decimal"
              placeholder="Ex.: 68.5"
              value={form.weightKg}
              onChange={(e) => setForm({ ...form, weightKg: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="patHeight">Altura (cm)</label>
            <input
              id="patHeight"
              inputMode="decimal"
              placeholder="Ex.: 165"
              value={form.heightCm}
              onChange={(e) => setForm({ ...form, heightCm: e.target.value })}
            />
          </div>

          <div className="field full">
            <label htmlFor="patGoal">Objetivo / Demanda Principal</label>
            <input
              id="patGoal"
              placeholder="Ex.: Reeducação alimentar, organização de rotina, acompanhamento de estágio..."
              value={form.goal}
              onChange={(e) => setForm({ ...form, goal: e.target.value })}
              required
            />
          </div>

          <div className="field full">
            <label htmlFor="patNotes">Evolução / Observações Nutricionais</label>
            <textarea
              id="patNotes"
              placeholder="Histórico alimentar, alergias, preferências, metas combinadas..."
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            <Plus size={16} />
            {form.id ? 'Atualizar Paciente' : 'Cadastrar Paciente'}
          </button>
          {form.id && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setForm(EMPTY_FORM)}
            >
              Cancelar Edição
            </button>
          )}
        </div>
      </form>

      <div className="admin-card">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Users size={19} />
            <h3>Pacientes ({filtered.length})</h3>
          </div>

          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <Search
                size={15}
                style={{
                  position: 'absolute',
                  left: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              />
              <input
                type="search"
                placeholder="Buscar por nome ou objetivo..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  padding: '0.45rem 0.75rem 0.45rem 2rem',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid var(--border-strong)',
                  background: 'var(--bg-canvas)',
                  fontSize: '0.88rem',
                }}
              />
            </div>

            <select
              aria-label="Filtrar pacientes por status"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as PatientStatus | 'todos')
              }
              style={{
                padding: '0.45rem 0.8rem',
                borderRadius: 'var(--radius-pill)',
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-canvas)',
                fontSize: '0.88rem',
              }}
            >
              <option value="todos">Todos os status</option>
              <option value="ativo">Ativos</option>
              <option value="acompanhamento">Em Acompanhamento</option>
              <option value="concluido">Concluídos</option>
            </select>
          </div>
        </div>

        {loading ? (
          <p style={{ color: 'var(--text-muted)' }}>Carregando pacientes...</p>
        ) : filtered.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>
            Nenhum paciente encontrado para este filtro.
          </p>
        ) : (
          <div className="admin-list">
            {filtered.map((p) => {
              const bmi = calculateBmi(p.weightKg, p.heightCm);
              return (
                <div key={p.id} className="admin-list-item" style={{ alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', flex: 1 }}>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                      <strong>{p.fullName}</strong>
                      <span className="pill">{STATUS_LABELS[p.status]}</span>
                      {bmi && <span className="pill pill-neutral">IMC {bmi}</span>}
                    </div>
                    <div style={{ fontSize: '0.88rem', color: 'var(--brand-primary)', fontWeight: 600 }}>
                      {p.goal}
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                      {[
                        p.age ? `${p.age} anos` : null,
                        p.weightKg ? `${p.weightKg} kg` : null,
                        p.heightCm ? `${p.heightCm} cm` : null,
                        p.phone || null,
                        p.nextFollowUp ? `Retorno: ${p.nextFollowUp}` : null,
                      ]
                        .filter(Boolean)
                        .join(' • ')}
                    </div>
                    {p.notes && (
                      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                        {p.notes}
                      </p>
                    )}
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() =>
                        setForm({
                          id: p.id,
                          fullName: p.fullName,
                          age: p.age !== null ? String(p.age) : '',
                          phone: p.phone,
                          email: p.email,
                          goal: p.goal,
                          weightKg: p.weightKg !== null ? String(p.weightKg) : '',
                          heightCm: p.heightCm !== null ? String(p.heightCm) : '',
                          status: p.status,
                          notes: p.notes,
                          nextFollowUp: p.nextFollowUp,
                        })
                      }
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => void handleDelete(p.id)}
                      aria-label={`Remover ${p.fullName}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
