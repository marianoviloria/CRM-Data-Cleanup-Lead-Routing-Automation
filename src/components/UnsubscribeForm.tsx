'use client';

import { useState } from 'react';

export default function UnsubscribeForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState<string>('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch('/api/unsubscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email })
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      setStatus('success');
      setMessage('You have been unsubscribed. It can take a few minutes for all systems to update.');
      setEmail('');
    } catch (error) {
      console.error(error);
      setStatus('error');
      setMessage('We could not process that email. Please retry or email hello@yourdomain.com.');
    }
  };

  return (
    <div className="mt-8 space-y-3">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:flex-row">
        <label className="sr-only" htmlFor="unsubscribe-email">
          Work email
        </label>
        <input
          id="unsubscribe-email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@company.com"
          className="input flex-1"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'loading' ? 'Processing…' : 'Unsubscribe me'}
        </button>
      </form>
      {message && (
        <p role={status === 'error' ? 'alert' : 'status'} className={`text-sm ${status === 'error' ? 'text-red-600' : 'text-secondary'}`}>
          {message}
        </p>
      )}
    </div>
  );
}
