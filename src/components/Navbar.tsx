import { useState } from 'react';
import { ArrowLeft, Leaf, Menu, X } from 'lucide-react';
import type { SiteProfile } from '../types/portfolio';

interface NavbarProps {
  profile: SiteProfile;
  isAdminRoute: boolean;
  onGoPublic: () => void;
}

export function Navbar({ profile, isAdminRoute, onGoPublic }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { sectionsConfig } = profile;

  const navItems = [
    sectionsConfig.showAbout && { href: '#sobre', label: 'Sobre' },
    sectionsConfig.showServices && { href: '#servicos', label: 'Serviços' },
    sectionsConfig.showAcademic && { href: '#formacao', label: 'Formação' },
    sectionsConfig.showProjects && { href: '#projetos', label: 'Projetos' },
    sectionsConfig.showArticles && { href: '#notas', label: 'Notas' },
    sectionsConfig.showGallery && { href: '#galeria', label: 'Galeria' },
    sectionsConfig.showTestimonials && { href: '#depoimentos', label: 'Depoimentos' },
    sectionsConfig.showContact && { href: '#contato', label: 'Contato' },
  ].filter(Boolean) as Array<{ href: string; label: string }>;

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          href="#inicio"
          className="brand-mark"
          onClick={(e) => {
            setMobileOpen(false);
            if (isAdminRoute) {
              e.preventDefault();
              onGoPublic();
            }
          }}
        >
          <span className="brand-icon" aria-hidden="true">
            <Leaf size={19} />
          </span>
          <span>{profile.brandName}</span>
        </a>

        {!isAdminRoute ? (
          <>
            <nav className="nav-links" aria-label="Navegação principal">
              {navItems.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </>
        ) : (
          <div className="header-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onGoPublic}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Ver Portfólio Público
            </button>
          </div>
        )}
      </div>

      {!isAdminRoute && mobileOpen && (
        <nav className="mobile-drawer" aria-label="Menu mobile">
          <div className="container mobile-drawer-links">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
