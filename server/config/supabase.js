const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
  console.error('\n❌ Missing Supabase credentials in .env');
  console.error('   Set SUPABASE_URL and SUPABASE_SERVICE_KEY and restart.\n');
  process.exit(1);
}

// Use the service role key server-side to bypass Row Level Security
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
  auth: { persistSession: false }
});

module.exports = supabase;
