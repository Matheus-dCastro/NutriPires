import {
  MOCK_INQUIRIES,
  MOCK_PATIENTS,
  MOCK_PORTFOLIO,
} from '../data/mockPortfolio';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type {
  AcademicItem,
  ArticleItem,
  ContactInquiry,
  GalleryItem,
  InterestArea,
  PatientRecord,
  PortfolioData,
  PortfolioProject,
  ServiceOffering,
  SiteProfile,
  TestimonialItem,
} from '../types/portfolio';

const DEMO_STORAGE_KEY = 'nutripires_portfolio_demo_v3';

// DADOS SENSÍVEIS (Pacientes e Propostas/Mensagens) NUNCA são gravados no localStorage.
// Em Modo Demo ficam exclusivamente em memória; em produção ficam protegidos por RLS no Supabase.
let memoryDemoPatients: PatientRecord[] = structuredClone(MOCK_PATIENTS);
let memoryDemoInquiries: ContactInquiry[] = structuredClone(MOCK_INQUIRIES);

function readDemoStore(): PortfolioData {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    if (!raw) return structuredClone(MOCK_PORTFOLIO);
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return {
      profile: {
        ...MOCK_PORTFOLIO.profile,
        ...parsed.profile,
        sectionsConfig: {
          ...MOCK_PORTFOLIO.profile.sectionsConfig,
          ...parsed.profile?.sectionsConfig,
        },
      },
      interestAreas: parsed.interestAreas ?? structuredClone(MOCK_PORTFOLIO.interestAreas),
      services: parsed.services ?? structuredClone(MOCK_PORTFOLIO.services),
      academicItems: parsed.academicItems ?? structuredClone(MOCK_PORTFOLIO.academicItems),
      projects: parsed.projects ?? structuredClone(MOCK_PORTFOLIO.projects),
      articles: parsed.articles ?? structuredClone(MOCK_PORTFOLIO.articles),
      gallery: parsed.gallery ?? structuredClone(MOCK_PORTFOLIO.gallery),
      testimonials: parsed.testimonials ?? structuredClone(MOCK_PORTFOLIO.testimonials),
    };
  } catch {
    return structuredClone(MOCK_PORTFOLIO);
  }
}

function writeDemoStore(data: PortfolioData): void {
  localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(data));
}

function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// ============================================================================
// Mappers Supabase (snake_case <-> camelCase)
// ============================================================================

interface ProfileRow {
  id: number;
  brand_name: string;
  full_name: string;
  academic_badge: string;
  headline: string;
  short_bio: string;
  about_text: string;
  university: string;
  city: string;
  availability_label: string;
  current_semester: number | null;
  total_semesters: number | null;
  graduation_forecast: string | null;
  avatar_url: string | null;
  cv_url: string | null;
  contact_email: string;
  whatsapp_url: string | null;
  instagram_url: string | null;
  linkedin_url: string | null;
  lattes_url: string | null;
  ethical_notice: string;
  sections_config: Partial<SiteProfile['sectionsConfig']>;
}

function mapProfileFromRow(row: ProfileRow): SiteProfile {
  return {
    id: row.id,
    brandName: row.brand_name,
    fullName: row.full_name,
    academicBadge: row.academic_badge,
    headline: row.headline,
    shortBio: row.short_bio,
    aboutText: row.about_text,
    university: row.university,
    city: row.city,
    availabilityLabel: row.availability_label,
    currentSemester: row.current_semester ?? 7,
    totalSemesters: row.total_semesters ?? 8,
    graduationForecast: row.graduation_forecast ?? 'Dez/2026',
    avatarUrl: row.avatar_url ?? '',
    cvUrl: row.cv_url ?? '',
    contactEmail: row.contact_email,
    whatsappUrl: row.whatsapp_url ?? '',
    instagramUrl: row.instagram_url ?? '',
    linkedinUrl: row.linkedin_url ?? '',
    lattesUrl: row.lattes_url ?? '',
    ethicalNotice: row.ethical_notice,
    sectionsConfig: {
      ...MOCK_PORTFOLIO.profile.sectionsConfig,
      ...row.sections_config,
    },
  };
}

