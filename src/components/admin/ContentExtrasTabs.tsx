import { useState } from 'react';
import { Image as ImageIcon, Plus, Trash2, Upload } from 'lucide-react';
import type { MediaFolder } from '../../services/storageService';
import type {
  ArticleItem,
  GalleryItem,
  TestimonialItem,
} from '../../types/portfolio';

interface ArticlesAdminTabProps {
  items: ArticleItem[];
  saving: boolean;
  onSave: (item: Omit<ArticleItem, 'id'> & { id?: string }) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onNotify: (msg: string) => void;
}

export function ArticlesAdminTab({
  items,
  saving,
  onSave,
  onDelete,
  onNotify,
}: ArticlesAdminTabProps) {
  const [form, setForm] = useState<Omit<ArticleItem, 'id'> & { id?: string }>({
    title: '',
    category: 'Evidências',
    readTime: '3 min',
    publishedLabel: '2026',
    summary: '',
    content: '',
    referencesText: '',
    sortOrder: items.length + 1,
    isPublished: true,
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSave(form);
    setForm({
      title: '',
      category: 'Evidências',
      readTime: '3 min',
      publishedLabel: '2026',
      summary: '',
      content: '',
      referencesText: '',
      sortOrder: items.length + 2,
      isPublished: true,
    });
    onNotify('Nota científica salva com sucesso!');
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <form className="admin-card" onSubmit={handleSubmit}>
        <h2>{form.id ? 'Editar Nota Científica' : 'Nova Nota Científica / Mini-Artigo'}</h2>
        <div className="form-grid">
          <div className="field full">
            <label htmlFor="artTitle">Título</label>
            <input
              id="artTitle"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="artCat">Categoria</label>
            <input
              id="artCat"
              placeholder="Ex.: Nutrição Clínica"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="artTime">Tempo de Leitura / Data</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <input
                id="artTime"
                placeholder="3 min"
                value={form.readTime}
                onChange={(e) => setForm({ ...form, readTime: e.target.value })}
              />
              <input
                aria-label="Mês e ano"
                placeholder="Dez 2026"
                value={form.publishedLabel}
                onChange={(e) => setForm({ ...form, publishedLabel: e.target.value })}
              />
            </div>
          </div>
          <div className="field full">
            <label htmlFor="artSummary">Resumo (exibido no card)</label>
            <textarea
              id="artSummary"
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              required
            />
          </div>
          <div className="field full">
            <label htmlFor="artContent">Conteúdo Completo (use Enter para parágrafos)</label>
            <textarea
              id="artContent"
              style={{ minHeight: '130px' }}
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              required
            />
          </div>
          <div className="field full">
            <label htmlFor="artRef">Referências Científicas</label>
            <input
              id="artRef"
              placeholder="Ex.: Guia Alimentar para a População Brasileira; RDC nº 429/2020"
              value={form.referencesText}
              onChange={(e) => setForm({ ...form, referencesText: e.target.value })}
            />
          </div>
        </div>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={form.isPublished}
            onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
          />
          Publicado no portfólio
        </label>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            <Plus size={16} />
            {form.id ? 'Atualizar Nota' : 'Publicar Nota'}
          </button>
          {form.id && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() =>
                setForm({
                  title: '',
                  category: 'Evidências',
                  readTime: '3 min',
                  publishedLabel: '2026',
                  summary: '',
                  content: '',
                  referencesText: '',
                  sortOrder: items.length + 1,
                  isPublished: true,
                })
              }
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="admin-card">
        <h3>Notas Cadastradas ({items.length})</h3>
        <div className="admin-list">
          {items.map((item) => (
            <div key={item.id} className="admin-list-item">
              <div>
                <strong>{item.title}</strong>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  {item.category} • {item.readTime} • {item.publishedLabel}{' '}
                  {!item.isPublished && '• [Rascunho]'}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setForm(item)}
                >
                  Editar
                </button>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => void onDelete(item.id)}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface GalleryAdminTabProps {
  items: GalleryItem[];
  saving: boolean;
  uploadingField: string | null;
  onUploadFile: (
    file: File | undefined,
    folder: MediaFolder,
    fieldKey: string,
    onSuccess: (url: string) => void
  ) => Promise<void>;
  onSave: (item: Omit<GalleryItem, 'id'> & { id?: string }) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onNotify: (msg: string) => void;
}

export function GalleryAdminTab({
  items,
  saving,
  uploadingField,
  onUploadFile,
  onSave,
  onDelete,
  onNotify,
}: GalleryAdminTabProps) {
  const [form, setForm] = useState<Omit<GalleryItem, 'id'> & { id?: string }>({
    title: '',
    caption: '',
    eventLabel: '',
    imageUrl: '',
    sortOrder: items.length + 1,
    isPublished: true,
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSave(form);
    setForm({
      title: '',
      caption: '',
      eventLabel: '',
      imageUrl: '',
      sortOrder: items.length + 2,
      isPublished: true,
    });
    onNotify('Registro da galeria salvo com sucesso!');
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <form className="admin-card" onSubmit={handleSubmit}>
        <h2>{form.id ? 'Editar Foto da Galeria' : 'Nova Foto / Vivência'}</h2>

        <div className="upload-box">
          <div className="upload-thumb">
            {form.imageUrl ? (
              <img src={form.imageUrl} alt="Prévia da foto" />
            ) : (
              <ImageIcon size={26} />
            )}
          </div>
          <div className="upload-actions">
            <strong>Foto do Evento, Congresso ou Oficina</strong>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
                <Upload size={15} />
                {uploadingField === 'galleryPhoto' ? 'Enviando...' : 'Enviar Foto'}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  hidden
                  disabled={uploadingField === 'galleryPhoto'}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    void onUploadFile(file, 'projects', 'galleryPhoto', (url) =>
                      setForm((prev) => ({ ...prev, imageUrl: url }))
                    );
                    e.target.value = '';
                  }}
                />
              </label>
              {form.imageUrl && (
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => setForm({ ...form, imageUrl: '' })}
                >
                  Remover Foto
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="form-grid">
          <div className="field">
            <label htmlFor="galTitle">Título</label>
            <input
              id="galTitle"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="galEvent">Evento / Ano</label>
            <input
              id="galEvent"
              placeholder="Ex.: Congresso Acadêmico • 2025"
              value={form.eventLabel}
              onChange={(e) => setForm({ ...form, eventLabel: e.target.value })}
              required
            />
          </div>
          <div className="field full">
            <label htmlFor="galCaption">Legenda</label>
            <textarea
              id="galCaption"
              value={form.caption}
              onChange={(e) => setForm({ ...form, caption: e.target.value })}
              required
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            <Plus size={16} />
            {form.id ? 'Atualizar Registro' : 'Adicionar à Galeria'}
          </button>
          {form.id && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() =>
                setForm({
                  title: '',
                  caption: '',
                  eventLabel: '',
                  imageUrl: '',
                  sortOrder: items.length + 1,
                  isPublished: true,
                })
              }
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="admin-card">
        <h3>Fotos na Galeria ({items.length})</h3>
        <div className="admin-list">
          {items.map((item) => (
            <div key={item.id} className="admin-list-item">
              <div>
                <strong>{item.title}</strong>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  {item.eventLabel} {item.imageUrl ? '• [Com foto]' : '• [Sem foto]'}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setForm(item)}
                >
                  Editar
                </button>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => void onDelete(item.id)}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface TestimonialsAdminTabProps {
  items: TestimonialItem[];
  saving: boolean;
  onSave: (item: Omit<TestimonialItem, 'id'> & { id?: string }) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onNotify: (msg: string) => void;
}

export function TestimonialsAdminTab({
  items,
  saving,
  onSave,
  onDelete,
  onNotify,
}: TestimonialsAdminTabProps) {
  const [form, setForm] = useState<Omit<TestimonialItem, 'id'> & { id?: string }>({
    authorName: '',
    authorRole: '',
    institution: '',
    quote: '',
    sortOrder: items.length + 1,
    isPublished: true,
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSave(form);
    setForm({
      authorName: '',
      authorRole: '',
      institution: '',
      quote: '',
      sortOrder: items.length + 2,
      isPublished: true,
    });
    onNotify('Recomendação salva com sucesso!');
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <form className="admin-card" onSubmit={handleSubmit}>
        <h2>{form.id ? 'Editar Recomendação' : 'Nova Recomendação / Depoimento'}</h2>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="testName">Nome da Pessoa</label>
            <input
              id="testName"
              placeholder="Ex.: Profa. Dra. Helena Vasconcelos"
              value={form.authorName}
              onChange={(e) => setForm({ ...form, authorName: e.target.value })}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="testRole">Cargo / Vínculo</label>
            <input
              id="testRole"
              placeholder="Ex.: Orientadora de Iniciação Científica"
              value={form.authorRole}
              onChange={(e) => setForm({ ...form, authorRole: e.target.value })}
              required
            />
          </div>
          <div className="field full">
            <label htmlFor="testInst">Instituição</label>
            <input
              id="testInst"
              value={form.institution}
              onChange={(e) => setForm({ ...form, institution: e.target.value })}
              required
            />
          </div>
          <div className="field full">
            <label htmlFor="testQuote">Depoimento</label>
            <textarea
              id="testQuote"
              value={form.quote}
              onChange={(e) => setForm({ ...form, quote: e.target.value })}
              required
            />
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            <Plus size={16} />
            {form.id ? 'Atualizar Depoimento' : 'Adicionar Depoimento'}
          </button>
          {form.id && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() =>
                setForm({
                  authorName: '',
                  authorRole: '',
                  institution: '',
                  quote: '',
                  sortOrder: items.length + 1,
                  isPublished: true,
                })
              }
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="admin-card">
        <h3>Recomendações Cadastradas ({items.length})</h3>
        <div className="admin-list">
          {items.map((item) => (
            <div key={item.id} className="admin-list-item">
              <div>
                <strong>{item.authorName}</strong>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  {item.authorRole} • {item.institution}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setForm(item)}
                >
                  Editar
                </button>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => void onDelete(item.id)}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
