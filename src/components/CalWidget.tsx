'use client';

import { useEffect, useState } from 'react';

const baseBookingUrl = process.env.NEXT_PUBLIC_CALCOM_BOOKING_URL ?? 'https://cal.com/mariano/15min';

type CalWidgetProps = {
  offerToken?: string;
};

export function CalWidget({ offerToken }: CalWidgetProps) {
  const [iframeUrl, setIframeUrl] = useState(baseBookingUrl);

  useEffect(() => {
    const url = new URL(baseBookingUrl);
    url.searchParams.set('embed', 'true');
    url.searchParams.set('layout', 'month_view');
    if (offerToken) {
      url.searchParams.set('offer', offerToken);
    }
    setIframeUrl(url.toString());
  }, [offerToken]);

  return (
    <section id="book" aria-label="Book a CRM triage call" className="mt-10">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl text-secondary">Pick a 15-minute slot after 6pm (Bogotá)</h2>
          <p className="text-sm text-neutral-500">
            Google Calendar-aware booking · buffers enforced · 2 hour minimum notice · 14 days out max.
          </p>
        </div>
        <a
          href={baseBookingUrl}
          className="inline-flex items-center justify-center rounded-full border border-primary px-4 py-2 text-sm font-semibold text-primary hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Open in new tab
        </a>
      </div>
      <div className="overflow-hidden rounded-3xl border border-neutral-200 shadow-card">
        <iframe
          src={iframeUrl}
          title="Cal.com booking widget"
          className="h-[680px] w-full"
          loading="lazy"
          allow="camera; microphone; fullscreen;"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
