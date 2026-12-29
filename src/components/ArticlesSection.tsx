import { useEffect, useRef, useState } from 'react';
import { BookOpen, Clock, X } from 'lucide-react';
import type { ArticleItem } from '../types/portfolio';
import { Reveal } from './Reveal';

interface ArticlesSectionProps {
  articles: ArticleItem[];
}

export function ArticlesSection({ articles }: ArticlesSectionProps) {
  const [selected, setSelected] = useState<ArticleItem | null>(null);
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

  if (articles.length === 0) return null;

  return (
    <section id="notas" className="section">
      <div className="container">
        <Reveal className="section-header">
          <span className="pill">
            <BookOpen size={14} aria-hidden="true" />
            Notas Científicas
          </span>
          <h2 className="section-title">Ciência da Nutrição em leitura leve</h2>
          <p className="section-lead">
            Textos curtos baseados em artigos e diretrizes oficiais para descomplicar a alimentação sem terrorismo nutricional.
          </p>
        </Reveal>

        <div className="articles-grid">
          {articles.map((article, idx) => (
            <Reveal key={article.id} delay={idx * 90}>
              <article className="article-card">
                <div className="project-top">
                  <span className="pill">{article.category}</span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      fontSize: '0.8rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <Clock size={13} aria-hidden="true" />
                    {article.readTime}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.16rem' }}>{article.title}</h3>
                <p className="project-summary">{article.summary}</p>

                <div className="project-footer">
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    {article.publishedLabel}
                  </span>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setSelected(article)}
                  >
                    Ler nota
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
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
                <span className="pill" style={{ marginBottom: '0.45rem' }}>
                  {selected.category} • {selected.readTime} • {selected.publishedLabel}
                </span>
                <h3>{selected.title}</h3>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setSelected(null)}
                aria-label="Fechar artigo"
              >
                <X size={18} />
              </button>
            </div>

            <div className="dialog-body">
              {selected.content
                .split('\n')
                .map((p) => p.trim())
                .filter(Boolean)
                .map((paragraph, idx) => (
                  <p key={idx} style={{ color: 'var(--text-secondary)' }}>
                    {paragraph}
                  </p>
                ))}

              {selected.referencesText && (
                <div
                  style={{
                    marginTop: '0.75rem',
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--border-subtle)',
                    fontSize: '0.84rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  <strong>Referências:</strong> {selected.referencesText}
                </div>
              )}
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
