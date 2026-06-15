const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY;

let supabaseAdmin = null;

if (supabaseUrl && supabaseServiceKey) {
  supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });
  console.log('Supabase Admin Client inizializzato');
} else {
  console.log('Supabase non configurato lato server (mancano VITE_SUPABASE_URL o SUPABASE_SERVICE_KEY)');
}

module.exports = supabaseAdmin;