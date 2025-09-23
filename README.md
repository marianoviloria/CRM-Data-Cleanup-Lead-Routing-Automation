# CRM Data Cleanup + Lead Routing Automation

Landing page + lightweight CRM follow-up workflow for Mariano Viloria. Built with Next.js (App Router), Tailwind CSS, Supabase, Cal.com, Stripe, and Resend/Brevo.

## Tech Stack
- **Frontend**: Next.js 14, React 18, Tailwind CSS 3
- **Scheduling**: Cal.com embed + booking link
- **Emails & Data**: Supabase tables + edge functions (`form_submit`, `cadence_worker`, `calcom_webhook`, `email_webhooks`)
- **Payments**: Stripe Checkout/Payment Links (environment variables used to inject URLs)
- **Email Delivery**: Resend (default) or Brevo via `EMAIL_PROVIDER`

## Local Development
1. Copy `.env.example` to `.env.local` and populate with Supabase, Cal.com, Stripe, and email credentials.
2. Install dependencies (requires internet access):
   ```bash
   npm install
   npm run dev
   ```
3. Visit `http://localhost:3000`.

> Note: In restricted environments where npm packages cannot be fetched, code still compiles on Vercel once dependencies are installed during deployment.

## Supabase Setup
1. Run `supabase/sql/schema.sql` to create tables and enums.
2. Seed default email templates with `supabase/sql/email_templates_seed.sql`.
3. Deploy edge functions:
   ```bash
   supabase functions deploy form_submit
   supabase functions deploy cadence_worker
   supabase functions deploy calcom_webhook
   supabase functions deploy email_webhooks
   ```
4. Schedule `cadence_worker` every 30 minutes via Supabase scheduled tasks.

## Environment Variables
See `.env.example` for the full list. Key values:
- `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `CALCOM_BOOKING_URL`, `CALCOM_WEBHOOK_SECRET`
- Stripe payment links (`NEXT_PUBLIC_STRIPE_LINK_*`)
- Email provider credentials (`RESEND_API_KEY` or `BREVO_API_KEY`)

## Folder Structure Highlights
- `src/app/page.tsx` — landing page with hero, forms, calculator, pricing, testimonials, FAQ.
- `src/components` — modular UI components (forms, calculator, pricing, sticky CTA, etc.).
- `src/lib` — helper modules for Supabase, Stripe links, offer verification, email abstraction.
- `supabase/functions` — edge function source code for form submission, cadence emails, and webhooks.
- `COPY.md` — copywriting, design guidelines, and pricing strategy reference.

## Accessibility & Compliance
- Semantic HTML landmarks, skip link, focus states, reduced motion support.
- CAN-SPAM-compliant footer and `/unsubscribe` route (updates lead status via Supabase).
- Offer urgency enforced via per-lead `offer_token` and expiry handling in both UI and edge functions.

## Testing Checklist
- `LeadForm` requires `NEXT_PUBLIC_SUPABASE_*` and a deployed `form_submit` function.
- Sticky CTAs link to Cal.com/Stripe based on environment variables.
- Offer verification gracefully degrades if Supabase service key is not present.

Deploy to Vercel/Netlify with Node 18+; ensure environment variables are configured in the hosting dashboard.
