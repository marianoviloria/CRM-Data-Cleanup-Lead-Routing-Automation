import { createClient } from '@supabase/supabase-js';

type SupabaseClientType = ReturnType<typeof createClient>;

let serviceClient: SupabaseClientType | null = null;
let publicClient: SupabaseClientType | null = null;

export const getServiceClient = () => {
  if (serviceClient) return serviceClient;

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    console.warn('Missing Supabase service role configuration. Offer verification will be skipped.');
    throw new Error('SUPABASE_SERVICE_CONFIGURATION_MISSING');
  }

  serviceClient = createClient(url, key, {
    auth: {
      persistSession: false
    }
  });

  return serviceClient;
};

export const getBrowserClient = () => {
  if (publicClient) return publicClient;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error('Missing Supabase browser credentials');
  }

  publicClient = createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  });

  return publicClient;
};
