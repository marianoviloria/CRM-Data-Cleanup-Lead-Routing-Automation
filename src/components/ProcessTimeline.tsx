const steps = [
  {
    title: 'Book or purchase',
    description:
      'Submit the triage form or purchase a sprint. Booking availability is weekdays after 6pm and weekends during daytime Bogota hours. Stripe Checkout collects payment securely.'
  },
  {
    title: 'Audit & alignment',
    description:
      'Within 24 hours Mariano sends an audit outline and access checklist. You approve scope, confirm record volume, and choose routing success metrics.'
  },
  {
    title: 'Cleanup & routing build',
    description:
      'Data hygiene scripts run nightly while routing logic is configured with failsafes. You receive loom walkthroughs and rollback plans for each change.'
  },
  {
    title: 'Launch & handoff',
    description:
      'We launch with a mini-war-room, monitor first-response SLAs, and train your team. Growth + Hygiene subscribers get ongoing duplicate suppression.'
  }
];

export function ProcessTimeline() {
  return (
    <section className="bg-neutral-900 py-24 text-neutral-100" aria-labelledby="process-heading">
      <div className="container max-w-5xl">
        <div className="mb-12 max-w-2xl space-y-3">
          <h2 id="process-heading" className="font-display text-3xl text-white">
            How the sprint runs in 14 focused days
          </h2>
          <p className="text-neutral-300">
            Clear checkpoints keep stakeholders aligned. Every step is documented so you can maintain the build—or upgrade to Pro
            without rework.
          </p>
        </div>
        <ol className="space-y-6">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-semibold text-primary-foreground">
                  {index + 1}
                </span>
                <div className="space-y-2">
                  <h3 className="font-display text-2xl text-white">{step.title}</h3>
                  <p className="text-sm text-neutral-200">{step.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