function mapProfileToRow(profile: SiteProfile): ProfileRow {
  return {
    id: 1,
    brand_name: profile.brandName,
    full_name: profile.fullName,
    academic_badge: profile.academicBadge,
    headline: profile.headline,
    short_bio: profile.shortBio,
    about_text: profile.aboutText,
    university: profile.university,
    city: profile.city,
    availability_label: profile.availabilityLabel,
    current_semester: profile.currentSemester,
    total_semesters: profile.totalSemesters,
    graduation_forecast: profile.graduationForecast,
    avatar_url: profile.avatarUrl || null,
    cv_url: profile.cvUrl || null,
    contact_email: profile.contactEmail,
    whatsapp_url: profile.whatsappUrl || null,
    instagram_url: profile.instagramUrl || null,
    linkedin_url: profile.linkedinUrl || null,
    lattes_url: profile.lattesUrl || null,
    ethical_notice: profile.ethicalNotice,
    sections_config: profile.sectionsConfig,
  };
}

// ============================================================================
// Portfólio Público + CMS (Supabase em produção / Demo offline)
// ============================================================================

export async function fetchPortfolio(includeDrafts = false): Promise<PortfolioData> {
  if (!isSupabaseConfigured || !supabase) {
    const store = readDemoStore();
    if (includeDrafts) return store;
    return {
      profile: store.profile,
      interestAreas: store.interestAreas
        .filter((a) => a.isPublished)
        .sort((a, b) => a.sortOrder - b.sortOrder),
      services: store.services
        .filter((s) => s.isPublished)
        .sort((a, b) => a.sortOrder - b.sortOrder),
      academicItems: store.academicItems
        .filter((a) => a.isPublished)
        .sort((a, b) => a.sortOrder - b.sortOrder),
      projects: store.projects
        .filter((p) => p.isPublished)
        .sort((a, b) => a.sortOrder - b.sortOrder),
      articles: store.articles
        .filter((a) => a.isPublished)
        .sort((a, b) => a.sortOrder - b.sortOrder),
      gallery: store.gallery
        .filter((g) => g.isPublished)
        .sort((a, b) => a.sortOrder - b.sortOrder),
      testimonials: store.testimonials
        .filter((t) => t.isPublished)
        .sort((a, b) => a.sortOrder - b.sortOrder),
    };
  }

  const [
    profileRes,
    areasRes,
    servicesRes,
    academicRes,
    projectsRes,
    articlesRes,
    galleryRes,
    testimonialsRes,
  ] = await Promise.all([
    supabase.from('site_profile').select('*').eq('id', 1).maybeSingle(),
    supabase.from('interest_areas').select('*').order('sort_order', { ascending: true }),
    supabase.from('service_offerings').select('*').order('sort_order', { ascending: true }),
    supabase.from('academic_items').select('*').order('sort_order', { ascending: true }),
    supabase.from('portfolio_projects').select('*').order('sort_order', { ascending: true }),
    supabase.from('articles').select('*').order('sort_order', { ascending: true }),
    supabase.from('gallery_items').select('*').order('sort_order', { ascending: true }),
    supabase.from('testimonials').select('*').order('sort_order', { ascending: true }),
  ]);

  if (profileRes.error) throw new Error(profileRes.error.message);
  if (areasRes.error) throw new Error(areasRes.error.message);
  if (servicesRes.error) throw new Error(servicesRes.error.message);
  if (academicRes.error) throw new Error(academicRes.error.message);
  if (projectsRes.error) throw new Error(projectsRes.error.message);
  if (articlesRes.error) throw new Error(articlesRes.error.message);
  if (galleryRes.error) throw new Error(galleryRes.error.message);
  if (testimonialsRes.error) throw new Error(testimonialsRes.error.message);

  const profile = profileRes.data
    ? mapProfileFromRow(profileRes.data as ProfileRow)
    : MOCK_PORTFOLIO.profile;

  const interestAreas: InterestArea[] = (areasRes.data ?? []).map((r) => ({
    id: r.id,
    title: r.title,
    description: r.description,
    icon: r.icon,
    sortOrder: r.sort_order,
    isPublished: r.is_published,
  }));

  const services: ServiceOffering[] = (servicesRes.data ?? []).map((r) => ({
    id: r.id,
    title: r.title,
    description: r.description,
    deliverable: r.deliverable,
    ctaLabel: r.cta_label,
    sortOrder: r.sort_order,
    isPublished: r.is_published,
  }));

  const academicItems: AcademicItem[] = (academicRes.data ?? []).map((r) => ({
    id: r.id,
    kind: r.kind,
    title: r.title,
    institution: r.institution,
    period: r.period,
    description: r.description,
    highlights: r.highlights ?? [],
    sortOrder: r.sort_order,
    isPublished: r.is_published,
  }));

  const projects: PortfolioProject[] = (projectsRes.data ?? []).map((r) => ({
    id: r.id,
    category: r.category,
    title: r.title,
    subtitle: r.subtitle,
    institution: r.institution,
    period: r.period,
    summary: r.summary,
    details: r.details,
    tags: r.tags ?? [],
    coverUrl: r.cover_url ?? '',
    externalUrl: r.external_url ?? '',
    featured: r.featured,
    sortOrder: r.sort_order,
    isPublished: r.is_published,
  }));

  const articles: ArticleItem[] = (articlesRes.data ?? []).map((r) => ({
    id: r.id,
    title: r.title,
    category: r.category,
    readTime: r.read_time,
    summary: r.summary,
    content: r.content,
    referencesText: r.references_text ?? '',
    publishedLabel: r.published_label,
    sortOrder: r.sort_order,
    isPublished: r.is_published,
  }));

  const gallery: GalleryItem[] = (galleryRes.data ?? []).map((r) => ({
    id: r.id,
    title: r.title,
    caption: r.caption,
    eventLabel: r.event_label,
    imageUrl: r.image_url ?? '',
    sortOrder: r.sort_order,
    isPublished: r.is_published,
  }));

  const testimonials: TestimonialItem[] = (testimonialsRes.data ?? []).map((r) => ({
    id: r.id,
    authorName: r.author_name,
    authorRole: r.author_role,
    institution: r.institution,
    quote: r.quote,
    sortOrder: r.sort_order,
    isPublished: r.is_published,
  }));

  return {
    profile,
    interestAreas: includeDrafts
      ? interestAreas
      : interestAreas.filter((a) => a.isPublished),
    services: includeDrafts ? services : services.filter((s) => s.isPublished),
    academicItems: includeDrafts
      ? academicItems
      : academicItems.filter((a) => a.isPublished),
    projects: includeDrafts ? projects : projects.filter((p) => p.isPublished),
    articles: includeDrafts ? articles : articles.filter((a) => a.isPublished),
    gallery: includeDrafts ? gallery : gallery.filter((g) => g.isPublished),
    testimonials: includeDrafts
      ? testimonials
      : testimonials.filter((t) => t.isPublished),
  };
}

