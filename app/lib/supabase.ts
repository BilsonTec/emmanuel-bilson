// app/lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabasePublishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error('Variables d\'environnement Supabase manquantes dans .env.local');
}

// Ce client te permettra de faire tes requêtes (SELECT, INSERT, etc.)
export const supabase = createClient(supabaseUrl, supabasePublishableKey);