import { supabaseAdmin } from "./db.js";

export async function addSearch({ userId, term }) {
  if (!term?.trim()) return;
  const { error } = await supabaseAdmin
    .from("search_history")
    .insert({ user_id: userId, term: term.trim() });
  if (error) throw error;
}

export async function listSearches(userId) {
  const { data, error } = await supabaseAdmin
    .from("search_history")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(20);
  if (error) throw error;
  return data || [];
}
