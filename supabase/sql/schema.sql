-- Schema for CRM Data Cleanup + Lead Routing platform
create extension if not exists "uuid-ossp";

create type crm_type as enum ('HubSpot', 'Salesforce', 'Pipedrive', 'Other');
create type lead_status as enum ('NEW', 'NURTURING', 'BOOKED', 'PAID', 'UNSUB', 'BOUNCED', 'DO_NOT_CONTACT');
create type event_type as enum ('FORM_SUBMIT', 'EMAIL_SENT', 'EMAIL_OPEN', 'EMAIL_CLICK', 'BOOKED', 'PAID', 'UNSUB', 'BOUNCE', 'ERROR');

create table if not exists leads (
  id uuid primary key default uuid_generate_v4(),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  source text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  name text,
  work_email text unique,
  company text,
  crm_used crm_type default 'HubSpot',
  monthly_leads int,
  biggest_pain text[] default array[]::text[],
  notes text,
  status lead_status default 'NEW',
  last_email_step int default 0,
  next_run_at timestamptz,
  timezone text default 'America/Bogota',
  offer_token text,
  offer_expires_at timestamptz,
  constraint work_email_format check (position('@' in work_email) > 1)
);

create table if not exists events (
  id uuid primary key default uuid_generate_v4(),
  lead_id uuid references leads(id) on delete cascade,
  type event_type not null,
  meta jsonb default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists email_templates (
  id serial primary key,
  step int unique not null,
  subject text not null,
  preheader text,
  html text not null,
  text_version text not null,
  delay_hours int not null default 24
);

create table if not exists settings (
  key text primary key,
  value jsonb not null
);

create index if not exists leads_status_next_run_idx on leads (status, next_run_at);
create index if not exists leads_offer_token_idx on leads (offer_token);
create index if not exists events_lead_id_idx on events (lead_id);

alter table leads enable row level security;
alter table events enable row level security;

create policy "Allow service role full access" on leads
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

create policy "Allow service role full access" on events
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

-- Public submissions go through the form_submit edge function using service key; no direct RLS policy for anon.

