const testimonials = [
  {
    quote:
      'We went from 41% of leads missing an owner overnight to under 3 minutes to assignment—without adding headcount.',
    name: 'Olivia Chen',
    title: 'Head of Growth, Brightline Health',
    metric: '+19% win rate in 60 days'
  },
  {
    quote: 'Mariano handed us a routing playbook we could maintain. Nightly hygiene caught 1,200 duplicates before sales noticed.',
    name: 'Marcus Alvarez',
    title: 'RevOps Lead, Atlas Solar',
    metric: '1,200 duplicates auto-suppressed'
  },
  {
    quote: 'The after-hours availability is real—we fixed an SDR queue at 9pm ET before it cost us a live webinar cohort.',
    name: 'Priya Patel',
    title: 'Director of Sales Ops, Northwind FinTech',
    metric: 'FRT down to 4m 12s'
  }
];

export function Testimonials() {
  return (
    <section className="py-24" aria-labelledby="testimonials-heading">
      <div className="container max-w-6xl">
        <div className="mb-10 max-w-3xl space-y-3">
          <h2 id="testimonials-heading" className="font-display text-3xl text-secondary">
            Operators trust Mariano when the CRM is bleeding revenue
          </h2>
          <p className="text-neutral-600">
            Every engagement includes metrics you can share with leadership: before/after routing speed, duplicate burn-down, and
            audit-ready documentation for RevOps continuity.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.name} className="rounded-3xl border border-neutral-200 bg-white p-8 shadow-card">
              <blockquote className="text-lg text-secondary">“{testimonial.quote}”</blockquote>
              <figcaption className="mt-6 text-sm text-neutral-500">
                <div className="font-semibold text-secondary">{testimonial.name}</div>
                <div>{testimonial.title}</div>
                <div className="mt-3 inline-flex rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold uppercase tracking-wide text-secondary">
                  {testimonial.metric}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
