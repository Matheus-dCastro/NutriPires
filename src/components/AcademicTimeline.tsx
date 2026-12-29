import type { AcademicItem, AcademicKind } from '../types/portfolio';

interface AcademicTimelineProps {
  items: AcademicItem[];
}

const KIND_LABELS: Record<AcademicKind, string> = {
  graduacao: 'Graduação',
  iniciacao: 'Iniciação Científica',
  monitoria: 'Monitoria',
  curso: 'Curso Complementar',
  evento: 'Evento / Congresso',
};

export function AcademicTimeline({ items }: AcademicTimelineProps) {
  return (
    <section id="formacao" className="section">
      <div className="container">
        <div className="section-header">
          <span className="pill">Trajetória Acadêmica</span>
          <h2 className="section-title">
            Formação, Pesquisa &amp; Vivências Universitárias
          </h2>
          <p className="section-lead">
            Cada etapa da graduação registrada de forma dinâmica — monitorias, bolsas, cursos e eventos científicos.
          </p>
        </div>

        <div className="timeline">
          {items.map((item) => (
            <article key={item.id} className="timeline-item">
              <div className="timeline-meta">
                <span className="pill pill-accent">
                  {KIND_LABELS[item.kind] ?? item.kind}
                </span>
                <span className="timeline-period">{item.period}</span>
              </div>

              <div className="timeline-body">
                <h3>{item.title}</h3>
                <span className="timeline-inst">{item.institution}</span>
                <p className="timeline-desc">{item.description}</p>

                {item.highlights.length > 0 && (
                  <div className="tags-row">
                    {item.highlights.map((hl, idx) => (
                      <span key={idx} className="tag">
                        {hl}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
