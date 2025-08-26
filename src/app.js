import express from "express";
import path from "path";
import dotenv from "dotenv";
import expressLayouts from "express-ejs-layouts";
import session from "express-session";
import router from "./routes/index.js";

dotenv.config();

const app = express();
const __dirname = process.cwd();

/* 1) Sesiones ANTES de cualquier uso de req.session */
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}));

/* 2) Hacer user disponible en vistas */
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

/* 3) View engine + layouts */
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src", "views"));
app.use(expressLayouts);
app.set("layout", "layout");

/* 4) Estáticos + body parsers */
app.use(express.static(path.join(__dirname, "src", "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

/* 5) Rutas */
app.use("/", router);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`http://localhost:${port}`));
