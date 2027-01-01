import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage, Section, Email } from '@/components/legal';
import { OPEN_GRAPH_BASE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of Service', // the layout adds " | eMenu"
  description: 'The terms for using eMenu.',
  alternates: { canonical: '/terms' },
  openGraph: { ...OPEN_GRAPH_BASE, url: '/terms', title: 'Terms of Service | eMenu', description: 'The terms for using eMenu.' },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" lastUpdated="4 December 2026">
      <Section title="About these terms">
        <p>
          These terms apply when you use eMenu, a table-ordering service for restaurants run by MoojiDev, a sole trader
          based in Adelaide, South Australia (&quot;we&quot;, &quot;us&quot;). By creating an account or using eMenu,
          you agree to these terms. If you use eMenu for a restaurant, you confirm that you are at least 18 and allowed
          to accept these terms on the restaurant&apos;s behalf.
        </p>
      </Section>

      <Section title="The service">
        <p>
          eMenu gives restaurant owners a web portal to manage their menu, tables and staff, and gives waiters an app
          to take orders at the table. We may improve or change features over time. If we remove a feature that a paid
          plan relies on, we will tell you before the change.
        </p>
      </Section>

      <Section title="Your account">
        <ul className="list-disc space-y-2 pl-6">
          <li>Give accurate details when you sign up, and keep them up to date.</li>
          <li>Keep your password private. You are responsible for what happens under your account.</li>
          <li>
            You decide which waiters to invite, and you are responsible for how your staff use eMenu. Remove waiters
            who no longer work for you.
          </li>
          <li>
            Tell us straight away at <Email /> if you think someone has accessed your account without permission.
          </li>
        </ul>
      </Section>

      <Section title="Plans and fees">
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Free:</strong> up to 8 tables, at no charge.
          </li>
          <li>
            <strong>Pro:</strong> unlimited tables for A$19.99 per month. Pro is not available yet. Before it launches,
            we will update these terms with how billing, renewal and cancellation work.
          </li>
        </ul>
        <p>
          If we change the price of a paid plan, we will tell you at least 30 days before the new price applies to
          you.
        </p>
      </Section>

      <Section title="Your content">
        <p>
          Your menus, photos, restaurant details and order records belong to you. You give us permission to store,
          process and display them only as needed to provide eMenu to you.
        </p>
        <p>
          You are responsible for your content, including that dish names, descriptions, prices, allergen and dietary
          information are accurate, and that you have the right to use any photos you upload.
        </p>
      </Section>

      <Section title="Acceptable use">
        <p>You must not:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>use eMenu for anything unlawful;</li>
          <li>try to access another restaurant&apos;s data, or any account that is not yours;</li>
          <li>upload harmful code, or try to disrupt, overload or break the service&apos;s security;</li>
          <li>copy, resell or reverse engineer eMenu.</li>
        </ul>
        <p>
          If you break these terms, we may suspend or close your account. Where reasonable, we will contact you first
          so you can fix the problem.
        </p>
      </Section>

      <Section title="Availability">
        <p>
          We work to keep eMenu running reliably, but we cannot promise it will always be available or free of
          errors. We may need to pause it briefly for maintenance or updates. Have a backup way to take orders, such as
          pen and paper, in case eMenu or your internet connection is unavailable.
        </p>
      </Section>

      <Section title="Australian Consumer Law">
        <p>
          Our services come with guarantees that cannot be excluded under the Australian Consumer Law. Nothing in these
          terms excludes, restricts or changes those guarantees or your rights under them.
        </p>
      </Section>

      <Section title="Limitation of liability">
        <p>To the extent the law allows:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            we are not liable for indirect or consequential loss, such as lost profits, lost sales or lost orders;
          </li>
          <li>
            our total liability to you is limited to the greater of the fees you paid us in the 12 months before the
            claim and A$100.
          </li>
        </ul>
        <p>
          Where the Australian Consumer Law applies, our liability for failing to meet a guarantee is limited, where
          allowed, to supplying the service again or paying the cost of having it supplied again.
        </p>
      </Section>

      <Section title="Closing your account">
        <p>
          You can stop using eMenu at any time. To close your account, email <Email />. After your account is closed,
          we will delete or anonymise your data as described in our{' '}
          <Link href="/privacy" className="text-primary hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </Section>

      <Section title="Changes to these terms">
        <p>
          We may update these terms. We will change the date at the top of this page, and for significant changes we
          will email account holders at least 14 days before they take effect. If you keep using eMenu after that, the
          new terms apply.
        </p>
      </Section>

      <Section title="Governing law">
        <p>These terms are governed by the laws of South Australia, Australia.</p>
      </Section>

      <Section title="Contact">
        <p>
          Questions about these terms: <Email />.
        </p>
      </Section>
    </LegalPage>
  );
}
