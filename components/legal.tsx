import Link from 'next/link';
import { CONTACT_EMAIL } from '@/lib/site';

// Shared building blocks for the Privacy Policy and Terms of Service pages.

export function LegalPage({
  title,
  lastUpdated,
  children,
}: {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <Link href="/" className="text-sm text-primary hover:underline">
        ← Back to eMenu
      </Link>
      <h1 className="mb-2 mt-6 text-3xl font-bold">{title}</h1>
      <p className="mb-10 text-sm opacity-70">Last updated: {lastUpdated}</p>
      {children}
    </main>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="mb-3 text-xl font-semibold">{title}</h2>
      <div className="space-y-3 leading-relaxed">{children}</div>
    </section>
  );
}

export function Email() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-primary hover:underline">
      {CONTACT_EMAIL}
    </a>
  );
}
