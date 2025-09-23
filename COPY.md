# CRM Data Cleanup + Lead Routing — Strategic Notes

## Design Insights
Researching high-performing B2B RevOps landing pages (examples studied: RevPartners, Go Nimbly, and CaliberMind) surfaced repeatable conversion patterns:
- **Hero density with immediate action**: top 600px typically combine problem statement, proof metric, and an action form. Embedding the scheduler beside the form removes a click and keeps urgency high for busy operators.
- **Trust signals above the fold**: logo strips and quantified outcomes appear before scrolling; testimonials reappear near pricing to reinforce value before checkout.
- **Contrasting sticky CTAs**: persistent book/purchase buttons that follow mobile users increased conversion in observed pages. They remain visible yet minimal to avoid crowding copy.
- **Validation feedback**: inline form feedback and post-submit microcopy (e.g., “audit outline within 24h”) reassure decision-makers who fear bot-like automation.
- **Dark-on-light palettes with sharp accent**: most RevOps brands rely on navy/blue primaries with orange or teal accents for urgency; high contrast improves clarity for data-heavy messaging.

## Color Systems
Both palettes meet WCAG AA contrast on primary surfaces.

### Focused Navy (default)
- Primary: `#1341A3`
- Primary Foreground: `#FFFFFF`
- Primary Soft: `rgba(19, 65, 163, 0.12)`
- Secondary: `#101827`
- Secondary Foreground: `#F8FAFC`
- Accent: `#F97316`
- Accent Foreground: `#111827`
- Accent Soft: `rgba(249, 115, 22, 0.16)`

### Modern Slate (alternate)
Activate by adding `.theme-modern-slate` to `<html>`.
- Primary: `#2563EB`
- Primary Foreground: `#F8FAFC`
- Primary Soft: `rgba(37, 99, 235, 0.14)`
- Secondary: `#0F172A`
- Secondary Foreground: `#F1F5F9`
- Accent: `#22D3EE`
- Accent Foreground: `#083344`
- Accent Soft: `rgba(34, 211, 238, 0.18)`

## Typography
- Display: Plus Jakarta Sans (tight tracking for headlines)
- Body: Inter (16px base, 1.6 line-height)
- Buttons/labels: uppercase, letter-spacing 0.08em for scannability.
- Focus rings use `rgba(19,65,163,0.35)` and meet 3:1 contrast.

## Hero Variants (A/B/C)
| Variant | Layout | Headline | Subhead | Primary CTA | When to Use |
| --- | --- | --- | --- | --- | --- |
| A (`variant=a`) | Form left, copy right | “Stop losing inbound deals after 6pm — fix routing in 14 days” | Highlights after-hours availability and 14-day sprint. | “Book evening triage” | Use when paid traffic mentions “after-hours” or “night shift” pain points; form-first layout captures intent before scanning proof. |
| B (default) | Copy left, form right | “Evening CRM cleanup + routing sprints for overworked RevOps teams” | Emphasizes capacity relief and speed. | “Book evening triage” | Works for organic/search—story first, form second to earn trust. |
| C (`variant=c`) | Stacked (copy → form → calendar) | “After-hours CRM cleanup that makes every lead count” | Reinforces on-call support plus embedded Cal widget. | “Book evening triage” | Deploy for mobile-heavy audiences or when embedding on partner microsites where vertical flow performs better. |

## Pricing Architecture & Insights from Market Scan
Public signals (Upwork RevOps gigs $75–$150/hr, HubSpot partner cleanup projects $1.2k–$3.5k, LinkedIn contractors quoting $600/mo hygiene retainers) informed the tiers:
- **Starter Sprint — $1,750 list ($1,450 launch)**: 14-day cleanup + routing foundation for up to 25k records. Includes dedupe, validation, routing failsafes, dashboards, Loom handoff, 30-day warranty. Optional $199 fast-track add-on for 24h audit.
- **Growth + Hygiene — $600/mo (intro $520/mo first 2 months)**: Ongoing duplicate sweeps, weekly hygiene, routing audits, mini reporting, 48-hour tweaks, shared Slack channel. Setup fee waived within 7 days of Sprint purchase.
- **Pro RevOps — $3,400 list ($2,950 launch)**: Starter deliverables plus multi-pipeline weighted routing, attribution cleanup, executive dashboards, and first month of Growth included. Upgrade delta link allows Starter buyers to upgrade within 14 days at price difference minus $100 credit.
- **Add-ons**: Priority evening escalations (+$250/mo), Extended volume (+$150 one-time), Security review (+$200 one-time).
- **Ethical urgency**: Launch discount locked to per-lead `offer_token` for 96h. If the token is expired the UI automatically hides discount CTAs.

