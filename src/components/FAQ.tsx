const faqs = [
  {
    question: 'Will you need admin access to our CRM?',
    answer:
      'Yes, temporary admin access is required to configure routing, workflows, and hygiene scripts. Access is time-boxed, logged in Supabase, and we provide a permissions matrix for ongoing management.'
  },
  {
    question: 'How do you prevent breaking existing automation?',
    answer:
      'Every change is staged in a sandbox or cloned workflow first. You approve each sequence with a Loom walkthrough. Rollbacks are documented, and we log all actions to the events table for traceability.'
  },
  {
    question: 'What if we already have an internal RevOps person?',
    answer:
      'Perfect—Mariano partners closely with internal ops. We deliver the cleanup, routing logic, and documentation so your team can iterate without constant consulting retainers.'
  },
  {
    question: 'Can we pause the cadence or unsubscribe?',
    answer:
      'Every email includes an unsubscribe link pointing to /unsubscribe. Leads marked as UNSUB skip the cadence worker automatically.'
  },
  {
    question: 'Do you support CRMs beyond HubSpot, Salesforce, and Pipedrive?',
    answer:
      'Other CRMs are evaluated during the audit. If the platform supports robust APIs and routing logic, we scope a custom engagement or refer you to a specialist.'
  }
];

export function FAQ() {
  return (
    <section className="py-24" aria-labelledby="faq-heading">
      <div className="container max-w-5xl">
        <div className="mb-10 max-w-3xl space-y-3">
          <h2 id="faq-heading" className="font-display text-3xl text-secondary">
            FAQs from RevOps teams who value accuracy over volume
          </h2>
          <p className="text-neutral-600">
            If you still have questions, reply to hello@yourdomain.com or grab the next evening slot via Cal.com.
          </p>
        </div>
        <dl className="space-y-6">
          {faqs.map((faq) => (
            <div key={faq.question} className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-card">
              <dt className="font-display text-xl text-secondary">{faq.question}</dt>
              <dd className="mt-3 text-sm text-neutral-600">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
