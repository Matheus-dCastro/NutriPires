import type { SiteProfile } from '../types/portfolio';

interface FooterProps {
  profile: SiteProfile;
}

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} {profile.brandName} — {profile.fullName}.
        </span>
        <span>Graduanda em Nutrição • Portfólio Acadêmico</span>
      </div>
    </footer>
  );
}
