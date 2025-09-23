// deno-lint-ignore-file no-explicit-any
import { serve } from 'https://deno.land/std@0.224.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.46.1';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
};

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
    const { data: leads, error } = await supabase
      .from('leads')
      .select('id, name, work_email, company, biggest_pain, offer_token, offer_expires_at, last_email_step, status')
      .in('status', ['NEW', 'NURTURING'])
      .lte('next_run_at', new Date().toISOString())
      .limit(100);

    if (error) throw error;
    if (!leads || leads.length === 0) {
      return new Response(JSON.stringify({ processed: 0 }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    let processed = 0;

    for (const lead of leads) {
      const nextStep = (lead.last_email_step ?? 0) + 1;
      const { data: template } = await supabase
        .from('email_templates')
        .select('*')
        .eq('step', nextStep)
        .maybeSingle();

      if (!template) {
        await supabase.from('leads').update({ next_run_at: null }).eq('id', lead.id);
        continue;
      }

      try {
        const firstName = lead.name?.split(' ')[0] ?? 'there';
        const pains = (lead.biggest_pain ?? []).join(', ') || 'the gaps you flagged';
        const offerLink = `${appBaseUrl}?offer=${lead.offer_token}`;
        const starterLink = offerStatusLink(stripeStarter, stripeStarterLaunch, lead.offer_expires_at);
        const proLink = offerStatusLink(stripePro, stripeProLaunch, lead.offer_expires_at);
        const replacements: Record<string, string> = {
          first_name: firstName,
          booking_link: bookingLink,
          offer_link: offerLink,
          stripe_link_starter: starterLink,
          stripe_link_pro: proLink,
          lead_pain: pains,
          company: lead.company ?? 'your team',
          offer_expires_at: lead.offer_expires_at ? new Date(lead.offer_expires_at).toLocaleString() : ''
        };

        const html = interpolate(template.html, replacements);
        const text = interpolate(template.text_version, replacements);

        await sendEmail(lead.work_email, template.subject, html, text, template.preheader ?? undefined);

        const nextRunAt = new Date(Date.now() + (template.delay_hours ?? 24) * 60 * 60 * 1000).toISOString();

        await supabase
          .from('leads')
          .update({
            status: lead.status === 'NEW' ? 'NURTURING' : lead.status,
            last_email_step: nextStep,
            next_run_at: nextStep >= 4 ? null : nextRunAt,
            updated_at: new Date().toISOString()
          })
          .eq('id', lead.id);

        await supabase.from('events').insert({
          lead_id: lead.id,
          type: 'EMAIL_SENT',
          meta: { step: nextStep }
        });

        processed += 1;
      } catch (err) {
        console.error('cadence email error', err);
        await supabase.from('events').insert({
          lead_id: lead.id,
          type: 'ERROR',
          meta: { step: nextStep, message: (err as Error).message }
        });
        await supabase.from('leads').update({ next_run_at: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString() }).eq('id', lead.id);
      }
    }

    return new Response(JSON.stringify({ processed }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.error('cadence_worker error', error);
    return new Response(JSON.stringify({ error: error?.message ?? 'Unknown error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

function offerStatusLink(standard: string, launch: string, expiresAt?: string | null): string {
  if (!expiresAt) return standard;
  const expires = new Date(expiresAt).getTime();
  if (Number.isNaN(expires)) return standard;
  if (expires < Date.now()) return standard;
  return launch || standard;
}
