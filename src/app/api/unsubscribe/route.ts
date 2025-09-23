import { NextResponse } from 'next/server';

import { getServiceClient } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : null;

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    const supabase = getServiceClient();
    const { error } = await supabase
      .from('leads')
      .update({ status: 'UNSUB', next_run_at: null })
      .eq('work_email', email);

    if (error) {
      throw error;
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Unsubscribe error', error);
    return NextResponse.json({ error: 'Unable to process unsubscribe request' }, { status: 500 });
  }
}
