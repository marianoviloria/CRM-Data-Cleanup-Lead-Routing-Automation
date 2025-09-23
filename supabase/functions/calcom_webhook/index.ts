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
const webhookSecret = Deno.env.get('CALCOM_WEBHOOK_SECRET');

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405, headers: corsHeaders });
  }

  try {
    if (webhookSecret) {
      const signature = req.headers.get('x-cal-signature');
      if (signature !== webhookSecret) {
        return new Response('Unauthorized', { status: 401, headers: corsHeaders });
      }
    }

    const payload = await req.json();
    const attendeeEmail = extractEmail(payload);

    if (!attendeeEmail) {
      return new Response(JSON.stringify({ error: 'No attendee email found' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const { data: lead } = await supabase
      .from('leads')
      .select('id')
      .eq('work_email', attendeeEmail.toLowerCase())
      .maybeSingle();

    if (!lead) {
      return new Response(JSON.stringify({ error: 'Lead not found' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    await supabase
      .from('leads')
      .update({ status: 'BOOKED', next_run_at: null, updated_at: new Date().toISOString() })
      .eq('id', lead.id);

    await supabase.from('events').insert({
      lead_id: lead.id,
      type: 'BOOKED',
      meta: payload
    });

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.error('calcom_webhook error', error);
    return new Response(JSON.stringify({ error: error?.message ?? 'Unknown error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

function extractEmail(payload: any): string | null {
  const possiblePaths = [
    payload?.attendee?.email,
    payload?.attendees?.[0]?.email,
    payload?.payload?.attendee?.email,
    payload?.data?.attendee?.email,
    payload?.payload?.attendees?.[0]?.email
  ];

  for (const email of possiblePaths) {
    if (typeof email === 'string' && email.includes('@')) {
      return email.toLowerCase();
    }
  }

  return null;
}
