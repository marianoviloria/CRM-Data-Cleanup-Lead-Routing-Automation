import { differenceInHours, formatISO } from 'date-fns';

import { getServiceClient } from './supabase';

export type OfferStatus = {
  active: boolean;
  expiresAt?: string;
  leadName?: string;
  leadEmail?: string;
};

export async function getOfferStatus(token?: string): Promise<OfferStatus> {
  if (!token) {
    return { active: false };
  }

  try {
    const supabase = getServiceClient();
    const { data, error } = await supabase
      .from('leads')
      .select('offer_expires_at, name, work_email')
      .eq('offer_token', token)
      .maybeSingle();

    if (error || !data) {
      return { active: false };
    }

    if (!data.offer_expires_at) {
      return { active: false };
    }

    const expiresIso = formatISO(new Date(data.offer_expires_at));
    const hoursLeft = differenceInHours(new Date(data.offer_expires_at), new Date());

    return {
      active: hoursLeft > 0,
      expiresAt: expiresIso,
      leadName: data.name ?? undefined,
      leadEmail: data.work_email ?? undefined
    };
  } catch (error) {
    console.warn('Offer lookup failed', error);
    return { active: false };
  }
}
