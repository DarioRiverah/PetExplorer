import { Router } from "express";
import petsRoutes from "./pets.js";
import favoritesRoutes from "./favorites.js";
import authRoutes from "./auth.js";
import historyRoutes from "./history.js";

const r = Router();

r.get("/", (_, res) => res.render("home"));

r.use("/pets", petsRoutes);
r.use("/favorites", favoritesRoutes);
r.use("/auth", authRoutes);
r.use("/history", historyRoutes);

export default r;
