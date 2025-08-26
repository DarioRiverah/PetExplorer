import { supabaseAdmin } from "./db.js";

export async function listFavorites(userId) {
  const { data, error } = await supabaseAdmin
    .from("favorites")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function addFavorite({ userId, breed_id, breed_name, image_url }) {
  const { error } = await supabaseAdmin
    .from("favorites")
    .upsert({ user_id: userId, breed_id, breed_name, image_url });
  if (error) throw error;
}

export async function removeFavorite({ userId, breed_id }) {
  const { error } = await supabaseAdmin
    .from("favorites")
    .delete()
    .match({ user_id: userId, breed_id });
  if (error) throw error;
}
