import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AcademicTimeline } from './components/AcademicTimeline';
import { AdminLoginView } from './components/admin/AdminLoginView';
import { AdminPanel } from './components/admin/AdminPanel';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { useAuth } from './hooks/useAuth';
import { usePortfolio } from './hooks/usePortfolio';

function getNormalizedBase(): string {
  const base = import.meta.env.BASE_URL || '/';
  return base.endsWith('/') ? base : `${base}/`;
}

function checkIsAdminRoute(): boolean {
  const pathname = window.location.pathname.replace(/\/+$/, '');
  const hash = window.location.hash.replace(/\/+$/, '');
  return (
    pathname === '/admin' ||
    pathname.endsWith('/admin') ||
    hash === '#/admin' ||
    hash === '#admin'
  );
}

export function App() {
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() => {
    const params = new URLSearchParams(window.location.search);
    const redirect = params.get('redirect');
    if (redirect) {
      const base = getNormalizedBase();
      const cleanRel = redirect.replace(/^\/+/, '');
      const originalQuery = params.get('q');
      const nextUrl = `${base}${cleanRel}${originalQuery ? `?${originalQuery}` : ''}${window.location.hash}`;
      window.history.replaceState(null, '', nextUrl);
    }
    return checkIsAdminRoute();
  });

  const [selectedServiceSubject, setSelectedServiceSubject] = useState('');

  const auth = useAuth();
  const portfolio = usePortfolio(isAdminRoute && auth.isAdmin);

  useEffect(() => {
    const syncRoute = () => setIsAdminRoute(checkIsAdminRoute());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  function navigateToPublic() {
    const base = getNormalizedBase();
    window.history.pushState(null, '', base);
    setIsAdminRoute(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleSelectService(serviceTitle: string) {
    setSelectedServiceSubject(serviceTitle);
    const el = document.getElementById('contato');
    el?.scrollIntoView({ behavior: 'smooth' });
  }

  const { profile, interestAreas, services, academicItems, projects } = portfolio.data;
  const { sectionsConfig } = profile;

  return (
    <>
      <Navbar
        profile={profile}
        isAdminRoute={isAdminRoute}
        onGoPublic={navigateToPublic}
      />

      {isAdminRoute ? (
        auth.session ? (
          <AdminPanel
            session={auth.session}
            data={portfolio.data}
            saving={portfolio.saving}
            error={portfolio.error}
            onLogout={async () => {
              await auth.logout();
            }}
            onUpdateProfile={portfolio.updateProfile}
            onSaveService={portfolio.saveService}
            onDeleteService={portfolio.deleteService}
            onSaveAcademic={portfolio.saveAcademic}
            onDeleteAcademic={portfolio.deleteAcademic}
            onSaveProject={portfolio.saveProject}
            onDeleteProject={portfolio.deleteProject}
            onSaveInterest={portfolio.saveInterest}
            onDeleteInterest={portfolio.deleteInterest}
            onResetDemo={portfolio.resetDemo}
          />
        ) : (
          <AdminLoginView
            authError={auth.authError}
            onLoginGoogle={auth.loginWithGoogle}
            onLoginDemo={() => auth.loginDemo()}
            onGoPublic={navigateToPublic}
          />
        )
      ) : (
        <main>
          <Hero
            profile={profile}
            academicCount={academicItems.length}
            projectCount={projects.length}
            areaCount={interestAreas.length}
          />

          {sectionsConfig.showAbout && (
            <AboutSection profile={profile} areas={interestAreas} />
          )}

          {sectionsConfig.showServices && (
            <ServicesSection
              services={services}
              onSelectService={handleSelectService}
            />
          )}

          {sectionsConfig.showAcademic && (
            <AcademicTimeline items={academicItems} />
          )}

          {sectionsConfig.showProjects && (
            <ProjectsSection projects={projects} />
          )}

          {sectionsConfig.showContact && (
            <ContactSection
              profile={profile}
              services={services}
              preselectedSubject={selectedServiceSubject}
            />
          )}
        </main>
      )}

      <Footer profile={profile} />
    </>
  );
}
