import { LeadForm } from './LeadForm';

export function MidPageCTA() {
  return (
    <section className="container my-24 grid gap-10 rounded-3xl bg-gradient-to-br from-white via-white to-primary-soft/60 p-10 shadow-card lg:grid-cols-2 lg:items-center">
      <div className="space-y-4">
        <h2 className="font-display text-3xl text-secondary">Need eyes on your routing backlog this week?</h2>
        <p className="text-neutral-600">
          Drop a few notes about the mess you&rsquo;re dealing with. Mariano reviews every submission personally after 6pm Bogotá time
          and replies with a quick-win loom or a direct booking link.
        </p>
        <ul className="space-y-2 text-sm text-neutral-600">
          <li>• Response within 12 hours (Mon–Sat)</li>
          <li>• No marketing automation—just the five-email cadence you agree to</li>
          <li>• Option to skip the call and go straight to Stripe checkout</li>
        </ul>
      </div>
      <LeadForm context="mid-page" />
    </section>
  );
}
