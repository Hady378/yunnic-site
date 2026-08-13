// ============================================================
// YUNNIC — Configuração de ligação ao Supabase
// Preenche estes dois valores com os do teu projeto Supabase:
// Project Settings → API → "Project URL" e "anon public" key
// ============================================================

const SUPABASE_URL = "https://orbikwhnxivourkpdifc.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_2NeNl50Fy3ht6RNmVaufYw_-YrAmei6";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
