import { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Database,
  FileText,
  Image as ImageIcon,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import { isSupabaseConfigured } from '../../lib/supabase';
import {
  deleteStorageMedia,
  listStorageMedia,
  uploadMediaFile,
  type MediaAsset,
  type MediaFolder,
} from '../../services/storageService';
import {
  ArticlesAdminTab,
  GalleryAdminTab,
  TestimonialsAdminTab,
} from './ContentExtrasTabs';
import { InquiriesTab } from './InquiriesTab';
import type {
  AcademicItem,
  AcademicKind,
  AdminSession,
  ArticleItem,
  GalleryItem,
  InterestArea,
  InterestIcon,
  PortfolioData,
  PortfolioProject,
  ProjectCategory,
  ServiceOffering,
  SiteProfile,
  TestimonialItem,
} from '../../types/portfolio';

interface AdminPanelProps {
  session: AdminSession;
  data: PortfolioData;
  saving: boolean;
  error: string | null;
  onLogout: () => Promise<void>;
  onUpdateProfile: (profile: SiteProfile) => Promise<void>;
  onSaveService: (item: Omit<ServiceOffering, 'id'> & { id?: string }) => Promise<void>;
  onDeleteService: (id: string) => Promise<void>;
  onSaveAcademic: (item: Omit<AcademicItem, 'id'> & { id?: string }) => Promise<void>;
  onDeleteAcademic: (id: string) => Promise<void>;
  onSaveProject: (item: Omit<PortfolioProject, 'id'> & { id?: string }) => Promise<void>;
  onDeleteProject: (id: string) => Promise<void>;
  onSaveInterest: (item: Omit<InterestArea, 'id'> & { id?: string }) => Promise<void>;
  onDeleteInterest: (id: string) => Promise<void>;
  onSaveArticle: (item: Omit<ArticleItem, 'id'> & { id?: string }) => Promise<void>;
  onDeleteArticle: (id: string) => Promise<void>;
  onSaveGallery: (item: Omit<GalleryItem, 'id'> & { id?: string }) => Promise<void>;
  onDeleteGallery: (id: string) => Promise<void>;
  onSaveTestimonial: (item: Omit<TestimonialItem, 'id'> & { id?: string }) => Promise<void>;
  onDeleteTestimonial: (id: string) => Promise<void>;
  onResetDemo: () => void;
}

type AdminTab =
  | 'perfil'
  | 'servicos'
  | 'propostas'
  | 'projetos'
  | 'notas'
  | 'galeria'
  | 'depoimentos'
  | 'formacao'
  | 'areas'
  | 'midia';

export function AdminPanel({
  session,
  data,
  saving,
  error,
  onLogout,
  onUpdateProfile,
  onSaveService,
  onDeleteService,
  onSaveAcademic,
  onDeleteAcademic,
  onSaveProject,
  onDeleteProject,
  onSaveInterest,
  onDeleteInterest,
  onSaveArticle,
  onDeleteArticle,
  onSaveGallery,
  onDeleteGallery,
  onSaveTestimonial,
  onDeleteTestimonial,
  onResetDemo,
}: AdminPanelProps) {
  const [tab, setTab] = useState<AdminTab>('perfil');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  // Galeria do Supabase Storage
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>([]);
  const [loadingMedia, setLoadingMedia] = useState(false);

  // Estado do formulário de perfil
  const [profileForm, setProfileForm] = useState<SiteProfile>(data.profile);

  // Estado do formulário de projeto
  const [projectForm, setProjectForm] = useState<Omit<PortfolioProject, 'id'> & { id?: string }>({
    category: 'estagio',
    title: '',
    subtitle: '',
    institution: '',
    period: '',
    summary: '',
    details: '',
    tags: [],
    coverUrl: '',
    externalUrl: '',
    featured: false,
    sortOrder: data.projects.length + 1,
    isPublished: true,
  });
  const [projectTagsInput, setProjectTagsInput] = useState('');

  // Estado do formulário acadêmico
  const [academicForm, setAcademicForm] = useState<Omit<AcademicItem, 'id'> & { id?: string }>({
    kind: 'curso',
    title: '',
    institution: '',
    period: '',
    description: '',
    highlights: [],
    sortOrder: data.academicItems.length + 1,
    isPublished: true,
  });
  const [academicHighlightsInput, setAcademicHighlightsInput] = useState('');

  // Estado do formulário de áreas
  const [areaForm, setAreaForm] = useState<Omit<InterestArea, 'id'> & { id?: string }>({
    title: '',
    description: '',
    icon: 'leaf',
    sortOrder: data.interestAreas.length + 1,
    isPublished: true,
  });

  // Estado do formulário de serviços (Vitrine Profissional)
  const [serviceForm, setServiceForm] = useState<Omit<ServiceOffering, 'id'> & { id?: string }>({
    title: '',
    description: '',
    deliverable: '',
    ctaLabel: 'Solicitar proposta',
    sortOrder: data.services.length + 1,
    isPublished: true,
  });

  function showSavedToast(msg: string) {
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage(null), 3500);
  }

  const refreshMedia = useCallback(async () => {
    if (!isSupabaseConfigured) return;
    setLoadingMedia(true);
    try {
      const assets = await listStorageMedia();
      setMediaAssets(assets);
    } finally {
      setLoadingMedia(false);
    }
  }, []);

  useEffect(() => {
    if (tab === 'midia' && isSupabaseConfigured) {
      void refreshMedia();
    }
  }, [tab, refreshMedia]);

  async function handleFileUpload(
    file: File | undefined,
    folder: MediaFolder,
    fieldKey: string,
    onSuccess: (url: string) => void
  ) {
    if (!file) return;
    setUploadError(null);
    setUploadingField(fieldKey);
    try {
      const url = await uploadMediaFile(file, folder);
      onSuccess(url);
      showSavedToast(
        isSupabaseConfigured
          ? 'Arquivo enviado ao Supabase Storage! Lembre-se de salvar o formulário.'
          : 'Arquivo carregado em Modo Demo! Clique em Salvar para aplicar.'
      );
      if (isSupabaseConfigured) {
        void refreshMedia();
      }
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Falha no upload do arquivo.');
    } finally {
      setUploadingField(null);
    }
  }

  async function handleProfileSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onUpdateProfile(profileForm);
    showSavedToast('Perfil, foto e seções atualizados com sucesso!');
  }

  async function handleProjectSubmit(e: React.FormEvent) {
    e.preventDefault();
    const tags = projectTagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    await onSaveProject({ ...projectForm, tags });
    setProjectForm({
      category: 'estagio',
      title: '',
      subtitle: '',
      institution: '',
      period: '',
      summary: '',
      details: '',
      tags: [],
      coverUrl: '',
      externalUrl: '',
      featured: false,
      sortOrder: data.projects.length + 2,
      isPublished: true,
    });
    setProjectTagsInput('');
    showSavedToast('Projeto salvo com sucesso!');
  }

  async function handleAcademicSubmit(e: React.FormEvent) {
    e.preventDefault();
    const highlights = academicHighlightsInput
      .split(',')
      .map((h) => h.trim())
      .filter(Boolean);
    await onSaveAcademic({ ...academicForm, highlights });
    setAcademicForm({
      kind: 'curso',
      title: '',
      institution: '',
      period: '',
      description: '',
      highlights: [],
      sortOrder: data.academicItems.length + 2,
      isPublished: true,
    });
    setAcademicHighlightsInput('');
    showSavedToast('Item acadêmico salvo com sucesso!');
  }

  async function handleAreaSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSaveInterest(areaForm);
    setAreaForm({
      title: '',
      description: '',
      icon: 'leaf',
      sortOrder: data.interestAreas.length + 2,
      isPublished: true,
    });
    showSavedToast('Área de interesse salva com sucesso!');
  }

  async function handleServiceSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSaveService(serviceForm);
    setServiceForm({
      title: '',
      description: '',
      deliverable: '',
      ctaLabel: 'Solicitar proposta',
      sortOrder: data.services.length + 2,
      isPublished: true,
    });
    showSavedToast('Serviço da vitrine salvo com sucesso!');
  }

  // No Modo Demo, agregamos as mídias atualmente vinculadas ao perfil/projetos
  const demoAttachedMedia: MediaAsset[] = [
    ...(data.profile.avatarUrl
      ? [
          {
            name: 'Foto de Perfil Atual',
            path: 'demo/avatar',
            folder: 'avatars' as MediaFolder,
            publicUrl: data.profile.avatarUrl,
          },
        ]
      : []),
    ...data.projects
      .filter((p) => p.coverUrl)
      .map((p) => ({
        name: `Capa: ${p.title}`,
        path: `demo/${p.id}`,
        folder: 'projects' as MediaFolder,
        publicUrl: p.coverUrl,
      })),
  ];

  const displayedMedia = isSupabaseConfigured ? mediaAssets : demoAttachedMedia;

  return (
    <main className="container admin-shell">
      <div className="admin-topbar">
        <div>
          <span className="pill" style={{ marginBottom: '0.4rem' }}>
            <Database size={14} aria-hidden="true" />
            {session.mode === 'supabase'
              ? 'Supabase Conectado (DB + Storage)'
              : 'Modo Demo (LocalStorage)'}
          </span>
          <h1 style={{ fontSize: '1.65rem' }}>Painel CMS — NutriPires</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Logada como <strong>{session.email}</strong>
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          {session.mode === 'demo' && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                onResetDemo();
                showSavedToast('Dados de demonstração restaurados.');
              }}
            >
              <RotateCcw size={15} />
              Restaurar Demo
            </button>
          )}
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => void onLogout()}
          >
            <LogOut size={15} />
            Sair
          </button>
        </div>
      </div>

      {(error || uploadError) && (
        <div className="alert-box alert-error" style={{ marginBottom: '1rem' }}>
          {error || uploadError}
        </div>
      )}

      {statusMessage && (
        <div
          className="alert-box alert-info"
          style={{
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <CheckCircle2 size={17} />
          {statusMessage}
        </div>
      )}

      <div className="admin-tabs" role="tablist">
        {(
          [
            ['perfil', 'Perfil & CV'],
            ['propostas', 'Propostas'],
            ['servicos', `Serviços (${data.services.length})`],
            ['projetos', `Projetos (${data.projects.length})`],
            ['notas', `Notas (${data.articles.length})`],
            ['galeria', `Galeria (${data.gallery.length})`],
            ['depoimentos', `Depoimentos (${data.testimonials.length})`],
            ['formacao', `Formação (${data.academicItems.length})`],
            ['areas', `Áreas (${data.interestAreas.length})`],
            ['midia', 'Mídia'],
          ] as Array<[AdminTab, string]>
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            className={`filter-btn ${tab === key ? 'active' : ''}`}
            onClick={() => setTab(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'perfil' && (
        <form className="admin-card" onSubmit={handleProfileSubmit}>
          <h2>Identidade, Foto de Perfil e Seções</h2>

          <div className="upload-box">
            <div className="upload-thumb">
              {profileForm.avatarUrl ? (
                <img src={profileForm.avatarUrl} alt="Prévia da foto de perfil" />
              ) : (
                <ImageIcon size={28} />
              )}
            </div>

            <div className="upload-actions">
              <strong>Foto de Perfil (Supabase Storage → avatars/)</strong>
              <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                JPG, PNG, WebP ou AVIF até 5 MB. Funciona tanto em Modo Demo quanto no Supabase.
              </span>
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginTop: '0.25rem' }}>
                <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
                  <Upload size={15} />
                  {uploadingField === 'avatar' ? 'Enviando...' : 'Enviar Foto'}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    hidden
                    disabled={uploadingField === 'avatar'}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      void handleFileUpload(file, 'avatars', 'avatar', (url) =>
                        setProfileForm((prev) => ({ ...prev, avatarUrl: url }))
                      );
                      e.target.value = '';
                    }}
                  />
                </label>

                {profileForm.avatarUrl && (
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => setProfileForm({ ...profileForm, avatarUrl: '' })}
                  >
                    Remover Foto
                  </button>
                )}

                <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
                  <FileText size={15} />
                  {uploadingField === 'cvPdf' ? 'Enviando CV...' : 'Enviar Currículo (PDF)'}
                  <input
                    type="file"
                    accept="application/pdf"
                    hidden
                    disabled={uploadingField === 'cvPdf'}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      void handleFileUpload(file, 'materials', 'cvPdf', (url) =>
                        setProfileForm((prev) => ({ ...prev, cvUrl: url }))
                      );
                      e.target.value = '';
                    }}
                  />
                </label>

                {profileForm.cvUrl && (
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => setProfileForm({ ...profileForm, cvUrl: '' })}
                  >
                    Remover CV
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="form-grid">
            <div className="field">
              <label htmlFor="brandName">Nome da Marca</label>
              <input
                id="brandName"
                value={profileForm.brandName}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, brandName: e.target.value })
                }
                required
              />
            </div>

            <div className="field">
              <label htmlFor="fullName">Nome Completo</label>
              <input
                id="fullName"
                value={profileForm.fullName}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, fullName: e.target.value })
                }
                required
              />
            </div>

            <div className="field">
              <label htmlFor="academicBadge">Selo da Graduação (ex.: 7º Semestre)</label>
              <input
                id="academicBadge"
                value={profileForm.academicBadge}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, academicBadge: e.target.value })
                }
                required
              />
            </div>

            <div className="field">
              <label htmlFor="availabilityLabel">Status de Disponibilidade</label>
              <input
                id="availabilityLabel"
                value={profileForm.availabilityLabel}
                onChange={(e) =>
                  setProfileForm({
                    ...profileForm,
                    availabilityLabel: e.target.value,
                  })
                }
              />
            </div>

            <div className="field full">
              <label htmlFor="headline">
                Frase Principal (use *palavra* para destaque itálico editorial)
              </label>
              <input
                id="headline"
                value={profileForm.headline}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, headline: e.target.value })
                }
                required
              />
            </div>

            <div className="field">
              <label htmlFor="currSem">Semestre Atual / Total de Semestres</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                <input
                  id="currSem"
                  type="number"
                  min={1}
                  max={12}
                  value={profileForm.currentSemester}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      currentSemester: Number(e.target.value) || 1,
                    })
                  }
                />
                <input
                  aria-label="Total de semestres"
                  type="number"
                  min={1}
                  max={12}
                  value={profileForm.totalSemesters}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      totalSemesters: Number(e.target.value) || 8,
                    })
                  }
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="gradForecast">Previsão de Formatura</label>
              <input
                id="gradForecast"
                placeholder="Ex.: Dez/2026"
                value={profileForm.graduationForecast}
                onChange={(e) =>
                  setProfileForm({
                    ...profileForm,
                    graduationForecast: e.target.value,
                  })
                }
              />
            </div>

            <div className="field full">
              <label htmlFor="shortBio">Resumo Curto (Hero)</label>
              <textarea
                id="shortBio"
                value={profileForm.shortBio}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, shortBio: e.target.value })
                }
              />
            </div>

            <div className="field full">
              <label htmlFor="aboutText">Texto "Sobre Mim" (use Enter para parágrafos)</label>
              <textarea
                id="aboutText"
                value={profileForm.aboutText}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, aboutText: e.target.value })
                }
              />
            </div>

            <div className="field">
              <label htmlFor="university">Universidade</label>
              <input
                id="university"
                value={profileForm.university}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, university: e.target.value })
                }
              />
            </div>

            <div className="field">
              <label htmlFor="city">Cidade / UF</label>
              <input
                id="city"
                value={profileForm.city}
                onChange={(e) => setProfileForm({ ...profileForm, city: e.target.value })}
              />
            </div>

            <div className="field">
              <label htmlFor="avatarUrl">URL da Foto de Perfil (ou use o upload acima)</label>
              <input
                id="avatarUrl"
                placeholder="https://..."
                value={profileForm.avatarUrl}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, avatarUrl: e.target.value })
                }
              />
            </div>

            <div className="field">
              <label htmlFor="contactEmail">E-mail de Contato Público</label>
              <input
                id="contactEmail"
                type="email"
                value={profileForm.contactEmail}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, contactEmail: e.target.value })
                }
              />
            </div>

            <div className="field">
              <label htmlFor="instagramUrl">Instagram URL</label>
              <input
                id="instagramUrl"
                value={profileForm.instagramUrl}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, instagramUrl: e.target.value })
                }
              />
            </div>

            <div className="field">
              <label htmlFor="linkedinUrl">LinkedIn URL</label>
              <input
                id="linkedinUrl"
                value={profileForm.linkedinUrl}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, linkedinUrl: e.target.value })
                }
              />
            </div>

            <div className="field">
              <label htmlFor="lattesUrl">Currículo Lattes URL</label>
              <input
                id="lattesUrl"
                value={profileForm.lattesUrl}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, lattesUrl: e.target.value })
                }
              />
            </div>

            <div className="field">
              <label htmlFor="whatsappUrl">WhatsApp (URL wa.me ou apenas o número com DDD)</label>
              <input
                id="whatsappUrl"
                placeholder="Ex.: https://wa.me/5531999999999 ou 31999999999"
                value={profileForm.whatsappUrl}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, whatsappUrl: e.target.value })
                }
              />
            </div>

            <div className="field full">
              <label htmlFor="ethicalNotice">Nota Ética (Graduanda em Nutrição)</label>
              <textarea
                id="ethicalNotice"
                value={profileForm.ethicalNotice}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, ethicalNotice: e.target.value })
                }
              />
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1.2rem',
              paddingTop: '0.5rem',
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            {(
              [
                ['showAbout', 'Exibir seção Sobre'],
                ['showServices', 'Exibir Vitrine de Serviços'],
                ['showAcademic', 'Exibir seção Formação'],
                ['showProjects', 'Exibir seção Projetos'],
                ['showArticles', 'Exibir Notas Científicas'],
                ['showGallery', 'Exibir Galeria de Vivências'],
                ['showTestimonials', 'Exibir Depoimentos'],
                ['showContact', 'Exibir seção Contato'],
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="checkbox-row">
                <input
                  type="checkbox"
                  checked={profileForm.sectionsConfig[key]}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      sectionsConfig: {
                        ...profileForm.sectionsConfig,
                        [key]: e.target.checked,
                      },
                    })
                  }
                />
                {label}
              </label>
            ))}
          </div>

          <div>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              <Save size={16} />
              {saving ? 'Salvando...' : 'Salvar Alterações do Perfil'}
            </button>
          </div>
        </form>
      )}

      {tab === 'propostas' && <InquiriesTab onNotify={showSavedToast} />}

      {tab === 'notas' && (
        <ArticlesAdminTab
          items={data.articles}
          saving={saving}
          onSave={onSaveArticle}
          onDelete={onDeleteArticle}
          onNotify={showSavedToast}
        />
      )}

      {tab === 'galeria' && (
        <GalleryAdminTab
          items={data.gallery}
          saving={saving}
          uploadingField={uploadingField}
          onUploadFile={handleFileUpload}
          onSave={onSaveGallery}
          onDelete={onDeleteGallery}
          onNotify={showSavedToast}
        />
      )}

      {tab === 'depoimentos' && (
        <TestimonialsAdminTab
          items={data.testimonials}
          saving={saving}
          onSave={onSaveTestimonial}
          onDelete={onDeleteTestimonial}
          onNotify={showSavedToast}
        />
      )}

      {tab === 'servicos' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <form className="admin-card" onSubmit={handleServiceSubmit}>
            <h2>{serviceForm.id ? 'Editar Serviço da Vitrine' : 'Novo Serviço / Trabalho'}</h2>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="srvTitle">Título do Serviço</label>
                <input
                  id="srvTitle"
                  placeholder="Ex.: Oficinas de Educação Alimentar"
                  value={serviceForm.title}
                  onChange={(e) =>
                    setServiceForm({ ...serviceForm, title: e.target.value })
                  }
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="srvDeliv">Formato / Entregável</label>
                <input
                  id="srvDeliv"
                  placeholder="Ex.: Presencial ou Online"
                  value={serviceForm.deliverable}
                  onChange={(e) =>
                    setServiceForm({ ...serviceForm, deliverable: e.target.value })
                  }
                  required
                />
              </div>
              <div className="field full">
                <label htmlFor="srvDesc">Descrição</label>
                <textarea
                  id="srvDesc"
                  value={serviceForm.description}
                  onChange={(e) =>
                    setServiceForm({ ...serviceForm, description: e.target.value })
                  }
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="srvCta">Texto do Botão (CTA)</label>
                <input
                  id="srvCta"
                  value={serviceForm.ctaLabel}
                  onChange={(e) =>
                    setServiceForm({ ...serviceForm, ctaLabel: e.target.value })
                  }
                />
              </div>
            </div>
            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={serviceForm.isPublished}
                onChange={(e) =>
                  setServiceForm({ ...serviceForm, isPublished: e.target.checked })
                }
              />
              Publicado na vitrine profissional
            </label>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                <Plus size={16} />
                {serviceForm.id ? 'Atualizar Serviço' : 'Adicionar Serviço'}
              </button>
              {serviceForm.id && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() =>
                    setServiceForm({
                      title: '',
                      description: '',
                      deliverable: '',
                      ctaLabel: 'Solicitar proposta',
                      sortOrder: data.services.length + 1,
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
            <h3>Serviços Cadastrados</h3>
            <div className="admin-list">
              {data.services.map((srv) => (
                <div key={srv.id} className="admin-list-item">
                  <div>
                    <strong>{srv.title}</strong>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                      {srv.deliverable} {!srv.isPublished && '• [Rascunho]'}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setServiceForm(srv)}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => void onDeleteService(srv.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'projetos' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <form className="admin-card" onSubmit={handleProjectSubmit}>
            <h2>{projectForm.id ? 'Editar Projeto' : 'Novo Projeto / Estágio / Material'}</h2>

            <div className="upload-box">
              <div className="upload-thumb">
                {projectForm.coverUrl ? (
                  <img src={projectForm.coverUrl} alt="Capa do projeto" />
                ) : (
                  <ImageIcon size={26} />
                )}
              </div>
              <div className="upload-actions">
                <strong>Foto de Capa do Projeto (projects/) &amp; Material PDF (materials/)</strong>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Suba uma imagem de capa para destacar o card e, se quiser, anexe um PDF ou cartilha educativa.
                </span>
                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginTop: '0.25rem' }}>
                  <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
                    <Upload size={15} />
                    {uploadingField === 'projectCover' ? 'Enviando capa...' : 'Enviar Capa'}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      hidden
                      disabled={uploadingField === 'projectCover'}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        void handleFileUpload(file, 'projects', 'projectCover', (url) =>
                          setProjectForm((prev) => ({ ...prev, coverUrl: url }))
                        );
                        e.target.value = '';
                      }}
                    />
                  </label>

                  <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
                    <FileText size={15} />
                    {uploadingField === 'projectMaterial'
                      ? 'Enviando anexo...'
                      : 'Anexar PDF / Material'}
                    <input
                      type="file"
                      accept="application/pdf,image/jpeg,image/png,image/webp"
                      hidden
                      disabled={uploadingField === 'projectMaterial'}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        void handleFileUpload(file, 'materials', 'projectMaterial', (url) =>
                          setProjectForm((prev) => ({ ...prev, externalUrl: url }))
                        );
                        e.target.value = '';
                      }}
                    />
                  </label>

                  {projectForm.coverUrl && (
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => setProjectForm({ ...projectForm, coverUrl: '' })}
                    >
                      Remover Capa
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="form-grid">
              <div className="field">
                <label htmlFor="projCat">Categoria</label>
                <select
                  id="projCat"
                  value={projectForm.category}
                  onChange={(e) =>
                    setProjectForm({
                      ...projectForm,
                      category: e.target.value as ProjectCategory,
                    })
                  }
                >
                  <option value="estagio">Estágio</option>
                  <option value="pesquisa">Pesquisa</option>
                  <option value="extensao">Extensão</option>
                  <option value="material">Material Educativo</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="projPeriod">Período</label>
                <input
                  id="projPeriod"
                  placeholder="Ex.: 2025"
                  value={projectForm.period}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, period: e.target.value })
                  }
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="projTitle">Título</label>
                <input
                  id="projTitle"
                  value={projectForm.title}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, title: e.target.value })
                  }
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="projSub">Subtítulo</label>
                <input
                  id="projSub"
                  value={projectForm.subtitle}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, subtitle: e.target.value })
                  }
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="projInst">Instituição / Local</label>
                <input
                  id="projInst"
                  value={projectForm.institution}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, institution: e.target.value })
                  }
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="projTags">Tags (separadas por vírgula)</label>
                <input
                  id="projTags"
                  placeholder="Rotulagem, Extensão, ANVISA"
                  value={projectTagsInput}
                  onChange={(e) => setProjectTagsInput(e.target.value)}
                />
              </div>
              <div className="field full">
                <label htmlFor="projSummary">Resumo (exibido no card)</label>
                <textarea
                  id="projSummary"
                  value={projectForm.summary}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, summary: e.target.value })
                  }
                  required
                />
              </div>
              <div className="field full">
                <label htmlFor="projDetails">Detalhes Completos (exibido no modal)</label>
                <textarea
                  id="projDetails"
                  value={projectForm.details}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, details: e.target.value })
                  }
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="projCoverUrl">URL da Capa (preenchida no upload ou manual)</label>
                <input
                  id="projCoverUrl"
                  placeholder="https://..."
                  value={projectForm.coverUrl}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, coverUrl: e.target.value })
                  }
                />
              </div>
              <div className="field">
                <label htmlFor="projUrl">Link externo / PDF (preenchido no anexo ou manual)</label>
                <input
                  id="projUrl"
                  placeholder="https://..."
                  value={projectForm.externalUrl}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, externalUrl: e.target.value })
                  }
                />
              </div>
            </div>

            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={projectForm.isPublished}
                onChange={(e) =>
                  setProjectForm({ ...projectForm, isPublished: e.target.checked })
                }
              />
              Publicado no portfólio público
            </label>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                <Plus size={16} />
                {projectForm.id ? 'Atualizar Projeto' : 'Adicionar Projeto'}
              </button>
              {projectForm.id && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setProjectForm({
                      category: 'estagio',
                      title: '',
                      subtitle: '',
                      institution: '',
                      period: '',
                      summary: '',
                      details: '',
                      tags: [],
                      coverUrl: '',
                      externalUrl: '',
                      featured: false,
                      sortOrder: data.projects.length + 1,
                      isPublished: true,
                    });
                    setProjectTagsInput('');
                  }}
                >
                  Cancelar Edição
                </button>
              )}
            </div>
          </form>

          <div className="admin-card">
            <h3>Projetos Cadastrados</h3>
            <div className="admin-list">
              {data.projects.map((p) => (
                <div key={p.id} className="admin-list-item">
                  <div>
                    <strong>{p.title}</strong>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                      {p.category} • {p.institution} • {p.period}{' '}
                      {p.coverUrl && '• [Com Capa]'} {!p.isPublished && '• [Rascunho]'}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => {
                        setProjectForm(p);
                        setProjectTagsInput(p.tags.join(', '));
                      }}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => void onDeleteProject(p.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'formacao' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <form className="admin-card" onSubmit={handleAcademicSubmit}>
            <h2>{academicForm.id ? 'Editar Item Acadêmico' : 'Novo Marco Acadêmico'}</h2>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="acadKind">Tipo</label>
                <select
                  id="acadKind"
                  value={academicForm.kind}
                  onChange={(e) =>
                    setAcademicForm({
                      ...academicForm,
                      kind: e.target.value as AcademicKind,
                    })
                  }
                >
                  <option value="graduacao">Graduação</option>
                  <option value="iniciacao">Iniciação Científica</option>
                  <option value="monitoria">Monitoria</option>
                  <option value="curso">Curso Complementar</option>
                  <option value="evento">Evento / Congresso</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="acadPeriod">Período</label>
                <input
                  id="acadPeriod"
                  placeholder="Ex.: 2025 – Atual"
                  value={academicForm.period}
                  onChange={(e) =>
                    setAcademicForm({ ...academicForm, period: e.target.value })
                  }
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="acadTitle">Título</label>
                <input
                  id="acadTitle"
                  value={academicForm.title}
                  onChange={(e) =>
                    setAcademicForm({ ...academicForm, title: e.target.value })
                  }
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="acadInst">Instituição</label>
                <input
                  id="acadInst"
                  value={academicForm.institution}
                  onChange={(e) =>
                    setAcademicForm({ ...academicForm, institution: e.target.value })
                  }
                  required
                />
              </div>
              <div className="field full">
                <label htmlFor="acadDesc">Descrição</label>
                <textarea
                  id="acadDesc"
                  value={academicForm.description}
                  onChange={(e) =>
                    setAcademicForm({ ...academicForm, description: e.target.value })
                  }
                  required
                />
              </div>
              <div className="field full">
                <label htmlFor="acadHigh">Destaques (separados por vírgula)</label>
                <input
                  id="acadHigh"
                  placeholder="Bolsa PIBIC, Carga horária 40h"
                  value={academicHighlightsInput}
                  onChange={(e) => setAcademicHighlightsInput(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                <Plus size={16} />
                {academicForm.id ? 'Atualizar Item' : 'Adicionar Item'}
              </button>
              {academicForm.id && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setAcademicForm({
                      kind: 'curso',
                      title: '',
                      institution: '',
                      period: '',
                      description: '',
                      highlights: [],
                      sortOrder: data.academicItems.length + 1,
                      isPublished: true,
                    });
                    setAcademicHighlightsInput('');
                  }}
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>

          <div className="admin-card">
            <h3>Itens da Trajetória Acadêmica</h3>
            <div className="admin-list">
              {data.academicItems.map((item) => (
                <div key={item.id} className="admin-list-item">
                  <div>
                    <strong>{item.title}</strong>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                      {item.kind} • {item.institution} • {item.period}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => {
                        setAcademicForm(item);
                        setAcademicHighlightsInput(item.highlights.join(', '));
                      }}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => void onDeleteAcademic(item.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'areas' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <form className="admin-card" onSubmit={handleAreaSubmit}>
            <h2>{areaForm.id ? 'Editar Área de Interesse' : 'Nova Área de Interesse'}</h2>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="areaTitle">Título</label>
                <input
                  id="areaTitle"
                  value={areaForm.title}
                  onChange={(e) => setAreaForm({ ...areaForm, title: e.target.value })}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="areaIcon">Ícone</label>
                <select
                  id="areaIcon"
                  value={areaForm.icon}
                  onChange={(e) =>
                    setAreaForm({ ...areaForm, icon: e.target.value as InterestIcon })
                  }
                >
                  <option value="leaf">Folha (Natural / Comportamento)</option>
                  <option value="heart">Coração (Clínica / Cuidado)</option>
                  <option value="microscope">Microscópio (Pesquisa)</option>
                  <option value="users">Pessoas (Educação / Coletiva)</option>
                  <option value="apple">Maçã (Alimentos)</option>
                  <option value="sparkles">Destaque</option>
                </select>
              </div>
              <div className="field full">
                <label htmlFor="areaDesc">Descrição</label>
                <textarea
                  id="areaDesc"
                  value={areaForm.description}
                  onChange={(e) =>
                    setAreaForm({ ...areaForm, description: e.target.value })
                  }
                  required
                />
              </div>
            </div>
            <div>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                <Plus size={16} />
                {areaForm.id ? 'Atualizar Área' : 'Adicionar Área'}
              </button>
            </div>
          </form>

          <div className="admin-card">
            <h3>Áreas Cadastradas</h3>
            <div className="admin-list">
              {data.interestAreas.map((area) => (
                <div key={area.id} className="admin-list-item">
                  <div>
                    <strong>{area.title}</strong>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                      {area.description}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setAreaForm(area)}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => void onDeleteInterest(area.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'midia' && (
        <div className="admin-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <div>
              <h2>Biblioteca de Fotos &amp; Arquivos (Supabase Storage)</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Bucket <code>portfolio-media</code> com leitura pública e upload/exclusão protegidos por RLS para o Gmail único.
              </p>
            </div>
            {isSupabaseConfigured && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => void refreshMedia()}
                disabled={loadingMedia}
              >
                {loadingMedia ? 'Atualizando...' : 'Atualizar Lista'}
              </button>
            )}
          </div>

          {!isSupabaseConfigured && (
            <div className="alert-box alert-info">
              No <strong>Modo Demo</strong>, fotos enviadas em <strong>Perfil &amp; Foto</strong> ou{' '}
              <strong>Projetos</strong> aparecem aqui automaticamente e ficam salvas no navegador.
              Ao conectar o Supabase, esta aba lista e gerencia diretamente os arquivos do bucket{' '}
              <code>portfolio-media</code>.
            </div>
          )}

          {displayedMedia.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>
              Nenhuma foto ou arquivo enviado ainda. Envie sua foto de perfil ou a capa de um projeto nas abas anteriores.
            </p>
          ) : (
            <div className="media-grid">
              {displayedMedia.map((asset) => {
                const isPdf =
                  asset.name.toLowerCase().endsWith('.pdf') ||
                  asset.publicUrl.startsWith('data:application/pdf');
                return (
                  <article key={asset.path} className="media-card">
                    <div className="media-preview">
                      {isPdf ? (
                        <FileText size={32} />
                      ) : (
                        <img src={asset.publicUrl} alt={asset.name} loading="lazy" />
                      )}
                    </div>
                    <div className="media-meta">
                      <span className="pill pill-neutral" style={{ width: 'fit-content' }}>
                        {asset.folder}
                      </span>
                      <strong
                        style={{
                          fontSize: '0.86rem',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                        title={asset.name}
                      >
                        {asset.name}
                      </strong>
                      <div style={{ display: 'flex', gap: '0.45rem' }}>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={async () => {
                            await navigator.clipboard.writeText(asset.publicUrl);
                            showSavedToast('URL copiada para a área de transferência!');
                          }}
                        >
                          <Copy size={13} />
                          Copiar URL
                        </button>
                        {isSupabaseConfigured && (
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={async () => {
                              await deleteStorageMedia(asset.path);
                              await refreshMedia();
                              showSavedToast('Arquivo removido do Supabase Storage.');
                            }}
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}
    </main>
  );
}
