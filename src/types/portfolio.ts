export interface SectionsConfig {
  showAbout: boolean;
  showServices: boolean;
  showAcademic: boolean;
  showProjects: boolean;
  showArticles: boolean;
  showGallery: boolean;
  showTestimonials: boolean;
  showContact: boolean;
}

export interface SiteProfile {
  id: number;
  brandName: string;
  fullName: string;
  academicBadge: string;
  headline: string;
  shortBio: string;
  aboutText: string;
  university: string;
  city: string;
  availabilityLabel: string;
  currentSemester: number;
  totalSemesters: number;
  graduationForecast: string;
  avatarUrl: string;
  cvUrl: string;
  contactEmail: string;
  whatsappUrl: string;
  instagramUrl: string;
  linkedinUrl: string;
  lattesUrl: string;
  ethicalNotice: string;
  sectionsConfig: SectionsConfig;
}

export type InterestIcon =
  | 'leaf'
  | 'heart'
  | 'microscope'
  | 'apple'
  | 'users'
  | 'sparkles';

export interface InterestArea {
  id: string;
  title: string;
  description: string;
  icon: InterestIcon;
  sortOrder: number;
  isPublished: boolean;
}

export type AcademicKind =
  | 'graduacao'
  | 'iniciacao'
  | 'monitoria'
  | 'curso'
  | 'evento';

export interface AcademicItem {
  id: string;
  kind: AcademicKind;
  title: string;
  institution: string;
  period: string;
  description: string;
  highlights: string[];
  sortOrder: number;
  isPublished: boolean;
}

export type ProjectCategory = 'estagio' | 'pesquisa' | 'extensao' | 'material';

export interface PortfolioProject {
  id: string;
  category: ProjectCategory;
  title: string;
  subtitle: string;
  institution: string;
  period: string;
  summary: string;
  details: string;
  tags: string[];
  coverUrl: string;
  externalUrl: string;
  featured: boolean;
  sortOrder: number;
  isPublished: boolean;
}

export interface ServiceOffering {
  id: string;
  title: string;
  description: string;
  deliverable: string;
  ctaLabel: string;
  sortOrder: number;
  isPublished: boolean;
}

export interface TestimonialItem {
  id: string;
  authorName: string;
  authorRole: string;
  institution: string;
  quote: string;
  sortOrder: number;
  isPublished: boolean;
}

export interface ArticleItem {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  content: string;
  referencesText: string;
  publishedLabel: string;
  sortOrder: number;
  isPublished: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  eventLabel: string;
  imageUrl: string;
  sortOrder: number;
  isPublished: boolean;
}

export interface ContactInquiry {
  id: string;
  senderName: string;
  senderContact: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export type PatientStatus = 'ativo' | 'acompanhamento' | 'concluido';

export interface PatientRecord {
  id: string;
  fullName: string;
  age: number | null;
  phone: string;
  email: string;
  goal: string;
  weightKg: number | null;
  heightCm: number | null;
  status: PatientStatus;
  notes: string;
  nextFollowUp: string;
  updatedAt: string;
}

export interface PortfolioData {
  profile: SiteProfile;
  interestAreas: InterestArea[];
  services: ServiceOffering[];
  academicItems: AcademicItem[];
  projects: PortfolioProject[];
  articles: ArticleItem[];
  gallery: GalleryItem[];
  testimonials: TestimonialItem[];
}

export interface AdminSession {
  email: string;
  name: string;
  avatarUrl?: string;
  mode: 'supabase' | 'demo';
}
