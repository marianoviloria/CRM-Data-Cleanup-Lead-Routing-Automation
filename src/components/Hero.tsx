'use client';

import { useMemo, useState } from 'react';
import clsx from 'clsx';

import type { OfferStatus } from '@/lib/offer';
import type { StripeLinks } from '@/lib/stripe';
import { LeadForm } from './LeadForm';
import { CalWidget } from './CalWidget';

const heroMetrics = [
  { label: 'Duplicate reduction', value: '96% avg' },
  { label: 'Routing SLA hit rate', value: '98% within 10m' },
  { label: 'First-response improvement', value: '-11m median' }
];

type HeroProps = {
  variant?: 'form-left' | 'form-right' | 'stacked';
  offerStatus: OfferStatus;
  stripeLinks: StripeLinks;
};

const bookingUrl = process.env.NEXT_PUBLIC_CALCOM_BOOKING_URL ?? 'https://cal.com/mariano/15min';

export function Hero({ variant = 'form-right', offerStatus, stripeLinks }: HeroProps) {
  const [offerToken, setOfferToken] = useState<string | undefined>(undefined);

  const layout = useMemo(() => {
    if (variant === 'stacked') return 'flex-col';
    return 'flex-col lg:flex-row';
  }, [variant]);

  const heroHeadline = useMemo(() => {
    if (variant === 'form-left') {
      return 'Stop losing inbound deals after 6pm — fix routing in 14 days';
    }
    if (variant === 'stacked') {
      return 'After-hours CRM cleanup that makes every lead count';
    }
    return 'Evening CRM cleanup + routing sprints for overworked RevOps teams';
  }, [variant]);

  return (
    <section
      data-hero
      className="relative overflow-hidden bg-gradient-to-b from-white via-white to-neutral-100"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-primary-soft/40 blur-3xl" aria-hidden="true" />
      <div className="container grid gap-10 py-20 lg:py-28">
        <div className={clsx('flex gap-10', layout, variant === 'form-left' ? 'lg:flex-row-reverse' : undefined)}>
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary bg-primary-soft px-4 py-2 text-xs font-semibold uppercase tracking-wide text-secondary">
              CRM Data Cleanup + Lead Routing by Mariano Viloria
            </div>
            <h1 id="hero-heading" className="font-display text-4xl leading-tight text-secondary sm:text-5xl">
              {heroHeadline}
            </h1>
            <p className="max-w-2xl text-lg text-neutral-600">
              You run HubSpot, Salesforce, or Pipedrive with 5–100 people. Leads arrive after hours, duplicates stack up, and
              owners don&rsquo;t claim them until morning. Mariano cleans the data, enforces routing SLAs, and stands up dashboards in
              two focused weeks—all in America/Bogotá evenings.
            </p>
            <ul className="grid gap-4 text-sm text-neutral-600 sm:grid-cols-3">
              {heroMetrics.map((metric) => (
                <li key={metric.label} className="rounded-2xl border border-neutral-200 bg-white/80 p-4 shadow-sm">
                  <div className="font-display text-xl text-secondary">{metric.value}</div>
                  <div>{metric.label}</div>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-500">
              <span className="inline-flex items-center gap-2 text-secondary">
                <span className="h-2 w-2 rounded-full bg-primary" /> 15-min discovery call · after 6pm Bogotá · Google Calendar-aware
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-primary" /> Stripe checkout for immediate starts
              </span>
            </div>
            {offerStatus.active && (
              <div className="rounded-2xl border border-accent bg-accent-soft px-4 py-3 text-sm text-secondary">
                Launch pricing locked for you until{' '}
                {offerStatus.expiresAt
                  ? new Date(offerStatus.expiresAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
                  : 'the timer expires'}
                . Book a call or go straight to Stripe.
              </div>
            )}
            <div className="flex flex-wrap gap-3" role="group" aria-label="Primary calls to action">
              <a
                href={bookingUrl}
                data-cta="hero-book"
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Book evening triage
              </a>
              <a
                href={offerStatus.active ? stripeLinks.starterLaunch : stripeLinks.starter}
                data-cta="hero-buy-starter"
                className="inline-flex items-center justify-center rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Start Starter Sprint
              </a>
              <a
                href={offerStatus.active ? stripeLinks.proLaunch : stripeLinks.pro}
                data-cta="hero-buy-pro"
                className="inline-flex items-center justify-center rounded-full border border-neutral-200 px-6 py-3 text-sm font-semibold text-secondary hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Upgrade to Pro
              </a>
            </div>
          </div>
          <div className="flex-1 space-y-6">
            <LeadForm
              onSuccess={(token) => {
                if (token) setOfferToken(token);
              }}
            />
          </div>
        </div>
        <CalWidget offerToken={offerToken} />
      </div>
    </section>
  );
}
