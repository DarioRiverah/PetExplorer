import { Router } from "express";
import { list, add, remove } from "../controllers/FavoritesController.js";

function requireAuth(req, res, next) {
  if (!req.session.user) return res.redirect("/auth/login");
  next();
}

const r = Router();
r.get("/", requireAuth, list);
r.post("/add", requireAuth, add);
r.post("/remove", requireAuth, remove);

export default r;
