'use client';

import { useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';

const bookingUrl = process.env.NEXT_PUBLIC_CALCOM_BOOKING_URL ?? 'https://cal.com/mariano/15min';
const starterLink = process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER_STD ?? '#starter-checkout';

export function StickyCTA() {
  const [heroInView, setHeroInView] = useState(true);
  const bookingHref = bookingUrl;
  const starterHref = starterLink;

  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector('[data-hero]');
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 120;
      setHeroInView(inView);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const topCta = useMemo(() => (
    <div className="sticky top-0 z-40 hidden w-full bg-white/90 shadow-sm backdrop-blur supports-backdrop:flex">
      <div className="container flex items-center justify-between py-3">
        <span className="font-display text-sm uppercase tracking-wide text-secondary-foreground">
          CRM cleanup + routing sprint led by Mariano Viloria
        </span>
        <div className="flex items-center gap-3">
          <a
            href={bookingHref}
            data-cta="sticky-book"
            className="rounded-full border border-primary bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-md transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Book mini-audit
          </a>
          <a
            href={starterHref}
            data-cta="sticky-buy"
            className="rounded-full border border-neutral-200 px-5 py-2 text-sm font-semibold text-secondary hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Buy now
          </a>
        </div>
      </div>
    </div>
  ), [bookingHref, starterHref]);

  return (
    <>
      {topCta}
      <div
        className={clsx(
          'fixed inset-x-0 bottom-0 z-40 bg-white/95 p-3 shadow-lg transition-transform duration-200 sm:hidden',
          heroInView ? 'translate-y-full' : 'translate-y-0'
        )}
        aria-hidden={heroInView}
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="font-display text-sm text-secondary">Book or start the sprint</div>
            <div className="text-xs text-neutral-500">Availability after 6pm Colombia</div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={bookingHref}
              data-cta="sticky-book-mobile"
              className="rounded-full bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-wide text-primary-foreground shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Book
            </a>
            <a
              href={starterHref}
              data-cta="sticky-buy-mobile"
              className="rounded-full border border-neutral-200 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Buy
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
