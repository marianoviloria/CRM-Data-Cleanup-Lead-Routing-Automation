import { Hero } from '@/components/Hero';
import { LogosStrip } from '@/components/LogosStrip';
import { MidPageCTA } from '@/components/MidPageCTA';
import { CostOfInactionCalculator } from '@/components/CostOfInactionCalculator';
import { PricingTable } from '@/components/PricingTable';
import { ProcessTimeline } from '@/components/ProcessTimeline';
import { Testimonials } from '@/components/Testimonials';
import { FAQ } from '@/components/FAQ';
import { getOfferStatus } from '@/lib/offer';
import { getStripeLinks } from '@/lib/stripe';

export default async function Page({ searchParams }: { searchParams: { [key: string]: string | string[] | undefined } }) {
  const offerParam = typeof searchParams.offer === 'string' ? searchParams.offer : undefined;
  const variantParam = typeof searchParams.variant === 'string' ? searchParams.variant : undefined;
  const offerStatus = await getOfferStatus(offerParam);
  const stripeLinks = getStripeLinks();

  const heroVariant =
    variantParam === 'a'
      ? 'form-left'
      : variantParam === 'c'
        ? 'stacked'
        : 'form-right';

  return (
    <div className="flex flex-col gap-16">
      <Hero variant={heroVariant} offerStatus={offerStatus} stripeLinks={stripeLinks} />
      <LogosStrip />
      <section className="container grid gap-12 py-16 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-5">
          <h2 className="font-display text-3xl text-secondary">Why CRM cleanup waits until after 6pm</h2>
          <p className="text-neutral-600">
            Mariano runs sprints when your U.S. team signs off. Google Calendar sync prevents double booking, and every activity is
            logged to the Supabase <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-xs">events</code> table so you can
            audit the changes.
          </p>
          <ul className="space-y-4 text-sm text-neutral-600">
            <li>
              <span className="font-semibold text-secondary">Pain-focused discovery:</span> we calculate the revenue leakage from
              slow first-response times before touching workflows.
            </li>
            <li>
              <span className="font-semibold text-secondary">Service reliability:</span> Cal.com checks Google Calendar in
              America/Bogotá with 10-minute buffers so nights and weekends stay balanced.
            </li>
            <li>
              <span className="font-semibold text-secondary">Ethical urgency:</span> launch pricing expires 96 hours after your form
              submit, enforced by per-lead tokens stored in Supabase.
            </li>
          </ul>
        </div>
        <div className="lg:col-span-7">
          <CostOfInactionCalculator />
        </div>
      </section>
      <MidPageCTA />
      <PricingTable offerStatus={offerStatus} stripeLinks={stripeLinks} />
      <ProcessTimeline />
      <Testimonials />
      <FAQ />
      <section className="container mb-20 rounded-3xl border border-neutral-200 bg-white p-10 shadow-card">
        <h2 className="font-display text-2xl text-secondary">Still comparing options?</h2>
        <p className="mt-4 text-neutral-600">
          Stripe handles payments. Supabase manages your cadence and offer tokens. Cal.com keeps scheduling honest. Mariano is the
          architect tying it together. When you&rsquo;re ready, the buttons follow you.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={process.env.NEXT_PUBLIC_CALCOM_BOOKING_URL ?? 'https://cal.com/mariano/15min'}
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Book the mini-audit
          </a>
          <a
            href={offerStatus.active ? stripeLinks.proLaunch : stripeLinks.pro}
            className="inline-flex items-center justify-center rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Start Pro RevOps
          </a>
        </div>
      </section>
    </div>
  );
}
