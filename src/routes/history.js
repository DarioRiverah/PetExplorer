import { Router } from "express";
import { list } from "../controllers/HistoryController.js";

function requireAuth(req, res, next) {
  if (!req.session.user) return res.redirect("/auth/login");
  next();
}

const r = Router();
r.get("/", requireAuth, list);

export default r;
