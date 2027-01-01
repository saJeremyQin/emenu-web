import type { Metadata } from 'next';
import { LegalPage, Section, Email } from '@/components/legal';
import { OPEN_GRAPH_BASE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy', // the layout adds " | eMenu"
  description: 'How eMenu collects, uses and protects personal information.',
  alternates: { canonical: '/privacy' },
  openGraph: { ...OPEN_GRAPH_BASE, url: '/privacy', title: 'Privacy Policy | eMenu', description: 'How eMenu collects, uses and protects personal information.' },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" lastUpdated="4 December 2026">
      <Section title="About this policy">
        <p>
          eMenu is a table-ordering service for restaurants, run by MoojiDev, a sole trader based in Adelaide,
          South Australia (&quot;we&quot;, &quot;us&quot;). This policy explains what personal information we collect
          through the eMenu website, the owner web portal and the eMenu waiter app, and how we handle it. We aim to
          handle personal information in line with the Australian Privacy Principles.
        </p>
      </Section>

      <Section title="What we collect">
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Account details:</strong> the email address and password of restaurant owners and waiters, and
            each person&apos;s role. Passwords are handled by Amazon Cognito and are never visible to us.
          </li>
          <li>
            <strong>Restaurant details:</strong> the restaurant&apos;s name, address, phone number and logo, and the
            menu content and photos the owner uploads.
          </li>
          <li>
            <strong>Waiter invitations:</strong> the email address an owner enters to invite a waiter.
          </li>
          <li>
            <strong>Orders:</strong> the table number, items, notes, amounts, times and which staff member handled the
            order. We do not ask for diners&apos; names or contact details.
          </li>
          <li>
            <strong>Technical information:</strong> our servers keep logs, which can include IP addresses and request
            details, for security and troubleshooting.
          </li>
        </ul>
      </Section>

      <Section title="How we use it">
        <ul className="list-disc space-y-2 pl-6">
          <li>To provide eMenu: sign-in, menus, orders and the features of your plan.</li>
          <li>
            To send service emails, such as sign-up verification codes, password resets and waiter invitations.
          </li>
          <li>To keep the service secure, fix problems and answer your questions.</li>
        </ul>
        <p>
          We do not sell personal information, and we do not send marketing emails. We do not use advertising or
          tracking cookies. The owner portal stores sign-in tokens in your browser to keep you signed in.
        </p>
      </Section>

      <Section title="Who we share it with">
        <p>
          We use trusted service providers to run eMenu. They handle data only to provide their service to us:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Amazon Web Services (AWS):</strong> hosting, sign-in (Amazon Cognito), file storage and email
            delivery.
          </li>
          <li>
            <strong>MongoDB Atlas:</strong> our database.
          </li>
        </ul>
        <p>
          We may also disclose information if the law requires it, for example in response to a valid request from
          an Australian authority.
        </p>
      </Section>

      <Section title="Where your data is stored">
        <p>
          eMenu&apos;s data is stored in Sydney, Australia, on AWS and MongoDB Atlas. Our providers may access limited
          data from other countries where needed to run, support or secure their services.
        </p>
      </Section>

      <Section title="How we protect it">
        <p>
          Data is encrypted in transit and at rest. Owners and waiters can only see what their role allows, and each
          restaurant&apos;s data is kept separate from every other restaurant&apos;s. Access to our systems is limited
          and protected by multi-factor authentication.
        </p>
      </Section>

      <Section title="How long we keep it">
        <p>
          We keep account, restaurant and order information while the account is active. When an owner removes a
          waiter, the waiter&apos;s account is closed, but past orders still show who handled them so the
          restaurant&apos;s records stay accurate. If you ask us to delete your account, we will delete or anonymise
          your personal information within 30 days, except where we must keep records by law.
        </p>
      </Section>

      <Section title="Restaurant owners">
        <p>
          Owners decide which waiters to invite and are responsible for having their staff&apos;s permission to add
          their email addresses to eMenu.
        </p>
      </Section>

      <Section title="Access, correction and complaints">
        <p>
          You can ask to see or correct the personal information we hold about you, or ask us to delete it, by
          emailing <Email />. We will reply within 30 days. If you have a privacy complaint, please contact us first.
          If you are not satisfied with our response, you can contact the Office of the Australian Information
          Commissioner at{' '}
          <a href="https://www.oaic.gov.au" className="text-primary hover:underline">
            oaic.gov.au
          </a>
          .
        </p>
      </Section>

      <Section title="Changes to this policy">
        <p>
          We will update this page when the way we handle personal information changes, and change the date at the
          top. If a change is significant, we will tell account holders by email.
        </p>
      </Section>

      <Section title="Contact">
        <p>
          Questions about this policy: <Email />.
        </p>
      </Section>
    </LegalPage>
  );
}
