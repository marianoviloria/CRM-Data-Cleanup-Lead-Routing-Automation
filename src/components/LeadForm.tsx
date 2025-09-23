'use client';

import { useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';

const crmOptions = ['HubSpot', 'Salesforce', 'Pipedrive', 'Other'] as const;
const pains = [
  { id: 'duplicates', label: 'Duplicates clogging routing' },
  { id: 'no-owner', label: 'Leads without an owner' },
  { id: 'slow-response', label: 'Slow first response times' },
  { id: 'bounces', label: 'Email bounces or bad domains' },
  { id: 'routing-fairness', label: 'Unfair or random lead routing' }
];

type LeadFormProps = {
  context?: 'hero' | 'mid-page';
  onSuccess?: (offerToken?: string) => void;
};

type FormState = 'idle' | 'loading' | 'success' | 'error';

type OfferResponse = {
  offer_token?: string;
  offer_expires_at?: string;
};

export function LeadForm({ context = 'hero', onSuccess }: LeadFormProps) {
  const [status, setStatus] = useState<FormState>('idle');
  const [message, setMessage] = useState<string | null>(null);
  const [utmParams, setUtmParams] = useState<Record<string, string>>({});
  const [selectedPains, setSelectedPains] = useState<string[]>([]);

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const utm: Record<string, string> = {};
    ['utm_source', 'utm_medium', 'utm_campaign'].forEach((key) => {
      const value = searchParams.get(key);
      if (value) utm[key] = value;
    });
    const source = searchParams.get('source');
    if (source) utm.source = source;
    setUtmParams(utm);
  }, []);

  const buttonLabel = useMemo(() => {
    if (status === 'loading') return 'Submitting…';
    if (status === 'success') return 'Submitted';
    return context === 'hero' ? 'Send triage request' : 'Fast-track my routing';
  }, [context, status]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('loading');
    setMessage(null);

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      console.error('Missing Supabase configuration');
      setStatus('error');
      setMessage('Configuration error — please email hello@yourdomain.com while we fix the form.');
      return;
    }

    const formData = new FormData(event.currentTarget);
    const body = Object.fromEntries(formData.entries()) as Record<string, unknown>;
    const painLabels = pains
      .filter((pain) => selectedPains.includes(pain.id))
      .map((pain) => pain.label);

    body.biggest_pain = painLabels;
    body.utm_source = utmParams.utm_source ?? (body.utm_source as string) ?? '';
    body.utm_medium = utmParams.utm_medium ?? (body.utm_medium as string) ?? '';
    body.utm_campaign = utmParams.utm_campaign ?? (body.utm_campaign as string) ?? '';
    body.source = utmParams.source ?? (body.source as string) ?? 'landing-page';

    if (body.monthly_leads === '') {
      delete body.monthly_leads;
    }

    try {
      const response = await fetch(`${supabaseUrl}/functions/v1/form_submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${supabaseKey}`
        },
        body: JSON.stringify(body)
      });

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      const data: OfferResponse = await response.json();
      setStatus('success');
      setMessage('Thanks! Watch your inbox for the audit outline and pick a time below.');
      onSuccess?.(data.offer_token);
      event.currentTarget.reset();
      setSelectedPains([]);

      const toast = document.getElementById('form-success-toast');
      toast?.classList.add('toast-enter');
      window.setTimeout(() => toast?.classList.remove('toast-enter'), 8000);
    } catch (error) {
      console.error(error);
      setStatus('error');
      setMessage('Something went wrong. Please retry or email hello@yourdomain.com.');
    }
  };

  return (
    <div className={clsx('rounded-3xl border border-neutral-200 bg-white p-6 shadow-card backdrop-blur-md', context === 'hero' ? 'lg:p-8' : 'lg:p-10')}>
      <div className="mb-6 space-y-1">
        <h3 className="font-display text-xl text-secondary">Reserve the 15-minute CRM triage</h3>
        <p className="text-sm text-neutral-500">
          Mariano reviews your data model before the call. We only email what you opted into.
        </p>
      </div>
      <form className="grid gap-4" onSubmit={handleSubmit} aria-label="CRM triage request form">
        <div>
          <label htmlFor={`${context}-name`} className="label">
            Name
          </label>
          <input
            id={`${context}-name`}
            name="name"
            required
            autoComplete="name"
            className="input"
            placeholder="Taylor Ops"
          />
        </div>
        <div>
          <label htmlFor={`${context}-email`} className="label">
            Work email
          </label>
          <input
            id={`${context}-email`}
            name="work_email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            className="input"
            placeholder="ops@company.com"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${context}-company`} className="label">
              Company
            </label>
            <input id={`${context}-company`} name="company" className="input" placeholder="Acme Renewables" />
          </div>
          <div>
            <label htmlFor={`${context}-crm`} className="label">
              CRM
            </label>
            <select id={`${context}-crm`} name="crm_used" className="input" defaultValue="HubSpot">
              {crmOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${context}-monthly-leads`} className="label">
              Monthly inbound leads
            </label>
            <input
              id={`${context}-monthly-leads`}
              name="monthly_leads"
              type="number"
              min={0}
              step={5}
              className="input"
              placeholder="120"
            />
          </div>
          <div>
            <label htmlFor={`${context}-timezone`} className="label">
              Team timezone
            </label>
            <input
              id={`${context}-timezone`}
              name="timezone"
              className="input"
              defaultValue="America/New_York"
              placeholder="America/New_York"
            />
          </div>
        </div>
        <fieldset>
          <legend className="label mb-2">Biggest pain right now</legend>
          <div className="flex flex-wrap gap-2">
            {pains.map((pain) => {
              const isSelected = selectedPains.includes(pain.id);
              return (
                <button
                  type="button"
                  key={pain.id}
                  onClick={() =>
                    setSelectedPains((prev) =>
                      prev.includes(pain.id) ? prev.filter((id) => id !== pain.id) : [...prev, pain.id]
                    )
                  }
                  className={clsx(
                    'rounded-full border px-3 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                    isSelected ? 'border-primary bg-primary-soft text-secondary' : 'border-neutral-200 text-neutral-600'
                  )}
                  aria-pressed={isSelected}
                >
                  {pain.label}
                </button>
              );
            })}
          </div>
        </fieldset>
        <div>
          <label htmlFor={`${context}-notes`} className="label">
            Notes (optional)
          </label>
          <textarea
            id={`${context}-notes`}
            name="notes"
            rows={3}
            className="input"
            placeholder="Current backlog, special routing rules, tools involved"
          />
        </div>
        <input type="hidden" name="source" value={utmParams.source ?? 'landing-page'} />
        <input type="hidden" name="utm_source" value={utmParams.utm_source ?? ''} />
        <input type="hidden" name="utm_medium" value={utmParams.utm_medium ?? ''} />
        <input type="hidden" name="utm_campaign" value={utmParams.utm_campaign ?? ''} />
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-base font-semibold text-primary-foreground shadow-lg transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={status === 'loading'}
        >
          {buttonLabel}
        </button>
        <p className="text-xs text-neutral-500">
          By submitting you consent to receive the five-message cadence and related service updates. Unsubscribe anytime.
        </p>
      </form>
      {message && (
        <div
          id="form-success-toast"
          role={status === 'error' ? 'alert' : 'status'}
          className={clsx(
            'mt-4 rounded-xl border px-4 py-3 text-sm',
            status === 'error'
              ? 'border-red-200 bg-red-50 text-red-700'
              : 'border-primary bg-primary-soft text-secondary'
          )}
        >
          {message}
        </div>
      )}
    </div>
  );
}
