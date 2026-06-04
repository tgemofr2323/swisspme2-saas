import { createHealthStatus } from '@swisspme/shared';

const health = createHealthStatus('web');

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: '2rem',
      }}
    >
      <section
        style={{
          width: 'min(100%, 720px)',
          borderRadius: '24px',
          background: '#ffffff',
          padding: '3rem',
          boxShadow: '0 24px 80px rgba(15, 23, 42, 0.08)',
        }}
      >
        <p style={{ margin: 0, color: '#2563eb', fontWeight: 700 }}>
          SwissPME2 SaaS
        </p>
        <h1 style={{ margin: '0.75rem 0', fontSize: 'clamp(2rem, 7vw, 4rem)' }}>
          Monorepo prêt pour construire.
        </h1>
        <p style={{ color: '#4b5563', fontSize: '1.125rem', lineHeight: 1.7 }}>
          Next.js pour le web, NestJS pour l’API, Prisma pour la base de données
          et des packages partagés pour garder le code propre.
        </p>
        <pre
          style={{
            marginTop: '2rem',
            overflowX: 'auto',
            borderRadius: '16px',
            background: '#0f172a',
            color: '#e5e7eb',
            padding: '1rem',
          }}
        >
          {JSON.stringify(health, null, 2)}
        </pre>
      </section>
    </main>
  );
}
