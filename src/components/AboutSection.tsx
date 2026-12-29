import { Apple, Heart, Leaf, Microscope, Sparkles, Users } from 'lucide-react';
import type { InterestArea, InterestIcon, SiteProfile } from '../types/portfolio';
import { Reveal } from './Reveal';

interface AboutSectionProps {
  profile: SiteProfile;
  areas: InterestArea[];
}

function AreaIcon({ icon }: { icon: InterestIcon }) {
  switch (icon) {
    case 'heart':
      return <Heart size={20} />;
    case 'microscope':
      return <Microscope size={20} />;
    case 'apple':
      return <Apple size={20} />;
    case 'users':
      return <Users size={20} />;
    case 'sparkles':
      return <Sparkles size={20} />;
    default:
      return <Leaf size={20} />;
  }
}

export function AboutSection({ profile, areas }: AboutSectionProps) {
  const paragraphs = profile.aboutText
    .split('\n')
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section id="sobre" className="section section-tinted">
      <div className="container">
        <Reveal className="section-header">
          <span className="pill">Sobre &amp; Propósito</span>
          <h2 className="section-title">
            Olá, eu sou {profile.fullName}
          </h2>
          <p className="section-lead">
            Construindo uma base científica sólida e humana durante a graduação em Nutrição.
          </p>
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-story" delay={80}>
            {paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </Reveal>

          <div className="areas-grid">
            {areas.map((area, idx) => (
              <Reveal key={area.id} delay={idx * 90}>
                <article className="area-card" style={{ height: '100%' }}>
                  <div className="area-icon" aria-hidden="true">
                    <AreaIcon icon={area.icon} />
                  </div>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