export async function updateProfile(profile: SiteProfile): Promise<SiteProfile> {
  if (!isSupabaseConfigured || !supabase) {
    const store = readDemoStore();
    store.profile = { ...profile, id: 1 };
    writeDemoStore(store);
    return store.profile;
  }

  const { data, error } = await supabase
    .from('site_profile')
    .upsert(mapProfileToRow(profile))
    .select()
    .single();

  if (error) throw new Error(error.message);
  return mapProfileFromRow(data as ProfileRow);
}

export async function saveServiceOffering(
  item: Omit<ServiceOffering, 'id'> & { id?: string }
): Promise<ServiceOffering> {
  if (!isSupabaseConfigured || !supabase) {
    const store = readDemoStore();
    const id = item.id || generateId('srv');
    const saved: ServiceOffering = { ...item, id };
    const idx = store.services.findIndex((s) => s.id === id);
    if (idx >= 0) store.services[idx] = saved;
    else store.services.push(saved);
    writeDemoStore(store);
    return saved;
  }

  const payload = {
    ...(item.id ? { id: item.id } : {}),
    title: item.title,
    description: item.description,
    deliverable: item.deliverable,
    cta_label: item.ctaLabel,
    sort_order: item.sortOrder,
    is_published: item.isPublished,
  };

  const { data, error } = await supabase
    .from('service_offerings')
    .upsert(payload)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return {
    id: data.id,
    title: data.title,
    description: data.description,
    deliverable: data.deliverable,
    ctaLabel: data.cta_label,
    sortOrder: data.sort_order,
    isPublished: data.is_published,
  };
}

