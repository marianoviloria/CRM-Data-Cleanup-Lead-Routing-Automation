import Link from 'next/link';

import { getStripeLinks } from '@/lib/stripe';

export default function ThankYouPage({ searchParams }: { searchParams: { session_id?: string } }) {
  const stripeLinks = getStripeLinks();
  const sessionId = searchParams.session_id;

  return (
    <div className="container max-w-4xl py-20">
      <h1 className="font-display text-4xl text-secondary">Payment confirmed — let&rsquo;s lock your routing launch</h1>
      <p className="mt-4 text-neutral-600">
        Stripe session {sessionId ?? 'pending'} is complete. A receipt and kickoff questionnaire are heading to your inbox. Mariano
        will also text you (if provided) with the Cal.com link to lock the evening mini-audit.
      </p>
      <section className="mt-10 rounded-3xl border border-neutral-200 bg-white p-8 shadow-card">
        <h2 className="font-display text-2xl text-secondary">Upgrade path: Pro RevOps delta</h2>
        <p className="mt-3 text-neutral-600">
          Already purchased the Starter Sprint? Upgrade to Pro within 14 days by paying the difference minus a $100 implementation
          credit. The link below calculates it automatically.
        </p>
        <Link
          href={stripeLinks.proUpgradeDelta}
          className="mt-4 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Upgrade to Pro RevOps
        </Link>
      </section>
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-card">
          <h3 className="font-display text-xl text-secondary">Next steps</h3>
          <ol className="mt-3 space-y-3 text-sm text-neutral-600">
            <li>1. Complete the access checklist inside the emailed kickoff doc.</li>
            <li>2. Book your 15-minute triage after 6pm Bogotá via Cal.com.</li>
            <li>3. Expect the audit outline within 24 hours of booking.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-card">
          <h3 className="font-display text-xl text-secondary">Stay on hygiene</h3>
          <p className="mt-3 text-sm text-neutral-600">
            Add Growth + Hygiene within 7 days and skip the $250 setup fee. Intro pricing applies for two months, then $600/mo.
          </p>
          <Link
            href={stripeLinks.growthLaunch}
            className="mt-4 inline-flex items-center justify-center rounded-full border border-primary px-5 py-2 text-xs font-semibold uppercase tracking-wide text-primary hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Add Growth + Hygiene
          </Link>
        </div>
      </section>
    </div>
  );
}
