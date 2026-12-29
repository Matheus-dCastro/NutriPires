import { useEffect, useRef, useState } from 'react';
import { Camera, X } from 'lucide-react';
import type { GalleryItem } from '../types/portfolio';
import { Reveal } from './Reveal';

interface GallerySectionProps {
  items: GalleryItem[];
}

export function GallerySection({ items }: GallerySectionProps) {
  const [selected, setSelected] = useState<GalleryItem | null>(null);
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

  if (items.length === 0) return null;

  return (
    <section id="galeria" className="section section-tinted">
      <div className="container">
        <Reveal className="section-header">
          <span className="pill">
            <Camera size={14} aria-hidden="true" />
            Galeria de Vivências
          </span>
          <h2 className="section-title">Congressos, Oficinas &amp; Bastidores</h2>
          <p className="section-lead">
            Registros de apresentações científicas, ações comunitárias e experiências práticas durante a graduação.
          </p>
        </Reveal>

        <div className="gallery-grid">
          {items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 90}>
              <button
                type="button"
                className="gallery-card"
                onClick={() => setSelected(item)}
              >
                <div className="gallery-thumb">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.title} loading="lazy" />
                  ) : (
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.45rem',
                        padding: '1.25rem',
                        textAlign: 'center',
                      }}
                    >
                      <Camera size={28} />
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Foto enviável via Painel Admin
                      </span>
                    </div>
                  )}
                </div>

                <div className="gallery-body">
                  <span className="pill pill-accent" style={{ width: 'fit-content' }}>
                    {item.eventLabel}
                  </span>
                  <h3 style={{ fontSize: '1.08rem' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    {item.caption}
                  </p>
                </div>
              </button>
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
                <span className="pill pill-accent" style={{ marginBottom: '0.45rem' }}>
                  {selected.eventLabel}
                </span>
                <h3>{selected.title}</h3>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setSelected(null)}
                aria-label="Fechar foto"
              >
                <X size={18} />
              </button>
            </div>
            <div className="dialog-body">
              {selected.imageUrl && (
                <div className="project-cover">
                  <img src={selected.imageUrl} alt={selected.title} />
                </div>
              )}
              <p style={{ color: 'var(--text-secondary)' }}>{selected.caption}</p>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
