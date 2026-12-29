import { ArrowRight, Briefcase } from 'lucide-react';
import type { ServiceOffering } from '../types/portfolio';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  services: ServiceOffering[];
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ services, onSelectService }: ServicesSectionProps) {
  if (services.length === 0) return null;

  return (
    <section id="servicos" className="section">
      <div className="container">
        <Reveal className="section-header">
          <span className="pill">
            <Briefcase size={14} aria-hidden="true" />
            Vitrine Profissional
          </span>
          <h2 className="section-title">Como posso contribuir com o seu projeto</h2>
          <p className="section-lead">
            Disponível para parcerias, projetos educativos, produção de conteúdo científico e oportunidades de estágio ou colaboração.
          </p>
        </Reveal>

        <div className="services-grid">
          {services.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 90}>
              <article className="service-card">
                <div className="project-top">
                  <span className="pill pill-accent">{service.deliverable}</span>
                </div>

                <h3>{service.title}</h3>
                <p className="project-summary">{service.description}</p>

                <div className="project-footer">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onSelectService(service.title)}
                  >
                    {service.ctaLabel || 'Solicitar proposta'}
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
