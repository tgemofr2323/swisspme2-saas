import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SwissPME2 SaaS',
  description: 'Monorepo SaaS avec Next.js, NestJS et Prisma',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
