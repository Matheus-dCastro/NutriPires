import { ArrowRight, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import type { SiteProfile } from '../types/portfolio';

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

export function Hero({
  profile,
  academicCount,
  projectCount,
  areaCount,
}: HeroProps) {
  return (
    <section id="inicio" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy hero-stagger">
          <div>
            <span className="pill">
              <Sparkles size={14} aria-hidden="true" />
              {profile.academicBadge}
            </span>
          </div>

          <h1 className="hero-title">{profile.headline}</h1>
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
          </div>
        </div>

        <aside className="hero-card hero-card-animated" aria-label="Resumo da graduanda">
          <div className="portrait-frame">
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
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Foto personalizável via Painel CMS / Supabase
                </span>
              </div>
            )}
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
