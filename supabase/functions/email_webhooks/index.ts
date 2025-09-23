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

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405, headers: corsHeaders });
  }

  try {
    const payload = await req.json();
    const eventType = normalizeEventType(payload);
    const email = extractEmail(payload);

    if (!email) {
      return new Response(JSON.stringify({ error: 'No email found' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const { data: lead } = await supabase
      .from('leads')
      .select('id')
      .eq('work_email', email.toLowerCase())
      .maybeSingle();

    if (!lead) {
      return new Response(JSON.stringify({ status: 'ignored' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    if (eventType === 'UNSUB' || eventType === 'BOUNCE') {
      await supabase
        .from('leads')
        .update({
          status: eventType,
          next_run_at: null,
          updated_at: new Date().toISOString()
        })
        .eq('id', lead.id);
    }

    await supabase.from('events').insert({
      lead_id: lead.id,
      type: eventType,
      meta: payload
    });

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.error('email_webhooks error', error);
    return new Response(JSON.stringify({ error: error?.message ?? 'Unknown error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

function normalizeEventType(payload: any): 'EMAIL_OPEN' | 'EMAIL_CLICK' | 'UNSUB' | 'BOUNCE' | 'ERROR' {
  const type = (payload?.type ?? payload?.event ?? '').toString().toLowerCase();
  if (type.includes('unsubscribe') || type.includes('unsub')) return 'UNSUB';
  if (type.includes('bounce')) return 'BOUNCE';
  if (type.includes('click')) return 'EMAIL_CLICK';
  if (type.includes('open')) return 'EMAIL_OPEN';
  return 'ERROR';
}

function extractEmail(payload: any): string | null {
  const possible = [payload?.email, payload?.data?.email, payload?.event?.email, payload?.recipient, payload?.payload?.recipient];
  for (const entry of possible) {
    if (typeof entry === 'string' && entry.includes('@')) return entry.toLowerCase();
  }
  return null;
}
