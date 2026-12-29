import { ArrowLeft, Leaf } from 'lucide-react';
import type { SiteProfile } from '../types/portfolio';

interface NavbarProps {
  profile: SiteProfile;
  isAdminRoute: boolean;
  onGoPublic: () => void;
}

export function Navbar({ profile, isAdminRoute, onGoPublic }: NavbarProps) {
  const { sectionsConfig } = profile;

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          href="#inicio"
          className="brand-mark"
          onClick={(e) => {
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
          <nav className="nav-links" aria-label="Navegação principal">
            {sectionsConfig.showAbout && <a href="#sobre">Sobre</a>}
            {sectionsConfig.showServices && <a href="#servicos">Serviços</a>}
            {sectionsConfig.showAcademic && <a href="#formacao">Formação</a>}
            {sectionsConfig.showProjects && <a href="#projetos">Projetos</a>}
            {sectionsConfig.showContact && <a href="#contato">Contato</a>}
          </nav>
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
    </header>
  );
}
