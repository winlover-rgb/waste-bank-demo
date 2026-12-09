/* Waste Bank — backend configuration.
 *
 * Only ONE value has to be dropped in: supabaseAnonKey.
 * The anon key is public by design (it ships to the browser); row level security in
 * supabase/migrations is what protects the data.
 *
 * Leave the key empty and the app runs in local mode: everything in this browser,
 * the public demo link keeps working for anyone.
 */
window.__WB_CONFIG__ = {
  supabaseUrl: 'https://ykkprtqfubxkifdxjxqg.supabase.co',
  supabaseAnonKey: '',
};
