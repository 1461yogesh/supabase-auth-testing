import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

// Replace with your actual project credentials from the Supabase Dashboard (Settings > API)
export const SUPABASE_URL = 'https://agzepztqbgsiuwqfjegl.supabase.co';
export const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFnemVwenRxYmdzaXV3cWZqZWdsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODkxMzYyNDQsImV4cCI6MjEwNDcxMjI0NH0.DTmrl1yG-iJMuaWZsJbrwq-DPL5IL-kFyRtDdNg6zsY';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storage: window.localStorage,
  },
});