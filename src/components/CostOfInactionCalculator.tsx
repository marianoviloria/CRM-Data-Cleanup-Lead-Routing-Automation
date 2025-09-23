'use client';

import { useMemo, useState } from 'react';

export function CostOfInactionCalculator() {
  const [monthlyLeads, setMonthlyLeads] = useState(180);
  const [duplicateRate, setDuplicateRate] = useState(12);
  const [firstResponseDelay, setFirstResponseDelay] = useState(18);
  const [avgDealSize, setAvgDealSize] = useState(4800);
  const [closeRate, setCloseRate] = useState(28);

  const results = useMemo(() => {
    const leads = Math.max(monthlyLeads, 0);
    const dupLoss = leads * (duplicateRate / 100);
    const slowLossMultiplier = firstResponseDelay <= 5 ? 0 : Math.min((firstResponseDelay - 5) * 0.04, 0.6);
    const slowLossLeads = leads * slowLossMultiplier;
    const netLostDeals = (dupLoss + slowLossLeads) * (closeRate / 100);
    const revenueLeak = netLostDeals * avgDealSize;
    const projectedFRT = Math.max(firstResponseDelay - 12, 3);

    return {
      dupLoss: dupLoss.toFixed(1),
      slowLossLeads: slowLossLeads.toFixed(1),
      netLostDeals: netLostDeals.toFixed(1),
      revenueLeak: Math.round(revenueLeak),
      projectedFRT
    };
  }, [monthlyLeads, duplicateRate, firstResponseDelay, avgDealSize, closeRate]);

  return (
    <section className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card lg:p-10" aria-labelledby="coi-heading">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h3 id="coi-heading" className="font-display text-2xl text-secondary">
            Cost of inaction calculator
          </h3>
          <p className="max-w-2xl text-sm text-neutral-500">
            Adjust the sliders to estimate how many deals slip every month before routing or first-response issues are fixed.
          </p>
        </div>
        <div className="rounded-full bg-primary-soft px-4 py-2 text-xs font-semibold uppercase tracking-wide text-secondary">
          Typical cleanup pays for itself in {Math.max(1, Math.round(4800 / Math.max(1, results.revenueLeak || 1)))} weeks
        </div>
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <form className="grid gap-6" aria-label="Cost of inaction inputs">
          <CalculatorInput
            label="Monthly inbound leads"
            value={monthlyLeads}
            min={0}
            max={500}
            step={10}
            onChange={setMonthlyLeads}
            suffix="leads"
          />
          <CalculatorInput
            label="Duplicate rate"
            value={duplicateRate}
            min={0}
            max={50}
            step={1}
            onChange={setDuplicateRate}
            suffix="%"
          />
          <CalculatorInput
            label="First response delay"
            value={firstResponseDelay}
            min={1}
            max={60}
            step={1}
            onChange={setFirstResponseDelay}
            suffix="min"
          />
          <CalculatorInput
            label="Average deal size"
            value={avgDealSize}
            min={500}
            max={15000}
            step={100}
            onChange={setAvgDealSize}
            prefix="$"
          />
          <CalculatorInput
            label="Close rate"
            value={closeRate}
            min={5}
            max={70}
            step={1}
            onChange={setCloseRate}
            suffix="%"
          />
        </form>
        <div className="space-y-5">
          <div className="rounded-2xl bg-neutral-900 p-6 text-neutral-50">
            <h4 className="font-display text-lg">Estimated leakage this month</h4>
            <dl className="mt-4 grid grid-cols-1 gap-4 text-sm">
              <div>
                <dt className="text-neutral-400">Leads lost to duplicates</dt>
                <dd className="text-2xl font-semibold">{results.dupLoss}</dd>
              </div>
              <div>
                <dt className="text-neutral-400">Leads who never heard back in time</dt>
                <dd className="text-2xl font-semibold">{results.slowLossLeads}</dd>
              </div>
              <div>
                <dt className="text-neutral-400">Deals slipping monthly</dt>
                <dd className="text-2xl font-semibold">{results.netLostDeals}</dd>
              </div>
              <div>
                <dt className="text-neutral-400">Revenue at risk</dt>
                <dd className="text-3xl font-semibold text-accent">${results.revenueLeak.toLocaleString()}</dd>
              </div>
            </dl>
          </div>
          <div className="rounded-2xl border border-neutral-200 p-6">
            <h4 className="font-display text-lg text-secondary">What changes with the sprint?</h4>
            <ul className="mt-4 space-y-3 text-sm text-neutral-600">
              <li>
                <span className="font-semibold text-secondary">First response target:</span> under {results.projectedFRT} minutes with
                SMS + Slack failsafes.
              </li>
              <li>
                <span className="font-semibold text-secondary">Duplicate rate:</span> <span className="text-primary">&lt; 2%</span> after
                normalization + validation.
              </li>
              <li>
                <span className="font-semibold text-secondary">Routing SLA:</span> owner assigned within 10 minutes or rerouted to
                evening desk.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

type CalculatorInputProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  prefix?: string;
  suffix?: string;
};

function CalculatorInput({ label, value, min, max, step, onChange, prefix, suffix }: CalculatorInputProps) {
  return (
    <label className="flex flex-col gap-3 text-sm text-neutral-500">
      <span className="font-medium text-secondary">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="accent-primary h-2 w-full cursor-pointer appearance-none rounded-full bg-neutral-200"
      />
      <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-secondary">
        {prefix}
        {value}
        {suffix}
      </span>
    </label>
  );
}
