import Image from 'next/image';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  type IconDefinition,
  faUtensils,
  faToggleOn,
  faChair,
  faUsers,
  faReceipt,
  faShieldHalved,
} from '@fortawesome/free-solid-svg-icons';

import { JsonLd } from '@/components/json-ld';
import { ADMIN_URL, CONTACT_EMAIL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site';

const features: { icon: IconDefinition; title: string; text: string }[] = [
  {
    icon: faUtensils,
    title: 'Your menu, your way',
    text: 'Organise dishes into categories with photos and prices, and edit them any time from the web portal.',
  },
  {
    icon: faToggleOn,
    title: 'Sold out? Switch it off',
    text: 'Turn a dish or a whole category off when it runs out, so waiters stop offering it.',
  },
  {
    icon: faChair,
    title: 'Orders at the table',
    text: 'Waiters take orders on the eMenu app on a phone or tablet and can see the status of every table.',
  },
  {
    icon: faUsers,
    title: 'Your team',
    text: 'Invite waiters by email and remove them when they leave. Owners and waiters each see only what they need.',
  },
  {
    icon: faReceipt,
    title: 'Simple bills',
    text: 'Confirm or cancel items on an order and mark it as paid when the table settles up.',
  },
  {
    icon: faShieldHalved,
    title: 'Hosted in Australia',
    text: "Your data is stored in Sydney, and each restaurant's data is kept separate from every other restaurant.",
  },
];

// Only what the page itself says: the Free plan (Pro is "coming soon", so it isn't offered yet)
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/eMenu-icon.svg`,
      email: CONTACT_EMAIL,
    },
    {
      '@type': 'SoftwareApplication',
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      publisher: { '@id': `${SITE_URL}/#organization` },
      offers: {
        '@type': 'Offer',
        name: 'Free',
        description: 'Up to 8 tables, unlimited dishes and waiters',
        price: '0',
        priceCurrency: 'AUD',
      },
    },
  ],
};

const steps = [
  'Sign up and create your restaurant.',
  'Add your menu and invite your waiters.',
  'Waiters take orders at the table with the eMenu app.',
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <JsonLd data={structuredData} />
      {/* Header */}
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6">
        <Image src="/eMenu.svg" alt="eMenu" width={100} height={40} priority />
        <a href={ADMIN_URL} className="font-medium text-primary hover:underline">
          Admin login
        </a>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="mb-6 text-4xl font-bold leading-tight lg:text-5xl">
          Table ordering for restaurants, without the paper
        </h1>
        <p className="mb-10 text-lg opacity-70">
          eMenu lets your waiters take orders at the table on a phone or tablet, while you manage your
          menu, tables and staff from a simple web portal.
        </p>
        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href={ADMIN_URL}
            className="rounded-lg bg-[#E9983E] px-6 py-3 font-semibold text-white shadow hover:opacity-90"
          >
            Start free
          </a>
          <a
            href="#pricing"
            className="rounded-lg border border-[#E9983E] px-6 py-3 font-semibold text-primary hover:bg-white/50"
          >
            See pricing
          </a>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h2 className="mb-10 text-center text-3xl font-bold">What eMenu does</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl bg-white/70 p-6 shadow-sm dark:bg-zinc-800/50">
              <FontAwesomeIcon icon={f.icon} className="primary-icon mb-4 h-6 w-6" />
              <h3 className="mb-2 text-lg font-semibold">{f.title}</h3>
              <p className="text-sm opacity-70">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-3xl px-4 py-12">
        <h2 className="mb-8 text-center text-3xl font-bold">How it works</h2>
        <ol className="space-y-4">
          {steps.map((step, i) => (
            <li key={step} className="flex items-center gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E9983E] font-bold text-white">
                {i + 1}
              </span>
              <span className="text-lg">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-4xl px-4 py-12">
        <h2 className="mb-2 text-center text-3xl font-bold">Pricing</h2>
        <p className="mb-10 text-center opacity-70">Every feature is included in both plans. You only pay for more tables.</p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-white/70 p-8 shadow-sm dark:bg-zinc-800/50">
            <h3 className="mb-2 text-xl font-semibold">Free</h3>
            <p className="mb-6">
              <span className="text-4xl font-bold">A$0</span>
            </p>
            <ul className="mb-8 space-y-2 text-sm">
              <li>✓ Up to 8 tables</li>
              <li>✓ Unlimited dishes and waiters</li>
              <li>✓ Owner web portal and waiter app</li>
            </ul>
            <a
              href={ADMIN_URL}
              className="block rounded-lg bg-[#E9983E] px-6 py-3 text-center font-semibold text-white hover:opacity-90"
            >
              Start free
            </a>
          </div>
          <div className="rounded-xl border-2 border-[#E9983E] bg-white/70 p-8 shadow-sm dark:bg-zinc-800/50">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-xl font-semibold">Pro</h3>
              <span className="rounded-full bg-[#E9983E]/20 px-3 py-1 text-xs font-semibold text-primary">
                Coming soon
              </span>
            </div>
            <p className="mb-6">
              <span className="text-4xl font-bold">A$19.99</span>
              <span className="opacity-70"> / month</span>
            </p>
            <ul className="mb-8 space-y-2 text-sm">
              <li>✓ Unlimited tables</li>
              <li>✓ Everything in Free</li>
            </ul>
            <p className="text-center text-sm opacity-70">Start on Free and upgrade when Pro is available.</p>
          </div>
        </div>
        <p className="mt-4 text-center text-xs opacity-60">Prices are in Australian dollars.</p>
      </section>

      {/* Contact */}
      <section className="mx-auto max-w-3xl px-4 py-12 text-center">
        <h2 className="mb-4 text-3xl font-bold">Questions?</h2>
        <p className="opacity-70">
          Email us at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-primary hover:underline">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>

      {/* Footer */}
      <footer className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 border-t border-gray-300 px-4 py-8 text-sm opacity-70 sm:flex-row dark:border-neutral-700">
        <span>© {new Date().getFullYear()} eMenu</span>
        <nav className="flex gap-6">
          <Link href="/privacy" className="hover:underline">
            Privacy
          </Link>
          <Link href="/terms" className="hover:underline">
            Terms
          </Link>
          <a href={ADMIN_URL} className="hover:underline">
            Admin login
          </a>
        </nav>
      </footer>
    </main>
  );
}
