import { listFavorites, addFavorite, removeFavorite } from "../models/FavoriteModel.js";

export async function list(req, res) {
  const userId = req.session.user?.id;
  if (!userId) return res.redirect("/auth/login");
  try {
    const items = await listFavorites(userId);
    res.render("favorites/list", { items });
  } catch (e) {
    console.error(e);
    res.render("favorites/list", { items: [], error: "No se pudieron cargar favoritos" });
  }
}

export async function add(req, res) {
  const userId = req.session.user?.id;
  if (!userId) return res.redirect("/auth/login");
  try {
    const { breed_id, breed_name, image_url } = req.body;
    await addFavorite({ userId, breed_id: Number(breed_id), breed_name, image_url });
    res.redirect("back");
  } catch (e) {
    console.error(e);
    res.redirect("back");
  }
}

export async function remove(req, res) {
  const userId = req.session.user?.id;
  if (!userId) return res.redirect("/auth/login");
  try {
    const { breed_id } = req.body;
    await removeFavorite({ userId, breed_id: Number(breed_id) });
    res.redirect("back");
  } catch (e) {
    console.error(e);
    res.redirect("back");
  }
}
