import { listBreeds, getBreedById, searchBreedsByName } from "../services/dogapi.js";
import { listFavorites } from "../models/FavoriteModel.js";
import { addSearch } from "../models/SearchHistoryModel.js";

export async function list(req, res) {
  const userId = req.session.user?.id || null;
  const { q_name = "" } = req.query;

  // Guardar historial si hay user y búsqueda
  if (userId && q_name.trim()) {
    try { await addSearch({ userId, term: q_name }); } catch {}
  }

  const breeds = q_name.trim()
    ? await searchBreedsByName(q_name.trim())
    : await listBreeds();

  let favIds = [];
  if (userId) {
    const favs = await listFavorites(userId);
    favIds = favs.map(f => String(f.breed_id));
  }

  res.render("pets/list", { animals: breeds, filters: { q_name }, favIds });
}

export async function detail(req, res) {
  const userId = req.session.user?.id || null;
  const breed = await getBreedById(req.params.id);
  if (!breed) return res.status(404).send("Raza no encontrada");

  let isFav = false;
  if (userId) {
    const favs = await listFavorites(userId);
    isFav = favs.some(f => String(f.breed_id) === String(breed.id));
  }

  res.render("pets/detail", { breed, isFav });
}
