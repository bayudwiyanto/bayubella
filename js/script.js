/* =========================
   SUPABASE CONFIGURATION
========================= */

const SUPABASE_URL =
  "https://wzydlhnqzbkcfkqwlkyks.supabase.co";

const SUPABASE_KEY =
  "sb_publishable_mx0XNyBJ3r7KD7MK3GNQFA_8bqacEK_";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);