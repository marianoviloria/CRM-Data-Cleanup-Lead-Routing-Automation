import UnsubscribeForm from '@/components/UnsubscribeForm';

export default function UnsubscribePage() {
  return (
    <div className="container max-w-3xl py-20">
      <h1 className="font-display text-4xl text-secondary">Manage your subscription</h1>
      <p className="mt-4 text-neutral-600">
        Enter your work email below and we&rsquo;ll immediately mark you as unsubscribed. You will stop receiving the follow-up cadence
        and any launch-offer reminders. If you have multiple addresses, submit each one.
      </p>
      <UnsubscribeForm />
      <p className="mt-6 text-sm text-neutral-500">
        Need manual help? Reply to any email with “unsubscribe” or reach Mariano directly at hello@yourdomain.com.
      </p>
    </div>
  );
}
