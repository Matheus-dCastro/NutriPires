import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Download, ExternalLink, X } from 'lucide-react';
import type { PortfolioProject, ProjectCategory } from '../types/portfolio';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  projects: PortfolioProject[];
}

const CATEGORY_LABELS: Record<ProjectCategory | 'todos', string> = {
  todos: 'Todos',
  estagio: 'Estágios',
  pesquisa: 'Pesquisa',
  extensao: 'Extensão',
  material: 'Materiais Educativos',
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'todos'>('todos');
  const [selected, setSelected] = useState<PortfolioProject | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selected]);

  const filtered =
    activeCategory === 'todos'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projetos" className="section section-tinted">
      <div className="container">
        <Reveal className="section-header">
          <span className="pill">Portfólio Prático</span>
          <h2 className="section-title">
            Projetos, Estágios &amp; Materiais Educativos
          </h2>
          <p className="section-lead">
            Experiências supervisionadas, ações de extensão e conteúdos desenvolvidos ao longo da graduação.
          </p>
        </Reveal>

        <div className="filter-bar" role="tablist" aria-label="Filtrar projetos por categoria">
          {(Object.keys(CATEGORY_LABELS) as Array<ProjectCategory | 'todos'>).map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>
            Nenhum item publicado nesta categoria ainda.
          </p>
        ) : (
          <div className="projects-grid">
            {filtered.map((project, idx) => (
              <article
                key={`${activeCategory}-${project.id}`}
                className="project-card"
                style={{ animationDelay: `${idx * 65}ms` }}
              >
                {project.coverUrl && (
                  <div className="project-cover">
                    <img
                      src={project.coverUrl}
                      alt={`Capa de ${project.title}`}
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="project-top">
                  <span className="pill">{CATEGORY_LABELS[project.category]}</span>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    {project.period}
                  </span>
                </div>

                <div>
                  <h3>{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                </div>

                <p className="project-summary">{project.summary}</p>

                {project.tags.length > 0 && (
                  <div className="tags-row">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="project-footer">
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    {project.institution}
                  </span>
                  <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                    {project.externalUrl && project.category === 'material' && (
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="btn btn-primary btn-sm"
                      >
                        <Download size={14} aria-hidden="true" />
                        Baixar PDF
                      </a>
                    )}
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setSelected(project)}
                    >
                      Ver detalhes
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <dialog
        ref={dialogRef}
        className="app-dialog"
        onClose={() => setSelected(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelected(null);
        }}
      >
        {selected && (
          <>
            <div className="dialog-header">
              <div>
                <span className="pill" style={{ marginBottom: '0.5rem' }}>
                  {CATEGORY_LABELS[selected.category]} • {selected.period}
                </span>
                <h3>{selected.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  {selected.institution}
                </p>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setSelected(null)}
                aria-label="Fechar modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="dialog-body">
              {selected.coverUrl && (
                <div className="project-cover">
                  <img
                    src={selected.coverUrl}
                    alt={`Capa de ${selected.title}`}
                  />
                </div>
              )}

              <p style={{ fontWeight: 600, color: 'var(--brand-accent-dark)' }}>
                {selected.subtitle}
              </p>

              {selected.details
                .split('\n')
                .map((p) => p.trim())
                .filter(Boolean)
                .map((paragraph, idx) => (
                  <p key={idx} style={{ color: 'var(--text-secondary)' }}>
                    {paragraph}
                  </p>
                ))}

              {selected.tags.length > 0 && (
                <div className="tags-row">
                  {selected.tags.map((tag, idx) => (
                    <span key={idx} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {selected.externalUrl && (
                <div style={{ marginTop: '0.5rem' }}>
                  <a
                    href={selected.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    Acessar material / link
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
