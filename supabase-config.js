import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://omddrkchlokibusixgmf.supabase.co';
const supabaseKey = 'YOUR_SUPABASE_PUB_KEY'; // Replaced with user's key during implementation

export const supabase = createClient(supabaseUrl, supabaseKey);

// Profile persistence functions
export async function saveProfileToSupabase(profile) {
  const { data, error } = await supabase
    .from('profiles')
    .upsert(profile, { onConflict: 'phone' });
  return { data, error };
}

export async function getProfileFromSupabase(phone) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('phone', phone)
    .single();
  return { data, error };
}
