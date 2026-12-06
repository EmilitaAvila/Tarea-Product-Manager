import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://pteanbtbpxtxhwscluvz.supabase.co";
const API_KEY = "sb_publishable_2AY4wRlTYDU1g6KRkv1mjw_qIMSs0Sb";

const supabase = createClient(SUPABASE_URL, API_KEY);

export default supabase;
