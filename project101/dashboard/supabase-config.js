const SUPABASE_URL = 'https://wdfmjrpqdgaclycphtyt.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_F7Sd8GnvO_wj1jV7OW0bQA_0xW527Ck';

// Initialize the Supabase client using the global CDN object
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
