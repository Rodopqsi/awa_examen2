const path = require("path");
const express = require("express");
const methodOverride = require("method-override");
const dotenv = require("dotenv");

dotenv.config();

const cursosRoutes = require("./routes/cursos");
const materialesRoutes = require("./routes/materiales");
const db = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/", async (req, res, next) => {
  try {
    const { rows: cursos } = await db.query(
      "SELECT id_curso, titulo, duracion FROM cursos ORDER BY id_curso DESC LIMIT 6"
    );
    const { rows: materiales } = await db.query(
      "SELECT m.id_material, m.nombre, m.tipo, m.archivo_img, c.titulo AS curso_titulo FROM materiales m JOIN cursos c ON c.id_curso = m.id_curso ORDER BY m.id_material DESC LIMIT 6"
    );
    res.render("home", {
      title: "Inicio",
      cursos,
      materiales
    });
  } catch (err) {
    next(err);
  }
});

app.use("/cursos", cursosRoutes);
app.use("/materiales", materialesRoutes);

app.use((req, res) => {
  res.status(404).render("404", { title: "No encontrado" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(400).render("error", {
    title: "Error",
    message: err.message || "Error inesperado"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
