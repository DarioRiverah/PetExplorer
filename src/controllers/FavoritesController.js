// FavoritesController.js (ESM)
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY);

function goBack(req, res, fallback = "/pets") {
  const back = req.get("referer") || fallback;
  return res.redirect(back);
}

export async function add(req, res) {
  try {
    if (!req.session.user) return res.redirect("/auth/login");

    const { breed_id, breed_name, image_url } = req.body;
    const user_id = req.session.user.id;

    await supabase.from("favorites").upsert(
      { user_id, breed_id: String(breed_id), breed_name, image_url },
      { onConflict: "user_id,breed_id" }
    );

    return goBack(req, res, "/favorites");
  } catch (err) {
    console.error("favorites.add", err);
    return res.redirect("/favorites");
  }
}

export async function remove(req, res) {
  try {
    if (!req.session.user) return res.redirect("/auth/login");

    const { breed_id } = req.body;
    const user_id = req.session.user.id;

    await supabase.from("favorites")
      .delete()
      .eq("user_id", user_id)
      .eq("breed_id", String(breed_id));

    return goBack(req, res, "/favorites");
  } catch (err) {
    console.error("favorites.remove", err);
    return res.redirect("/favorites");
  }
}

export async function index(req, res) {
  if (!req.session.user) return res.redirect("/auth/login");
  const { data: items = [] } = await supabase
    .from("favorites")
    .select("*")
    .eq("user_id", req.session.user.id)
    .order("created_at", { ascending: false });

  res.render("favorites/index", { items });
}
