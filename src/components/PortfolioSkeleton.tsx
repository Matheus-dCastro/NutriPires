export function PortfolioSkeleton() {
  return (
    <main className="container" style={{ padding: '4rem 0' }} aria-busy="true" aria-label="Carregando portfólio">
      <div className="hero-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div className="skeleton-block" style={{ width: '220px', height: '32px' }} />
          <div className="skeleton-block" style={{ width: '100%', height: '92px' }} />
          <div className="skeleton-block" style={{ width: '85%', height: '56px' }} />
          <div style={{ display: 'flex', gap: '0.8rem' }}>
            <div className="skeleton-block" style={{ width: '170px', height: '46px' }} />
            <div className="skeleton-block" style={{ width: '150px', height: '46px' }} />
          </div>
        </div>
        <div className="skeleton-block" style={{ width: '100%', height: '380px' }} />
      </div>
    </main>
  );
}
