import { Award } from 'lucide-react';
import type { TestimonialItem } from '../types/portfolio';
import { Reveal } from './Reveal';

interface TestimonialsSectionProps {
  items: TestimonialItem[];
}

export function TestimonialsSection({ items }: TestimonialsSectionProps) {
  if (items.length === 0) return null;

  return (
    <section id="depoimentos" className="section">
      <div className="container">
        <Reveal className="section-header">
          <span className="pill">
            <Award size={14} aria-hidden="true" />
            Recomendações
          </span>
          <h2 className="section-title">O que dizem orientadores e parceiros</h2>
          <p className="section-lead">
            Relatos de professores, nutricionistas supervisoras e instituições parceiras ao longo da trajetória acadêmica.
          </p>
        </Reveal>

        <div className="testimonials-grid">
          {items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 90}>
              <blockquote
                className="testimonial-card"
                style={{ margin: 0 }}
              >
                <span className="quote-mark" aria-hidden="true">
                  “
                </span>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', flex: 1 }}>
                  {item.quote}
                </p>
                <footer
                  style={{
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--border-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.15rem',
                  }}
                >
                  <strong style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                    {item.authorName}
                  </strong>
                  <span style={{ fontSize: '0.82rem', color: 'var(--brand-primary)', fontWeight: 600 }}>
                    {item.authorRole}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {item.institution}
                  </span>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
