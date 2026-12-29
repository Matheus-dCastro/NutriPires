import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AcademicTimeline } from './components/AcademicTimeline';
import { AdminLoginView } from './components/admin/AdminLoginView';
import { AdminPanel } from './components/admin/AdminPanel';
import { ArticlesSection } from './components/ArticlesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PortfolioSkeleton } from './components/PortfolioSkeleton';
import { ProjectsSection } from './components/ProjectsSection';
import { ScrollChrome } from './components/ScrollChrome';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { useAuth } from './hooks/useAuth';
import { usePortfolio } from './hooks/usePortfolio';
import { PatientsLabPage } from './pages/PatientsLabPage';

type AppRoute = 'public' | 'admin' | 'patients';

function getNormalizedBase(): string {
  const base = import.meta.env.BASE_URL || '/';
  return base.endsWith('/') ? base : `${base}/`;
}

function detectRoute(): AppRoute {
  const pathname = window.location.pathname.replace(/\/+$/, '');
  const hash = window.location.hash.replace(/\/+$/, '');

  if (
    import.meta.env.DEV &&
    (pathname === '/pacientes' ||
      pathname.endsWith('/pacientes') ||
      hash === '#/pacientes' ||
      hash === '#pacientes')
  ) {
    return 'patients';
  }

  if (
    pathname === '/admin' ||
    pathname.endsWith('/admin') ||
    hash === '#/admin' ||
    hash === '#admin'
  ) {
    return 'admin';
  }

  return 'public';
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(() => {
    const params = new URLSearchParams(window.location.search);
    const redirect = params.get('redirect');
    if (redirect) {
      const base = getNormalizedBase();
      const cleanRel = redirect.replace(/^\/+/, '');
      const originalQuery = params.get('q');
      const nextUrl = `${base}${cleanRel}${originalQuery ? `?${originalQuery}` : ''}${window.location.hash}`;
      window.history.replaceState(null, '', nextUrl);
    }
    return detectRoute();
  });

  const [selectedServiceSubject, setSelectedServiceSubject] = useState('');

  const auth = useAuth();
  const isAdminRoute = route === 'admin';
  const portfolio = usePortfolio(isAdminRoute && auth.isAdmin);

  useEffect(() => {
    const syncRoute = () => setRoute(detectRoute());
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
    setRoute('public');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleSelectService(serviceTitle: string) {
    setSelectedServiceSubject(serviceTitle);
    const el = document.getElementById('contato');
    el?.scrollIntoView({ behavior: 'smooth' });
  }

  // Tela independente de Gestão de Pacientes (somente em desenvolvimento local, fora do deploy)
  if (import.meta.env.DEV && route === 'patients') {
    return <PatientsLabPage onGoPublic={navigateToPublic} />;
  }

  const {
    profile,
    interestAreas,
    services,
    academicItems,
    projects,
    articles,
    gallery,
    testimonials,
  } = portfolio.data;
  const { sectionsConfig } = profile;

  return (
    <>
      {!isAdminRoute && <ScrollChrome />}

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
            onSaveArticle={portfolio.saveArticle}
            onDeleteArticle={portfolio.deleteArticle}
            onSaveGallery={portfolio.saveGallery}
            onDeleteGallery={portfolio.deleteGallery}
            onSaveTestimonial={portfolio.saveTestimonial}
            onDeleteTestimonial={portfolio.deleteTestimonial}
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
      ) : portfolio.loading ? (
        <PortfolioSkeleton />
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

          {sectionsConfig.showArticles && (
            <ArticlesSection articles={articles} />
          )}

          {sectionsConfig.showGallery && (
            <GallerySection items={gallery} />
          )}

          {sectionsConfig.showTestimonials && (
            <TestimonialsSection items={testimonials} />
          )}

          {sectionsConfig.showContact && (
            <ContactSection
              profile={profile}
              preselectedSubject={selectedServiceSubject}
            />
          )}
        </main>
      )}

      <Footer profile={profile} />
    </>
  );
}
