'use client';

import { useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';

import type { OfferStatus } from '@/lib/offer';
import type { StripeLinks } from '@/lib/stripe';

const starterFeatures = [
  'Deduplicate + normalize up to 25k contacts/companies',
  'Domain & email validation with bounce suppression',
  'Routing rules (round robin, territory) with 10-min failsafe',
  'SLA alerts to Slack/email when owners miss response',
  'First-response & routed% dashboards',
  'Loom walkthrough + 30-day warranty on delivered config'
];

const growthFeatures = [
  'Nightly duplicate sweeps + weekly hygiene (1-2 hrs)',
  'Monthly routing audit & mini-report (FRT, routed%)',
  '48-hour turnaround on rule tweaks (minor)',
  'Quarterly attribution review + health score',
  'Shared Slack channel with evening escalation option'
];

const proFeatures = [
  'Everything in Starter Sprint',
  'Multi-pipeline & territory routing with weighted logic',
  'Attribution cleanup: consistent UTM/source mapping',
  'Executive dashboard (FRT, conversion, leakage)',
  'Includes first month of Growth + Hygiene (opt-out anytime)'
];

type PricingTableProps = {
  offerStatus: OfferStatus;
  stripeLinks: StripeLinks;
};

export function PricingTable({ offerStatus, stripeLinks }: PricingTableProps) {
  const [timeLeft, setTimeLeft] = useState<string | null>(null);

  useEffect(() => {
    if (!offerStatus.active || !offerStatus.expiresAt) {
      setTimeLeft(null);
      return;
    }

    const updateTime = () => {
      const diff = new Date(offerStatus.expiresAt).getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft(null);
        return;
      }
      const hours = Math.floor(diff / 3_600_000);
      const minutes = Math.floor((diff % 3_600_000) / 60_000);
      setTimeLeft(`${hours}h ${minutes}m`);
    };

    updateTime();
    const interval = window.setInterval(updateTime, 60_000);
    return () => window.clearInterval(interval);
  }, [offerStatus.active, offerStatus.expiresAt]);

  const starterPrice = useMemo(
    () => ({
      list: '$1,750',
      launch: '$1,450'
    }),
    []
  );

  const proPrice = useMemo(
    () => ({
      list: '$3,400',
      launch: '$2,950'
    }),
    []
  );

  const growthPrice = useMemo(
    () => ({
      list: '$600/mo',
      launch: '$520/mo (first 2 months)'
    }),
    []
  );

  const starterLink = offerStatus.active ? stripeLinks.starterLaunch : stripeLinks.starter;
  const proLink = offerStatus.active ? stripeLinks.proLaunch : stripeLinks.pro;
  const growthLink = offerStatus.active ? stripeLinks.growthLaunch : stripeLinks.growth;

  return (
    <section id="pricing" className="mt-24">
      <div className="container max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <h2 className="font-display text-3xl text-secondary">Pricing built for RevOps teams, not agencies</h2>
            <p className="max-w-2xl text-neutral-600">
              Choose the sprint to wipe out duplicates and enforce routing SLAs, then stay on for hygiene if you need a fractional
              operator. All payment links open a secure Stripe Checkout—no card data touches this site.
            </p>
          </div>
          {offerStatus.active && (
            <div className="rounded-2xl border border-accent bg-accent-soft px-5 py-3 text-sm font-semibold text-secondary shadow-card">
              Launch offer locks in for {timeLeft ?? 'under 96h'} · token ends at{' '}
              {offerStatus.expiresAt ? new Date(offerStatus.expiresAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : ''}
            </div>
          )}
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <PricingCard
            title="Starter Sprint"
            subtitle="14-Day CRM Cleanup + Lead Routing"
            price={starterPrice.list}
            launchPrice={offerStatus.active ? starterPrice.launch : undefined}
            ctaLabel={offerStatus.active ? 'Lock launch pricing' : 'Buy Starter Sprint'}
            href={starterLink}
            badge="Most popular"
            features={starterFeatures}
            extra={
              <div className="rounded-xl bg-neutral-100 p-4 text-sm text-neutral-600">
                <p>
                  Order bump: Mini-audit fast-track (24h turnaround) <span className="font-semibold text-secondary">+$199</span>
                </p>
                <a
                  href={stripeLinks.starterOrderBump}
                  className="mt-3 inline-flex text-xs font-semibold uppercase tracking-wide text-primary hover:underline"
                >
                  Add fast-track
                </a>
              </div>
            }
          />
          <PricingCard
            title="Growth + Hygiene"
            subtitle="Ongoing duplicate & routing support"
            price={growthPrice.list}
            launchPrice={offerStatus.active ? growthPrice.launch : undefined}
            ctaLabel={offerStatus.active ? 'Start at intro rate' : 'Subscribe now'}
            href={growthLink}
            features={growthFeatures}
            extra={
              <p className="text-xs text-neutral-500">
                Setup fee waived if purchased within 7 days of any sprint. Otherwise $250 invoiced separately.
              </p>
            }
          />
          <PricingCard
            title="Pro RevOps"
            subtitle="Advanced Routing & Attribution"
            price={proPrice.list}
            launchPrice={offerStatus.active ? proPrice.launch : undefined}
            ctaLabel={offerStatus.active ? 'Secure launch upgrade' : 'Buy Pro RevOps'}
            href={proLink}
            highlight
            features={proFeatures}
            extra={
              <div className="space-y-3 text-sm text-neutral-600">
                <p>
                  Includes first month of Growth + Hygiene. Upgrading from Starter later? Pay the delta via{' '}
                  <a href={stripeLinks.proUpgradeDelta} className="font-semibold text-primary hover:underline">
                    this upgrade link
                  </a>{' '}
                  (valid 14 days).
                </p>
                <ul className="space-y-2 rounded-xl bg-neutral-100 p-4">
                  <li className="text-xs">
                    Add-ons: Priority evening escalations (+$250/mo), extended volume (+$150), security pack (+$200).
                  </li>
                  <li className="text-xs">
                    Payment handled via Stripe Checkout · receipts include upgrade path.
                  </li>
                </ul>
              </div>
            }
          />
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <AddOnCard
            title="Priority evening escalations"
            price="+$250/mo"
            description="Same-evening response (Mon–Sat) when routing breaks after hours."
            href={stripeLinks.addOns.priorityEvening}
          />
          <AddOnCard
            title="Extended record volume"
            price="+$150 one-time"
            description="Process an extra 25k contacts/companies during the sprint."
            href={stripeLinks.addOns.volumePack}
          />
          <AddOnCard
            title="Security review pack"
            price="$200 one-time"
            description="DPA templates, user access matrix, and IP policy setup."
            href={stripeLinks.addOns.securityPack}
          />
        </div>
      </div>
    </section>
  );
}

type PricingCardProps = {
  title: string;
  subtitle: string;
  price: string;
  launchPrice?: string;
  href: string;
  ctaLabel: string;
  features: string[];
  extra?: React.ReactNode;
  highlight?: boolean;
  badge?: string;
};

function PricingCard({ title, subtitle, price, launchPrice, href, ctaLabel, features, extra, highlight, badge }: PricingCardProps) {
  return (
    <article
      className={clsx(
        'relative flex h-full flex-col rounded-3xl border border-neutral-200 bg-white p-8 shadow-card',
        highlight && 'border-primary shadow-lg'
      )}
    >
      {badge && (
        <span className="absolute right-6 top-6 rounded-full bg-primary-soft px-4 py-1 text-xs font-semibold uppercase tracking-wide text-secondary">
          {badge}
        </span>
      )}
      <header className="space-y-2 pb-6">
        <h3 className="font-display text-2xl text-secondary">{title}</h3>
        <p className="text-sm text-neutral-500">{subtitle}</p>
      </header>
      <div className="pb-6">
        <div className="flex items-baseline gap-3">
          <span className="font-display text-3xl text-secondary">{price}</span>
          {launchPrice && (
            <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent-foreground">
              {launchPrice}
            </span>
          )}
        </div>
      </div>
      <ul className="space-y-3 text-sm text-neutral-600">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2">
            <span aria-hidden="true" className="mt-1 inline-block h-2 w-2 rounded-full bg-primary" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-1 flex-col justify-end gap-4">
        <a
          href={href}
          className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {ctaLabel}
        </a>
        {extra}
      </div>
    </article>
  );
}

type AddOnCardProps = {
  title: string;
  price: string;
  description: string;
  href: string;
};

function AddOnCard({ title, price, description, href }: AddOnCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-card">
      <header className="space-y-1">
        <h4 className="font-display text-lg text-secondary">{title}</h4>
        <p className="text-sm text-neutral-500">{price}</p>
      </header>
      <p className="mt-3 flex-1 text-sm text-neutral-600">{description}</p>
      <a
        href={href}
        className="mt-5 inline-flex items-center justify-center rounded-full border border-primary px-4 py-2 text-xs font-semibold uppercase tracking-wide text-primary hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        Add via Stripe
      </a>
    </article>
  );
}
