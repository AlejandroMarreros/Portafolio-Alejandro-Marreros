import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://qvynetcywpwkplceabxz.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_W3YoJrop7y6I3aBh3VjlXQ_lJDaV4sv";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
