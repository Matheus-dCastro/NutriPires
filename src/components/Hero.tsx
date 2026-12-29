import {
  ArrowRight,
  Download,
  GraduationCap,
  MapPin,
  Microscope,
  Sparkles,
} from 'lucide-react';
import type { SiteProfile } from '../types/portfolio';
import { BotanicalAccent } from './BotanicalAccent';

interface HeroProps {
  profile: SiteProfile;
  academicCount: number;
  projectCount: number;
  areaCount: number;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

function renderEditorialHeadline(headline: string) {
  const parts = headline.split(/(\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="editorial-em">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function Hero({
  profile,
  academicCount,
  projectCount,
  areaCount,
}: HeroProps) {
  const safeTotal = Math.max(1, profile.totalSemesters || 8);
  const safeCurrent = Math.min(safeTotal, Math.max(1, profile.currentSemester || 7));
  const progressPct = Math.round((safeCurrent / safeTotal) * 100);

  return (
    <section id="inicio" className="hero-section">
      <BotanicalAccent className="botanical-hero-right" />

      <div className="container hero-grid">
        <div className="hero-copy hero-stagger">
          <div>
            <span className="pill">
              <Sparkles size={14} aria-hidden="true" />
              {profile.academicBadge}
            </span>
          </div>

          <h1 className="hero-title">{renderEditorialHeadline(profile.headline)}</h1>
          <p className="hero-subtitle">{profile.shortBio}</p>

          <div className="hero-meta">
            <span>
              <GraduationCap size={16} aria-hidden="true" />
              {profile.university}
            </span>
            <span>
              <MapPin size={16} aria-hidden="true" />
              {profile.city}
            </span>
          </div>

          <div className="hero-cta">
            <a href="#projetos" className="btn btn-primary">
              Ver Projetos &amp; Estágios
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#contato" className="btn btn-secondary">
              Entrar em Contato
            </a>
            {profile.cvUrl && (
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="btn btn-ghost"
              >
                <Download size={16} aria-hidden="true" />
                Baixar Currículo (PDF)
              </a>
            )}
          </div>
        </div>

        <aside className="hero-card hero-card-animated" aria-label="Resumo da graduanda">
          <div className="portrait-stage">
            <div className="portrait-arch">
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={`Foto de ${profile.fullName}`}
                />
              ) : (
                <div className="portrait-placeholder">
                  <div className="portrait-initials" aria-hidden="true">
                    {getInitials(profile.fullName)}
                  </div>
                  <strong>{profile.fullName}</strong>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Retrato em moldura orgânica
                  </span>
                </div>
              )}
            </div>

            <span className="floating-badge floating-badge-top">
              <Microscope size={13} aria-hidden="true" />
              Baseada em Evidências
            </span>

            <span className="floating-badge floating-badge-bottom">
              <Sparkles size={13} aria-hidden="true" />
              {safeCurrent}º / {safeTotal}º Semestre
            </span>
          </div>

          <div className="grad-progress">
            <div className="grad-progress-head">
              <span>Progresso da Graduação</span>
              <strong>
                {progressPct}% • Previsão {profile.graduationForecast}
              </strong>
            </div>
            <div className="grad-progress-track" aria-hidden="true">
              <div
                className="grad-progress-fill"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div>
            <span className="pill pill-accent">{profile.availabilityLabel}</span>
          </div>

          <div className="hero-stats">
            <div className="stat-box">
              <span className="stat-value">{projectCount}</span>
              <span className="stat-label">Projetos &amp; Estágios</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">{academicCount}</span>
              <span className="stat-label">Marcos Acadêmicos</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">{areaCount}</span>
              <span className="stat-label">Áreas de Foco</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
