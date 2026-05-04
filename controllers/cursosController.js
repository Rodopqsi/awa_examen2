const db = require("../db");

const list = async (req, res, next) => {
  try {
    const { rows } = await db.query(
      "SELECT id_curso, titulo, duracion FROM cursos ORDER BY id_curso DESC"
    );
    res.render("cursos/index", {
      title: "Cursos",
      cursos: rows,
      success: req.query.success || "",
      error: req.query.error || ""
    });
  } catch (err) {
    next(err);
  }
};

const showCreate = (req, res) => {
  res.render("cursos/form", {
    title: "Nuevo curso",
    curso: { titulo: "", duracion: "" },
    isEdit: false,
    error: ""
  });
};

const create = async (req, res, next) => {
  try {
    const titulo = (req.body.titulo || "").trim();
    const duracion = (req.body.duracion || "").trim();

    const errors = [];
    if (!titulo) errors.push("Titulo es obligatorio");
    if (!duracion) errors.push("Duracion es obligatoria");

    if (errors.length > 0) {
      return res.status(400).render("cursos/form", {
        title: "Nuevo curso",
        curso: { titulo, duracion },
        isEdit: false,
        error: errors.join(". ")
      });
    }

    await db.query("INSERT INTO cursos (titulo, duracion) VALUES ($1, $2)", [
      titulo,
      duracion
    ]);

    res.redirect("/cursos?success=Curso creado");
  } catch (err) {
    next(err);
  }
};

const showEdit = async (req, res, next) => {
  try {
    const id = req.params.id;
    const { rows } = await db.query(
      "SELECT id_curso, titulo, duracion FROM cursos WHERE id_curso = $1",
      [id]
    );

    if (rows.length === 0) {
      return res.redirect("/cursos?error=Curso no encontrado");
    }

    res.render("cursos/form", {
      title: "Editar curso",
      curso: rows[0],
      isEdit: true,
      error: ""
    });
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const id = req.params.id;
    const titulo = (req.body.titulo || "").trim();
    const duracion = (req.body.duracion || "").trim();

    const errors = [];
    if (!titulo) errors.push("Titulo es obligatorio");
    if (!duracion) errors.push("Duracion es obligatoria");

    if (errors.length > 0) {
      return res.status(400).render("cursos/form", {
        title: "Editar curso",
        curso: { id_curso: id, titulo, duracion },
        isEdit: true,
        error: errors.join(". ")
      });
    }

    const result = await db.query(
      "UPDATE cursos SET titulo = $1, duracion = $2 WHERE id_curso = $3",
      [titulo, duracion, id]
    );

    if (result.rowCount === 0) {
      return res.redirect("/cursos?error=Curso no encontrado");
    }

    res.redirect("/cursos?success=Curso actualizado");
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    const id = req.params.id;
    const result = await db.query(
      "DELETE FROM cursos WHERE id_curso = $1",
      [id]
    );

    if (result.rowCount === 0) {
      return res.redirect("/cursos?error=Curso no encontrado");
    }

    res.redirect("/cursos?success=Curso eliminado");
  } catch (err) {
    if (err.code === "23503") {
      return res.redirect(
        "/cursos?error=No se puede eliminar un curso con materiales"
      );
    }
    next(err);
  }
};

module.exports = {
  list,
  showCreate,
  create,
  showEdit,
  update,
  remove
};