export async function deleteServiceOffering(id: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    const store = readDemoStore();
    store.services = store.services.filter((s) => s.id !== id);
    writeDemoStore(store);
    return;
  }

  const { error } = await supabase.from('service_offerings').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function saveAcademicItem(
  item: Omit<AcademicItem, 'id'> & { id?: string }
): Promise<AcademicItem> {
  if (!isSupabaseConfigured || !supabase) {
    const store = readDemoStore();
    const id = item.id || generateId('acad');
    const saved: AcademicItem = { ...item, id };
    const idx = store.academicItems.findIndex((i) => i.id === id);
    if (idx >= 0) store.academicItems[idx] = saved;
    else store.academicItems.push(saved);
    writeDemoStore(store);
    return saved;
  }

  const payload = {
    ...(item.id ? { id: item.id } : {}),
    kind: item.kind,
    title: item.title,
    institution: item.institution,
    period: item.period,
    description: item.description,
    highlights: item.highlights,
    sort_order: item.sortOrder,
    is_published: item.isPublished,
  };

  const { data, error } = await supabase
    .from('academic_items')
    .upsert(payload)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return {
    id: data.id,
    kind: data.kind,
    title: data.title,
    institution: data.institution,
    period: data.period,
    description: data.description,
    highlights: data.highlights ?? [],
    sortOrder: data.sort_order,
    isPublished: data.is_published,
  };
}

export async function deleteAcademicItem(id: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    const store = readDemoStore();
    store.academicItems = store.academicItems.filter((i) => i.id !== id);
    writeDemoStore(store);
    return;
  }

  const { error } = await supabase.from('academic_items').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function saveProject(
  item: Omit<PortfolioProject, 'id'> & { id?: string }
): Promise<PortfolioProject> {
  if (!isSupabaseConfigured || !supabase) {
    const store = readDemoStore();
    const id = item.id || generateId('proj');
    const saved: PortfolioProject = { ...item, id };
    const idx = store.projects.findIndex((p) => p.id === id);
    if (idx >= 0) store.projects[idx] = saved;
    else store.projects.push(saved);
    writeDemoStore(store);
    return saved;
  }

  const payload = {
    ...(item.id ? { id: item.id } : {}),
    category: item.category,
    title: item.title,
    subtitle: item.subtitle,
    institution: item.institution,
    period: item.period,
    summary: item.summary,
    details: item.details,
    tags: item.tags,
    cover_url: item.coverUrl || null,
    external_url: item.externalUrl || null,
    featured: item.featured,
    sort_order: item.sortOrder,
    is_published: item.isPublished,
  };

  const { data, error } = await supabase
    .from('portfolio_projects')
    .upsert(payload)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return {
    id: data.id,
    category: data.category,
    title: data.title,
    subtitle: data.subtitle,
    institution: data.institution,
    period: data.period,
    summary: data.summary,
    details: data.details,
    tags: data.tags ?? [],
    coverUrl: data.cover_url ?? '',
    externalUrl: data.external_url ?? '',
    featured: data.featured,
    sortOrder: data.sort_order,
    isPublished: data.is_published,
  };
}

export async function deleteProject(id: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    const store = readDemoStore();
    store.projects = store.projects.filter((p) => p.id !== id);
    writeDemoStore(store);
    return;
  }

  const { error } = await supabase.from('portfolio_projects').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function saveInterestArea(
  item: Omit<InterestArea, 'id'> & { id?: string }
): Promise<InterestArea> {
  if (!isSupabaseConfigured || !supabase) {
    const store = readDemoStore();
    const id = item.id || generateId('area');
    const saved: InterestArea = { ...item, id };
    const idx = store.interestAreas.findIndex((a) => a.id === id);
    if (idx >= 0) store.interestAreas[idx] = saved;
    else store.interestAreas.push(saved);
    writeDemoStore(store);
    return saved;
  }

  const payload = {
    ...(item.id ? { id: item.id } : {}),
    title: item.title,
    description: item.description,
    icon: item.icon,
    sort_order: item.sortOrder,
    is_published: item.isPublished,
  };

  const { data, error } = await supabase
    .from('interest_areas')
    .upsert(payload)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return {
    id: data.id,
    title: data.title,
    description: data.description,
    icon: data.icon,
    sortOrder: data.sort_order,
    isPublished: data.is_published,
  };
}

