import { supabaseAuth } from "../models/db.js";

export const showLogin = (req, res) => {
  if (req.session.user) return res.redirect("/");
  res.render("auth/login");
};

export const showSignup = (req, res) => {
  if (req.session.user) return res.redirect("/");
  res.render("auth/signup");
};

export async function signup(req, res) {
  const { email, password } = req.body;
  const { data, error } = await supabaseAuth.auth.signUp({ email, password });
  if (error) return res.render("auth/signup", { error: error.message });
  // Si el proyecto requiere confirmación por email, data.user puede venir null.
  res.render("auth/login", { info: "Revisa tu correo para confirmar la cuenta y luego inicia sesión." });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const { data, error } = await supabaseAuth.auth.signInWithPassword({ email, password });
  if (error) return res.render("auth/login", { error: error.message });
  req.session.user = { id: data.user.id, email: data.user.email };
  res.redirect("/");
}

export function logout(req, res) {
  req.session.destroy(() => res.redirect("/"));
}
