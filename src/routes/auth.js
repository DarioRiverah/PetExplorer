import { Router } from "express";
import { showLogin, showSignup, signup, login, logout } from "../controllers/AuthController.js";

const r = Router();

r.get("/login", showLogin);
r.post("/login", login);
r.get("/signup", showSignup);
r.post("/signup", signup);
r.post("/logout", logout);

export default r;
