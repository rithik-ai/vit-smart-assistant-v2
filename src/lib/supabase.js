import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 'placeholder-anon-key';

const disableSupabase = process.env.DISABLE_SUPABASE === 'true';

const isConfigured = 
  !disableSupabase &&
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder') &&
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY &&
  !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.includes('placeholder');

let isSupabaseAvailable = true; // Assume available initially to avoid blocking first cold-start requests
let isChecking = false;
let lastCheckTime = 0;

async function runReachabilityCheck() {
  if (!isConfigured || isChecking) return;
  isChecking = true;
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 1000);
    const res = await fetch(`${supabaseUrl}/rest/v1/`, {
      method: 'GET',
      headers: { apikey: supabaseAnonKey },
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    isSupabaseAvailable = res.ok;
  } catch (err) {
    isSupabaseAvailable = false;
  }
  isChecking = false;
  lastCheckTime = Date.now();
}

// Trigger initial check asynchronously on startup
if (isConfigured) {
  runReachabilityCheck();
}

// Lightweight Proxy-based mock builder to support arbitrary chainable queries in 0ms
const makeMockQueryBuilder = (isInsert = false) => {
  const target = () => {};
  const promise = Promise.resolve(
    isInsert 
      ? { data: null, error: new Error("Supabase is disabled") }
      : { data: [], error: null }
  );

  return new Proxy(target, {
    get(target, prop) {
      if (prop === 'then') {
        return promise.then.bind(promise);
      }
      if (prop === 'catch') {
        return promise.catch.bind(promise);
      }
      if (prop === 'finally') {
        return promise.finally.bind(promise);
      }
      const nextIsInsert = isInsert || prop === 'insert';
      return () => makeMockQueryBuilder(nextIsInsert);
    }
  });
};

const mockSupabase = {
  from: () => makeMockQueryBuilder(false)
};

export const supabase = !isConfigured 
  ? mockSupabase 
  : createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false,
      },
      global: {
        maxRetries: 0,
        fetch: async (url, options) => {
          // Periodic check if offline (recheck every 60 seconds)
          if (!isSupabaseAvailable && Date.now() - lastCheckTime > 60000) {
            runReachabilityCheck();
          }

          if (!isSupabaseAvailable) {
            throw new Error('Supabase is offline (cached check)');
          }

          return fetch(url, {
            ...options,
            signal: AbortSignal.timeout(2000),
          });
        },
      },
    });
