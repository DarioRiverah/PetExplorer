import { Router } from "express";
import * as Favorites from "../controllers/FavoritesController.js";

const router = Router();

router.get("/", Favorites.index);
router.post("/add", Favorites.add);
router.post("/remove", Favorites.remove);

// ✅ NO crear /favorites/back
export default router;