export async function deleteInterestArea(id: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    const store = readDemoStore();
    store.interestAreas = store.interestAreas.filter((a) => a.id !== id);
    writeDemoStore(store);
    return;
  }

  const { error } = await supabase.from('interest_areas').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function saveArticle(
  item: Omit<ArticleItem, 'id'> & { id?: string }
): Promise<ArticleItem> {
  if (!isSupabaseConfigured || !supabase) {
    const store = readDemoStore();
    const id = item.id || generateId('art');
    const saved: ArticleItem = { ...item, id };
    const idx = store.articles.findIndex((a) => a.id === id);
    if (idx >= 0) store.articles[idx] = saved;
    else store.articles.push(saved);
    writeDemoStore(store);
    return saved;
  }

  const payload = {
    ...(item.id ? { id: item.id } : {}),
    title: item.title,
    category: item.category,
    read_time: item.readTime,
    summary: item.summary,
    content: item.content,
    references_text: item.referencesText,
    published_label: item.publishedLabel,
    sort_order: item.sortOrder,
    is_published: item.isPublished,
  };

  const { data, error } = await supabase
    .from('articles')
    .upsert(payload)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return {
    id: data.id,
    title: data.title,
    category: data.category,
    readTime: data.read_time,
    summary: data.summary,
    content: data.content,
    referencesText: data.references_text ?? '',
    publishedLabel: data.published_label,
    sortOrder: data.sort_order,
    isPublished: data.is_published,
  };
}

export async function deleteArticle(id: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    const store = readDemoStore();
    store.articles = store.articles.filter((a) => a.id !== id);
    writeDemoStore(store);
    return;
  }
  const { error } = await supabase.from('articles').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function saveGalleryItem(
  item: Omit<GalleryItem, 'id'> & { id?: string }
): Promise<GalleryItem> {
  if (!isSupabaseConfigured || !supabase) {
    const store = readDemoStore();
    const id = item.id || generateId('gal');
    const saved: GalleryItem = { ...item, id };
    const idx = store.gallery.findIndex((g) => g.id === id);
    if (idx >= 0) store.gallery[idx] = saved;
    else store.gallery.push(saved);
    writeDemoStore(store);
    return saved;
  }

  const payload = {
    ...(item.id ? { id: item.id } : {}),
    title: item.title,
    caption: item.caption,
    event_label: item.eventLabel,
    image_url: item.imageUrl || null,
    sort_order: item.sortOrder,
    is_published: item.isPublished,
  };

  const { data, error } = await supabase
    .from('gallery_items')
    .upsert(payload)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return {
    id: data.id,
    title: data.title,
    caption: data.caption,
    eventLabel: data.event_label,
    imageUrl: data.image_url ?? '',
    sortOrder: data.sort_order,
    isPublished: data.is_published,
  };
}

export async function deleteGalleryItem(id: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    const store = readDemoStore();
    store.gallery = store.gallery.filter((g) => g.id !== id);
    writeDemoStore(store);
    return;
  }
  const { error } = await supabase.from('gallery_items').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function saveTestimonial(
  item: Omit<TestimonialItem, 'id'> & { id?: string }
): Promise<TestimonialItem> {
  if (!isSupabaseConfigured || !supabase) {
    const store = readDemoStore();
    const id = item.id || generateId('test');
    const saved: TestimonialItem = { ...item, id };
    const idx = store.testimonials.findIndex((t) => t.id === id);
    if (idx >= 0) store.testimonials[idx] = saved;
    else store.testimonials.push(saved);
    writeDemoStore(store);
    return saved;
  }

  const payload = {
    ...(item.id ? { id: item.id } : {}),
    author_name: item.authorName,
    author_role: item.authorRole,
    institution: item.institution,
    quote: item.quote,
    sort_order: item.sortOrder,
    is_published: item.isPublished,
  };

  const { data, error } = await supabase
    .from('testimonials')
    .upsert(payload)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return {
    id: data.id,
    authorName: data.author_name,
    authorRole: data.author_role,
    institution: data.institution,
    quote: data.quote,
    sortOrder: data.sort_order,
    isPublished: data.is_published,
  };
}

export async function deleteTestimonial(id: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    const store = readDemoStore();
    store.testimonials = store.testimonials.filter((t) => t.id !== id);
    writeDemoStore(store);
    return;
  }
  const { error } = await supabase.from('testimonials').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

// ============================================================================
// Propostas de Trabalho & Contato (Envio público; leitura apenas Admin)
// ============================================================================

export async function submitContactInquiry(input: {
  senderName: string;
  senderContact: string;
  subject: string;
  message: string;
}): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    memoryDemoInquiries = [
      {
        id: generateId('inq'),
        ...input,
        isRead: false,
        createdAt: new Date().toISOString(),
      },
      ...memoryDemoInquiries,
    ];
    return;
  }

  const { error } = await supabase.from('contact_inquiries').insert({
    sender_name: input.senderName,
    sender_contact: input.senderContact,
    subject: input.subject,
    message: input.message,
  });

  if (error) throw new Error(error.message);
}

