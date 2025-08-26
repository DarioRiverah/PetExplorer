import { listSearches } from "../models/SearchHistoryModel.js";

export async function list(req, res) {
  const userId = req.session.user?.id;
  if (!userId) return res.redirect("/auth/login");
  const items = await listSearches(userId);
  res.render("history/list", { items });
}
