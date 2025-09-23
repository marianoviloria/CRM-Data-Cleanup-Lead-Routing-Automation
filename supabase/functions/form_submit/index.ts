// deno-lint-ignore-file no-explicit-any
import { serve } from 'https://deno.land/std@0.224.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.46.1';
import { z } from 'https://deno.land/x/zod@v3.23.8/mod.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
};

const leadSchema = z.object({
  name: z.string().min(2),
  work_email: z.string().email(),
  company: z.string().optional(),
  crm_used: z.enum(['HubSpot', 'Salesforce', 'Pipedrive', 'Other']).default('HubSpot'),
  monthly_leads: z.coerce.number().optional(),
  biggest_pain: z.array(z.string()).optional(),
  notes: z.string().optional(),
  source: z.string().optional(),
  utm_source: z.string().optional(),
  utm_medium: z.string().optional(),
  utm_campaign: z.string().optional(),
  timezone: z.string().optional()
});

const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const supabase = createClient(supabaseUrl, serviceRoleKey);

const bookingLink = Deno.env.get('CALCOM_BOOKING_URL') ?? 'https://cal.com/mariano/15min';
const appBaseUrl = Deno.env.get('APP_BASE_URL') ?? 'https://marianoviloria.com';
const stripeStarter = Deno.env.get('STRIPE_LINK_STARTER_STD') ?? '#';
const stripePro = Deno.env.get('STRIPE_LINK_PRO_STD') ?? '#';
const stripeStarterLaunch = Deno.env.get('STRIPE_LINK_STARTER_LAUNCH') ?? stripeStarter;
const stripeProLaunch = Deno.env.get('STRIPE_LINK_PRO_LAUNCH') ?? stripePro;

const senderName = Deno.env.get('SENDER_NAME') ?? 'Mariano Viloria';
const senderEmail = Deno.env.get('SENDER_EMAIL') ?? 'hello@yourdomain.com';
const emailProvider = (Deno.env.get('EMAIL_PROVIDER') ?? 'resend').toLowerCase();

async function sendEmail(to: string, subject: string, html: string, text: string, preheader?: string) {
  if (emailProvider === 'resend') {
    const apiKey = Deno.env.get('RESEND_API_KEY');
    if (!apiKey) throw new Error('Missing RESEND_API_KEY');
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: `${senderName} <${senderEmail}>`,
        to,
        subject,
        html,
        text,
        headers: preheader ? { 'X-Preheader': preheader } : undefined
      })
    });
    if (!response.ok) {
      throw new Error(`Resend error: ${await response.text()}`);
    }
    return await response.json();
  }

  if (emailProvider === 'brevo') {
    const apiKey = Deno.env.get('BREVO_API_KEY');
    if (!apiKey) throw new Error('Missing BREVO_API_KEY');
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        sender: { name: senderName, email: senderEmail },
        to: [{ email: to }],
        subject,
        htmlContent: html,
        textContent: text,
        headers: preheader ? { 'X-Preheader': preheader } : undefined
      })
    });
    if (!response.ok) {
      throw new Error(`Brevo error: ${await response.text()}`);
    }
    return await response.json();
  }

  throw new Error(`Unsupported email provider: ${emailProvider}`);
}

function interpolate(template: string, replacements: Record<string, string>): string {
  return Object.entries(replacements).reduce((acc, [key, value]) => acc.replaceAll(`{{${key}}}`, value), template);
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405, headers: corsHeaders });
  }

  try {
    const payload = await req.json();
    const parsed = leadSchema.parse(payload);
    const email = parsed.work_email.toLowerCase();

    const { data: existingLead } = await supabase
      .from('leads')
      .select('id, status, offer_token, offer_expires_at, last_email_step')
      .eq('work_email', email)
      .maybeSingle();

    if (existingLead && existingLead.status === 'UNSUB') {
      return new Response(JSON.stringify({ error: 'UNSUBSCRIBED' }), { status: 403, headers: corsHeaders });
    }

    const offerToken = existingLead?.offer_token ?? crypto.randomUUID();
    const offerExpiresAt = existingLead?.offer_expires_at ?? new Date(Date.now() + 96 * 60 * 60 * 1000).toISOString();

    const nextRunDelayHours = await (async () => {
      const { data } = await supabase.from('email_templates').select('delay_hours').eq('step', 1).maybeSingle();
      return data?.delay_hours ?? 24;
    })();

    const leadData = {
      name: parsed.name,
      work_email: email,
      company: parsed.company ?? null,
      crm_used: parsed.crm_used,
      monthly_leads: parsed.monthly_leads ?? null,
      biggest_pain: parsed.biggest_pain ?? [],
      notes: parsed.notes ?? null,
      source: parsed.source ?? 'landing-page',
      utm_source: parsed.utm_source ?? null,
      utm_medium: parsed.utm_medium ?? null,
      utm_campaign: parsed.utm_campaign ?? null,
      timezone: parsed.timezone ?? 'America/Bogota',
      status: 'NURTURING',
      last_email_step: 0,
      next_run_at: new Date(Date.now() + nextRunDelayHours * 60 * 60 * 1000).toISOString(),
      offer_token: offerToken,
      offer_expires_at: offerExpiresAt,
      updated_at: new Date().toISOString()
    };

    let leadId = existingLead?.id;

    if (leadId) {
      const { error } = await supabase.from('leads').update(leadData).eq('id', leadId);
      if (error) throw error;
    } else {
      const { data, error } = await supabase.from('leads').insert(leadData).select('id').single();
      if (error) throw error;
      leadId = data.id;
    }

    await supabase.from('events').insert({
      lead_id: leadId,
      type: 'FORM_SUBMIT',
      meta: { source: parsed.source ?? 'landing-page' }
    });

    const { data: template } = await supabase
      .from('email_templates')
      .select('*')
      .eq('step', 0)
      .maybeSingle();

    if (template) {
      const firstName = parsed.name.split(' ')[0];
      const pains = (parsed.biggest_pain ?? []).join(', ') || 'the routing gaps you flagged';
      const offerLink = `${appBaseUrl}?offer=${offerToken}`;
      const replacements: Record<string, string> = {
        first_name: firstName,
        booking_link: bookingLink,
        offer_link: offerLink,
        stripe_link_starter: offerStatusLink(stripeStarter, stripeStarterLaunch, offerExpiresAt),
        stripe_link_pro: offerStatusLink(stripePro, stripeProLaunch, offerExpiresAt),
        lead_pain: pains,
        company: parsed.company ?? 'your team',
        offer_expires_at: new Date(offerExpiresAt).toLocaleString()
      };

      const html = interpolate(template.html, replacements);
      const text = interpolate(template.text_version, replacements);

      await sendEmail(email, template.subject, html, text, template.preheader ?? undefined);

      await supabase.from('events').insert({
        lead_id: leadId,
        type: 'EMAIL_SENT',
        meta: { step: 0 }
      });
    }

    return new Response(
      JSON.stringify({ success: true, offer_token: offerToken, offer_expires_at: offerExpiresAt }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    console.error('form_submit error', error);
    const message = error?.message ?? 'Unknown error';
    return new Response(JSON.stringify({ error: message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

function offerStatusLink(standard: string, launch: string, expiresAt: string): string {
  const expires = new Date(expiresAt).getTime();
  if (Number.isNaN(expires)) return standard;
  if (expires < Date.now()) return standard;
  return launch || standard;
}