export async function fetchContactInquiries(): Promise<ContactInquiry[]> {
  if (!isSupabaseConfigured || !supabase) {
    return [...memoryDemoInquiries];
  }

  const { data, error } = await supabase
    .from('contact_inquiries')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []).map((r) => ({
    id: r.id,
    senderName: r.sender_name,
    senderContact: r.sender_contact,
    subject: r.subject,
    message: r.message,
    isRead: r.is_read,
    createdAt: r.created_at,
  }));
}

export async function markInquiryRead(id: string, isRead: boolean): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    memoryDemoInquiries = memoryDemoInquiries.map((inq) =>
      inq.id === id ? { ...inq, isRead } : inq
    );
    return;
  }

  const { error } = await supabase
    .from('contact_inquiries')
    .update({ is_read: isRead })
    .eq('id', id);
  if (error) throw new Error(error.message);
}

export async function deleteContactInquiry(id: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    memoryDemoInquiries = memoryDemoInquiries.filter((inq) => inq.id !== id);
    return;
  }

  const { error } = await supabase.from('contact_inquiries').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

// ============================================================================
// Gestão de Pacientes (100% Privado — RLS Admin-only / Somente memória no Demo)
// ============================================================================

export async function fetchPatients(): Promise<PatientRecord[]> {
  if (!isSupabaseConfigured || !supabase) {
    return [...memoryDemoPatients];
  }

  const { data, error } = await supabase
    .from('patients')
    .select('*')
    .order('updated_at', { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []).map((r) => ({
    id: r.id,
    fullName: r.full_name,
    age: r.age,
    phone: r.phone ?? '',
    email: r.email ?? '',
    goal: r.goal,
    weightKg: r.weight_kg !== null ? Number(r.weight_kg) : null,
    heightCm: r.height_cm !== null ? Number(r.height_cm) : null,
    status: r.status,
    notes: r.notes ?? '',
    nextFollowUp: r.next_follow_up ?? '',
    updatedAt: r.updated_at,
  }));
}

export async function savePatient(
  patient: Omit<PatientRecord, 'id' | 'updatedAt'> & { id?: string }
): Promise<PatientRecord> {
  const now = new Date().toISOString();

  if (!isSupabaseConfigured || !supabase) {
    const id = patient.id || generateId('pat');
    const saved: PatientRecord = { ...patient, id, updatedAt: now };
    const idx = memoryDemoPatients.findIndex((p) => p.id === id);
    if (idx >= 0) memoryDemoPatients[idx] = saved;
    else memoryDemoPatients = [saved, ...memoryDemoPatients];
    return saved;
  }

  const payload = {
    ...(patient.id ? { id: patient.id } : {}),
    full_name: patient.fullName,
    age: patient.age,
    phone: patient.phone || null,
    email: patient.email || null,
    goal: patient.goal,
    weight_kg: patient.weightKg,
    height_cm: patient.heightCm,
    status: patient.status,
    notes: patient.notes,
    next_follow_up: patient.nextFollowUp || null,
    updated_at: now,
  };

  const { data, error } = await supabase
    .from('patients')
    .upsert(payload)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return {
    id: data.id,
    fullName: data.full_name,
    age: data.age,
    phone: data.phone ?? '',
    email: data.email ?? '',
    goal: data.goal,
    weightKg: data.weight_kg !== null ? Number(data.weight_kg) : null,
    heightCm: data.height_cm !== null ? Number(data.height_cm) : null,
    status: data.status,
    notes: data.notes ?? '',
    nextFollowUp: data.next_follow_up ?? '',
    updatedAt: data.updated_at,
  };
}

export async function deletePatient(id: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    memoryDemoPatients = memoryDemoPatients.filter((p) => p.id !== id);
    return;
  }

  const { error } = await supabase.from('patients').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export function resetDemoData(): PortfolioData {
  const fresh = structuredClone(MOCK_PORTFOLIO);
  writeDemoStore(fresh);
  memoryDemoPatients = structuredClone(MOCK_PATIENTS);
  memoryDemoInquiries = structuredClone(MOCK_INQUIRIES);
  return fresh;
}