## Copy Blocks & Key Messages
- **Problem**: Duplicates and slow routing create leakage after U.S. business hours when ops teams log off. First-response delays cost pipeline.
- **Agitation**: Without a cleanup, leads sit unowned overnight; SDR queues clog, and exec dashboards mistrust attribution.
- **Solution**: Mariano operates evenings (America/Bogotá) to clean data, rebuild routing rules, enforce SLAs, and deliver dashboards without adding headcount.
- **Proof**: Metrics placeholders (96% duplicate reduction, 98% routing SLA hit, -11m first-response). Testimonials emphasise after-hours responsiveness.
- **Offer**: 15-min Cal.com mini-audit + optional immediate Stripe checkout. Launch offer countdown tied to `offer_token`.

## Email Cadence Overview
Stored in `email_templates` (see `supabase/sql/email_templates_seed.sql`). Each email includes:
1. **Email 0** (immediate): Confirmation, booking link, and Stripe checkout. Launch expiry reminder.
2. **Email 1** (24h): Revenue leakage calculator + CTA to book/start.
3. **Email 2** (48h): Playbook snippet with micro-win, plus Pro upsell mention.
4. **Email 3** (72h): Objection handling (access, rollback, support, warranty).
5. **Email 4** (96h): Last-call reminder, hides discount when expired.
All templates include unsubscribe link to `/unsubscribe`.

## Cal.com Configuration Checklist
- Event: “15-Minute CRM Triage”
- Duration: 15 minutes
- Timezone: America/Bogotá
- Availability: Mon–Fri 18:00–22:00, Sat/Sun 09:00–13:00 & 16:00–19:00
- Buffers: 10 min before/after
- Notice: min 2 hours, max 14 days out
- Location: Google Meet auto-generated
- Intake questions: CRM used, monthly inbound leads (range), biggest pain (checkboxes), anything else.
- Webhook: POST to `/functions/v1/calcom_webhook` with `x-cal-signature` header containing `CALCOM_WEBHOOK_SECRET`.

## Automation Flow
1. **Landing page** → `LeadForm` posts to `form_submit` edge function.
2. `form_submit` upserts lead, logs `FORM_SUBMIT`, generates `offer_token`, sends Email #0, schedules next email.
3. **Scheduled job**: `cadence_worker` runs every 30–60 minutes, sending the next email if `next_run_at` has passed.
4. **Cal.com webhook** updates status to `BOOKED` and stops cadence.
5. **Stripe webhooks** (configure separately) should set status to `PAID` and redirect to `/thank-you` with `session_id`.
6. **Email provider webhooks** call `email_webhooks` to mark bounces/unsubscribes and stop cadence.

## Analytics & Logging
- All critical actions insert into `events` table (`type`, `meta`).
- Front-end dispatches custom `document` events (`lead:submitted`, `lead:error`) for optional analytics wiring.
- Sticky CTAs instrumented for conversion tracking via data attributes (`data-cta="sticky-book"`, etc.).

## A/B Testing Notes
- Variant A (form-first) should run with paid retargeting segments who already trust Mariano; form friction is lower.
- Variant B (default) emphasises storytelling for cold traffic. Keep hero metrics visible to replace the missing social proof from ads.
- Variant C (stacked) is optimized for mobile/email landers where vertical flow is critical; ensure screenshot preview uses this variant if embedded in newsletters.
