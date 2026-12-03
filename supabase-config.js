const SUPABASE_URL = "https://nwoyqczbgcsrxlmbjewz.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_Y-3XZ4mM_i5X8ZlyFIclbw_o0kKLCvE";

if (
    window.supabase &&
    typeof window.supabase.createClient === "function"
) {
    try {
        window.supabaseClient = window.supabase.createClient(
            SUPABASE_URL,
            SUPABASE_ANON_KEY
        );
    } catch (error) {
        window.supabaseClient = null;
        window.supabaseConfigError = error.message;
        console.error("Could not initialize Supabase:", error);
    }
} else {
    window.supabaseClient = null;
    window.supabaseConfigError = "Supabase JS did not load.";
    console.error("Supabase JS did not load. Check the CDN connection.");
}
