import type { Metadata } from 'next';
import Script from 'next/script';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import clsx from 'clsx';

import './globals.css';
import { StickyCTA } from '@/components/StickyCTA';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body'
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-display'
});

const defaultTitle = 'CRM Data Cleanup & Lead Routing for U.S. SMBs | Mariano Viloria';
const defaultDescription =
  'After-hours CRM cleanup and lead routing sprints for HubSpot, Salesforce, and Pipedrive teams who cannot afford to drop another inbound lead.';

export const metadata: Metadata = {
  metadataBase: new URL('https://marianoviloria.com'),
  title: {
    default: defaultTitle,
    template: '%s | CRM Data Cleanup & Lead Routing'
  },
  description: defaultDescription,
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    type: 'website',
    url: 'https://marianoviloria.com',
    images: [
      {
        url: '/og-cover.png',
        width: 1200,
        height: 630,
        alt: 'CRM Data Cleanup & Lead Routing Sprint'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: defaultDescription
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={clsx(inter.variable, plusJakarta.variable)}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://marianoviloria.com" />
        <Script
          id="jsonld-professional-service"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              name: 'Mariano Viloria — CRM Cleanup & Lead Routing',
              url: 'https://marianoviloria.com',
              areaServed: {
                '@type': 'Country',
                name: 'United States'
              },
              founder: {
                '@type': 'Person',
                name: 'Mariano Viloria',
                address: {
                  '@type': 'PostalAddress',
                  addressCountry: 'CO',
                  addressLocality: 'Bogotá',
                  addressRegion: 'Bogotá D.C.'
                }
              },
              serviceType: 'CRM Data Cleanup and Lead Routing',
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                  opens: '18:00',
                  closes: '22:00'
                },
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Saturday', 'Sunday'],
                  opens: '09:00',
                  closes: '19:00'
                }
              ],
              makesOffer: [
                {
                  '@type': 'Offer',
                  name: 'Starter Sprint — 14-Day CRM Cleanup + Lead Routing',
                  price: '1750',
                  priceCurrency: 'USD'
                },
                {
                  '@type': 'Offer',
                  name: 'Pro RevOps — Advanced Routing & Attribution',
                  price: '3400',
                  priceCurrency: 'USD'
                }
              ]
            })
          }}
        />
      </head>
      <body className="bg-neutral-50 font-sans text-neutral-900 antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <StickyCTA />
        <main id="main" className="flex min-h-screen flex-col">
          {children}
        </main>
        <footer className="bg-neutral-900 py-10 text-sm text-neutral-200">
          <div className="container max-w-6xl space-y-4">
            <div className="font-display text-lg text-white">Mariano Viloria · CRM Data Cleanup + Lead Routing</div>
            <p>
              Carrera 7 #71-21, Bogotá D.C., Colombia · Serving United States SMB teams using HubSpot, Salesforce, and
              Pipedrive.
            </p>
            <p className="max-w-3xl text-neutral-400">
              You are receiving communications because you opted in for a CRM triage consult or downloaded one of our
              RevOps resources. Need to opt out? Visit the unsubscribe page or reply “unsubscribe.”
            </p>
            <div className="flex flex-wrap gap-6 text-neutral-400">
              <a href="/unsubscribe" className="hover:text-white focus-visible:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                Unsubscribe
              </a>
              <a
                href="mailto:hello@yourdomain.com"
                className="hover:text-white focus-visible:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                hello@yourdomain.com
              </a>
              <span>© {new Date().getFullYear()} Mariano Viloria</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
